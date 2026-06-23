import { audioRepository } from '@/repositories/AudioRepository';
import { sunnahRepository } from '@/repositories/SunnahRepository';
import { syncService } from '@/services/sync/SyncService';
import { RootState } from '@/store';
import { closePlayer, collapsePlayer, expandPlayer, pauseTrack, togglePlayPause, updateCurrentTrackLocalPath } from '@/store/playerSlice';
import { updateAudioDownloadStatus } from '@/store/slices/audioItemSlice';
import { updateSunnahPointDownloadStatus } from '@/store/slices/sunnahDetailSlice';
import theme from '@/theme/theme';
import { isiOS, isIPad, isTablet, normalize } from '@/utils';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';
import { Audio, AVPlaybackStatus, InterruptionModeAndroid, InterruptionModeIOS } from 'expo-av';
import { usePathname } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Dimensions, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import { useDispatch, useSelector } from 'react-redux';

import { IcnBackward, IcnForward, IcnPauseWhite, IcnPlayWhite, IcnSpeakerWhite } from '@/assets/icons';
import { CustomHeader } from './CustomHeader';
import { MarqueeText } from './MarqueeText';
import { Spacer } from './Spacer/Spacer';
import { Text } from './Text/Text';
import { View } from './View/View';

const { width } = Dimensions.get('window');

