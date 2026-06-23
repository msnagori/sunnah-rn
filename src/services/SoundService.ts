import { isiOS } from '@/utils';
import { Audio } from 'expo-av';

class SoundService {
  private notificationSound: Audio.Sound | null = null;

  async playNotificationSound() {
    try {
      // Ensure audio mode is set for playing in silent mode on iOS
      await Audio.setAudioModeAsync({
        playsInSilentModeIOS: true,
        staysActiveInBackground: false,
        playThroughEarpieceAndroid: false,
      });

      // Load and play the sound
      // Since we don't have a local file yet, we'll use a generic notification sound URL
      // The user can replace this with a local require() later.
      const { sound } = await Audio.Sound.createAsync(
        isiOS ? require("@/assets/sounds/ios-notification.mp3") : require("@/assets/sounds/android-notification.mp3"),
        { shouldPlay: true }
      );

      this.notificationSound = sound;

      // Unload sound after it finishes playing to free up memory
      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && status.didJustFinish) {
          sound.unloadAsync();
        }
      });
    } catch (error) {
      console.error('[SoundService] Error playing notification sound:', error);
    }
  }
}

export const soundService = new SoundService();