export function MiniPlayer() {
  const dispatch = useDispatch();
  const insets = useSafeAreaInsets();
  const { currentTrack, isPlaying, isVisible, isExpanded } = useSelector((state: RootState) => state.player);

  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [slidePosition, setSlidePosition] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const soundRef = useRef<Audio.Sound | null>(null);
  const isSlidingRef = useRef(false);

  const onPlaybackStatusUpdate = (status: AVPlaybackStatus) => {
    if (status.isLoaded) {
      if (!isSlidingRef.current) {
        setPosition(status.positionMillis);
      }
      setDuration(status.durationMillis || 0);

      if (status.didJustFinish) {
        dispatch(pauseTrack());
        if (soundRef.current) {
          soundRef.current.setPositionAsync(0);
        }
      }

      // If Redux is playing but sound is paused, sync up (rare but possible)
      if (status.shouldPlay && !status.isPlaying && !status.isBuffering && isPlaying) {
        // Sync state if needed
      }
    }
  };

  useEffect(() => {
    const setupAudio = async () => {
      await Audio.setAudioModeAsync({
        playsInSilentModeIOS: true,
        staysActiveInBackground: true,
        interruptionModeIOS: InterruptionModeIOS.DoNotMix,
        shouldDuckAndroid: true,
        interruptionModeAndroid: InterruptionModeAndroid.DoNotMix,
        playThroughEarpieceAndroid: false,
      });
    };
    setupAudio();
  }, []);

  useEffect(() => {
    let isCancelled = false;

    const loadTrack = async () => {
      if (!currentTrack?.fileUrl || !isVisible) return;

      try {
        setIsLoading(true);
        if (soundRef.current) {
          await soundRef.current.unloadAsync();
          soundRef.current = null;
        }

        // Use the local path if available
        const uri = currentTrack.localPath || currentTrack.fileUrl;

        const { sound } = await Audio.Sound.createAsync(
          { uri: uri },
          { shouldPlay: isPlaying }, // Start playing only if isPlaying is true
          onPlaybackStatusUpdate
        );

        if (isCancelled) {
          await sound.unloadAsync();
          return;
        }

        soundRef.current = sound;
        setIsLoading(false);
      } catch (error) {
        if (isCancelled) return;
        console.log('Error loading track:', error);
        setIsLoading(false);
      }
    };

    loadTrack();

    return () => {
      isCancelled = true;
      if (soundRef.current) {
        soundRef.current.unloadAsync();
        soundRef.current = null;
      }
    };
  }, [currentTrack?.fileUrl, isVisible, currentTrack?.localPath]);

  useEffect(() => {
    const syncPlayback = async () => {
      if (!soundRef.current) return;
      const status = await soundRef.current.getStatusAsync();
      if (!status.isLoaded) return;

      if (isPlaying) {
        await soundRef.current.playAsync();
      } else {
        await soundRef.current.pauseAsync();
      }
    };
    syncPlayback();
  }, [isPlaying]);

  const handleSkip = async (direction: 'forward' | 'backward') => {
    if (!soundRef.current) return;
    const skipAmount = 10000; // 10 seconds
    const newPosition = direction === 'forward' ? position + skipAmount : position - skipAmount;
    await soundRef.current.setPositionAsync(Math.max(0, Math.min(newPosition, duration)));
  };

  const formatTime = (millis: number) => {
    if (isNaN(millis)) return '0:00';
    const totalSeconds = Math.floor(millis / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const progressPercent = duration > 0 ? (position / duration) * 100 : 0;

  const handleDownload = async () => {
    if (!currentTrack) return;

    const isOnline = await syncService.isOnline();
    if (!isOnline) {
      Toast.show({
        type: 'error',
        text1: 'Offline',
        text2: 'You are not connected to internet, Please check your internet connection and try again.',
      });
      return;
    }

    try {
      setIsDownloading(true);

      let localPath: string | null = null;
      if (currentTrack.source === 'sunnah') {
        localPath = await sunnahRepository.downloadSunnahAudio(currentTrack.id);
      } else {
        localPath = await audioRepository.downloadAudio(currentTrack.id);
      }

      if (localPath) {
        // Update appropriate slice
        if (currentTrack.source === 'sunnah') {
          dispatch(updateSunnahPointDownloadStatus({ id: currentTrack.id, localPath }));
        } else {
          dispatch(updateAudioDownloadStatus({ id: currentTrack.id, localPath }));
        }

        // Also update the mini player's current track state to reflect the change immediately
        dispatch(updateCurrentTrackLocalPath(localPath));

        Toast.show({
          type: 'success',
          text1: 'Download Complete',
          text2: 'Track is now available offline.',
        });
      }
    } catch (error) {
      console.error('Download failed:', error);
      Toast.show({
        type: 'error',
        text1: 'Download Failed',
        text2: 'Could not save the track.',
      });
    } finally {
      setIsDownloading(false);
    }
  };

  const pathname = usePathname();
  const isHiddenScreen = pathname === '/html-viewer' || pathname === '/favourites' || pathname === '/about';

  if (!isVisible || !currentTrack || (isHiddenScreen && !isExpanded)) return null;


  if (isExpanded) {
    return (
      <View style={[styles.fullContainer, { paddingBottom: insets.bottom }]}>
        <CustomHeader
          title="Now Playing"
          onBackPress={() => {/* dispatch(closePlayer()) */
            dispatch(collapsePlayer())
          }}
          onRightPress={() => dispatch(collapsePlayer())}
          rightIcon={<Feather name="chevron-down" size={28} color={theme.colors.surface} />}
        />

        <View style={styles.artworkContainer}>
          <View style={styles.artworkPlaceholder}>
            <IcnSpeakerWhite />
            {/* <MaterialCommunityIcons name="volume-high" size={80} color={theme.colors.surface} /> */}
          </View>
        </View>

        <View style={[styles.fullInfoContainer, { paddingHorizontal: normalize(0), width: '80%' }]}>
          <Text style={styles.fullTitle} numberOfLines={2}>{currentTrack.title}</Text>
          <MarqueeText
            style={styles.fullArtist}
            color="secondary"
            fontSize="size16"
          >
            {currentTrack.description || 'No description available'}
          </MarqueeText>
        </View>

        <View style={styles.progressContainer}>
          <Slider
            style={{ width: '100%', height: 40 }}
            minimumValue={0}
            maximumValue={duration > 0 ? duration : 1}
            value={slidePosition !== null ? slidePosition : position}
            minimumTrackTintColor={theme.colors.primary}
            maximumTrackTintColor={theme.colors.border}
            thumbTintColor={theme.colors.primary}
            onSlidingStart={() => {
              isSlidingRef.current = true;
            }}
            onValueChange={(value) => {
              setSlidePosition(value);
            }}
            onSlidingComplete={async (value) => {
              isSlidingRef.current = false;
              setPosition(value);
              setSlidePosition(null);
              if (soundRef.current) {
                await soundRef.current.setPositionAsync(value);
              }
            }}
          />
          <View style={[styles.timeContainer, { marginTop: isiOS || isIPad ? 0 : -10 }]}>
            <Text style={styles.timeText}>{formatTime(slidePosition !== null ? slidePosition : position)}</Text>
            <Text style={styles.timeText}>{formatTime(duration)}</Text>
          </View>
        </View>

        <View style={styles.fullControlsContainer}>
          <TouchableOpacity style={styles.controlBtn} onPress={() => handleSkip('backward')}>
            {/* <MaterialCommunityIcons name="skip-backward" size={36} color={theme.colors.text.secondary} /> */}
            <IcnBackward width={normalize(50)} height={normalize(50)} />
            <Text fontWeight='medium' style={styles.skipText}>{'10'}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.fullPlayPauseBtn}
            onPress={() => dispatch(togglePlayPause())}
          >
            {isLoading ? (
              <ActivityIndicator color={theme.colors.surface} size="small" />
            ) : (
              isPlaying ? <IcnPauseWhite height={normalize(35)} width={normalize(35)} /> : <IcnPlayWhite height={normalize(30)} width={normalize(30)} />
            )}
            {/* <MaterialCommunityIcons name={isPlaying ? "pause" : "play"} size={48} color={theme.colors.surface} /> */}
          </TouchableOpacity>

          <TouchableOpacity style={styles.controlBtn} onPress={() => handleSkip('forward')}>
            {/* <MaterialCommunityIcons name="skip-forward" size={36} color={theme.colors.text.secondary} /> */}
            <IcnForward width={normalize(50)} height={normalize(50)} />
            <Text fontWeight='medium' style={styles.skipText}>{'10'}</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.downloadButton}
          onPress={handleDownload}
          disabled={isDownloading || !!currentTrack.localPath}
        >
          {currentTrack.localPath ? (
            <>
              <MaterialCommunityIcons name="check-circle" size={20} color={theme.colors.primary} style={{ marginRight: 8 }} />
              <Text style={styles.downloadText}>Downloaded</Text>
            </>
          ) : isDownloading ? (
            <>
              <ActivityIndicator size="small" color={theme.colors.text.primary} style={{ marginRight: 8 }} />
              <Text style={styles.downloadText}>Downloading...</Text>
            </>
          ) : (
            <>
              <Feather name="download" size={18} color={theme.colors.text.primary} style={{ marginRight: 8 }} />
              <Text style={styles.downloadText}>Download for Offline</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <TouchableOpacity
      style={[styles.miniContainer, { bottom: 65 + insets.bottom }]}
      activeOpacity={0.9}
      onPress={() => dispatch(expandPlayer())}
    >
      <View style={styles.albumArtPlaceholder}>
        <MaterialCommunityIcons name="play" size={24} color={theme.colors.surface} />
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.title} numberOfLines={2}>{currentTrack.title}</Text>
        <MarqueeText
          style={styles.artist}
          fontSize="size12"
        >
          {currentTrack.description || 'No description available'}
        </MarqueeText>
      </View>
      <Spacer width={'size2'} />
      <View style={styles.controls}>
        <TouchableOpacity style={styles.controlBtnMinimized} onPress={() => handleSkip('backward')}>
          {/* <MaterialCommunityIcons name="skip-backward" size={24} color={theme.colors.surface} /> */}
          <IcnBackward width={normalize(35)} height={normalize(35)} color={theme.colors.surface} />
          <Text fontWeight='medium' style={[styles.skipTextMinimized, { color: theme.colors.surface }]}>{'10'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.controlBtn} onPress={() => dispatch(togglePlayPause())}>
          {isLoading ? (
            <ActivityIndicator color={theme.colors.surface} size="small" />
          ) : (
            isPlaying ? <IcnPauseWhite height={normalize(25)} width={normalize(25)} /> : <IcnPlayWhite height={normalize(25)} width={normalize(25)} />
          )}
          {/* <MaterialCommunityIcons name={isPlaying ? "pause" : "play"} size={32} color={theme.colors.surface} /> */}
        </TouchableOpacity>
        <TouchableOpacity style={styles.controlBtnMinimized} onPress={() => handleSkip('forward')}>
          {/* <MaterialCommunityIcons name="skip-forward" size={24} color={theme.colors.surface} /> */}
          <IcnForward width={normalize(35)} height={normalize(35)} color={theme.colors.surface} />
          <Text fontWeight='medium' style={[styles.skipTextMinimized, { color: theme.colors.surface }]}>{'10'}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.controlBtn, { marginLeft: 8 }]} onPress={() => dispatch(closePlayer())}>
          <Feather name="x" size={24} color={theme.colors.error} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  miniContainer: {
    position: 'absolute',
    bottom: 65,
    left: 0,
    right: 0,
    height: 70,
    backgroundColor: '#3D3D3D',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.m,
  },
  fullContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: theme.colors.surface,
    alignItems: 'center',
    zIndex: 100,
  },
  fullInfoContainer: {
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
  },
  fullTitle: {
    ...theme.typography.h2,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.s,
    textAlign: 'center',
    paddingHorizontal: theme.spacing.m,
    fontSize: normalize(20),
    lineHeight: normalize(28),

  },
  fullArtist: {
    ...theme.typography.body,
    color: theme.colors.text.secondary,
    textAlign: 'center',
  },
  fullControlsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginBottom: theme.spacing.xxl,
  },
  fullPlayPauseBtn: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: theme.spacing.xl,
  },
  progressContainer: {
    width: '80%',
    marginBottom: theme.spacing.xl,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: theme.spacing.s,
  },
  timeText: {
    ...theme.typography.caption,
    color: theme.colors.text.secondary,
  },
  downloadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
    paddingVertical: theme.spacing.m,
    paddingHorizontal: theme.spacing.xl,
    borderRadius: 100, // Make it very rounded like the design
    borderWidth: 1,
    borderColor: '#E0E0E0', // Very light gray border like the design
  },
  downloadText: {
    ...theme.typography.body,
    fontWeight: '500',
    color: '#4A4A4A', // Dark gray text
  },
  albumArtPlaceholder: {
    width: 40,
    height: 40,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: theme.borderRadius.s,
    marginRight: theme.spacing.m,
  },
  infoContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    ...theme.typography.body,
    fontWeight: '600',
    color: theme.colors.surface,
    fontSize: normalize(14),
    lineHeight: normalize(18),
  },
  artist: {
    ...theme.typography.small,
    color: '#CCCCCC',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  controlBtn: {
    padding: normalize(6),
    alignItems: 'center',
    justifyContent: 'center'
  },
  controlBtnMinimized: {
    paddingVertical: normalize(6),
    alignItems: 'center',
    justifyContent: 'center'
  },
  artworkContainer: {
    marginTop: theme.spacing.xxl,
    marginBottom: theme.spacing.xl,
    alignItems: 'center',
  },
  artworkPlaceholder: {
    width: isIPad || isTablet ? width * 0.5 : width * 0.6,
    aspectRatio: 1,
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.xl,
    justifyContent: 'center',
    alignItems: 'center',
  },
  skipText: {
    color: '#4A5565',
    textAlign: 'center',
    alignSelf: 'center',
    position: 'absolute',
    fontSize: normalize(12),
    lineHeight: normalize(16),
    top: normalize(25)
  },
  skipTextMinimized: {
    color: theme.colors.text.secondary,
    textAlign: 'center',
    alignSelf: 'center',
    position: 'absolute',
    fontSize: normalize(7),
    lineHeight: normalize(16),
    top: normalize(18)
  },
});
