import { IcnDarkModeNew, IcnGradientTick, IcnLightModeNew, IcnTextSize } from '@/assets/icons';
import { setFontSizeIndex, setThemeIndex } from '@/store/slices/htmlSettingsSlice';
import { setLanguage } from '@/store/slices/languageSlice';
import { getFontFamily } from '@/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useRef } from 'react';
import {
  Animated,
  Platform,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';


import { isiOS, normalize, SCREEN_WIDTH } from '@/utils';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from './Text/Text';
import { View } from './View/View';

const DOT_SIZE = 8;
const DOT_MARGIN = 30;
const BottomTabHidden = ({
  handleClick,
  componentName,
  isTabOpen,
}) => {
  const dispatch = useDispatch();
  const currentLanguage = useSelector((state) => state.language.language);
  const { fontSizeIndex: activeDotIndex, themeIndex: activeBackgroundColorIndex } = useSelector((state) => state.htmlSettings);

  const modePosition = useRef(new Animated.Value(0)).current;

  // Indices are now managed by Redux

  // Effects now respond to Redux state changes
  useEffect(() => {
    // Redux handles font size synchronization
  }, [activeDotIndex]);

  useEffect(() => {
    // Redux handles theme synchronization
    Animated.timing(modePosition, {
      toValue: activeBackgroundColorIndex === 0 ? normalize(56) : 0,
      duration: 200,
      useNativeDriver: true,
    }).start();
  }, [activeBackgroundColorIndex]);
  const insets = useSafeAreaInsets();
const androidVersion =
    Platform.OS === "android" ? Number(Platform.Version) : 0;

  // Apply extra bottom padding only for Android below 14
  const marginRightForAndroid =
    Platform.OS === "android" && androidVersion < 34
      ? -4
      : -2;
  return (
    <LinearGradient
      colors={['#006838', '#009444', '#006838']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      locations={[0, 0.4952, 1]}
      style={styles.bottomView}
    >
      {/* Top Row: Font Size | Theme Toggle | Success */}
      <View style={styles.topRow}>
        {/* Font Size Selector */}
        <View style={styles.fontSizeSection}>
          <IcnTextSize height={normalize(32)} width={normalize(32)} style={{ marginRight: normalize(12) }} />
          {['Small', 'Medium', 'Large'].map((label, index) => {
            const isActive = activeDotIndex === index;
            return (
              <View key={label} style={styles.fontSizeItem}>
                <Text style={styles.fontSizeLabel}>{label}</Text>
                <TouchableOpacity
                  style={[styles.radioCircle, isActive && styles.radioCircleActive]}
                  onPress={() => {
                    dispatch(setFontSizeIndex(index));
                  }}
                >
                  {isActive && <View style={styles.radioInner} />}
                </TouchableOpacity>
              </View>
            );
          })}
        </View>

        <View style={styles.middleLine} />

        {/* Theme Toggle */}
        <View style={styles.themeSection}>
          <TouchableOpacity 
            activeOpacity={0.9} 
            onPress={() => dispatch(setThemeIndex(activeBackgroundColorIndex === 0 ? 1 : 0))}
            style={styles.sizeSelectorView}
          >
            <Animated.View
              style={[activeBackgroundColorIndex == 1 ? styles.activeModeLight : [styles.activeModeDark,{left: marginRightForAndroid}],
                { transform: [{ translateX: modePosition }] },
              ]}>
              {activeBackgroundColorIndex == 0 ? (
                <IcnDarkModeNew />
              ) : (
                <IcnLightModeNew />
              )}
            </Animated.View>
            
            <View style={styles.themeToggleContent}>
              {activeBackgroundColorIndex === 1 ? (
                /* Light Mode: Text Left, Icon Right */
                <View style={{ width: '100%', flexDirection: 'row', alignItems: 'center',justifyContent: 'flex-end' }}>
                  <Text fontWeight='semibold' style={[styles.modetxt, { color: '#D9AD56', paddingLeft: normalize(10) }]}>
                    Light
                  </Text>
                </View>
              ) : (
                /* Dark Mode: Icon Left, Text Right */
                <View style={{ width: '100%', flexDirection: 'row', alignItems: 'center'}}>
                  <Text fontWeight='semibold' style={[styles.modetxt, { textAlign:'left',color: '#002340', paddingRight: normalize(10) }]}>
                    Dark
                  </Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        </View>

        {/* Success Tick */}
        <TouchableOpacity
          onPress={() => handleClick()}
          activeOpacity={0.7}
          style={styles.tickBtn}
        >
          <IcnGradientTick />
        </TouchableOpacity>
      </View>

      {/* Bottom Row: Language Selection */}
      <View style={styles.bottomRow}>
        <TouchableOpacity
          activeOpacity={0.8}
          style={[styles.langPill, currentLanguage === 'en' && styles.langPillActive]}
          onPress={() => dispatch(setLanguage('en'))}
        >
          <View style={[styles.langIconCircle, currentLanguage === 'en' && styles.langIconCircleActive]}>
             <Text  style={[styles.langIconText, currentLanguage === 'en' && styles.langIconTextActive]}>En</Text>
          </View>
          <Text  style={styles.langText}>English</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          style={[styles.langPill, currentLanguage === 'ar' && styles.langPillActive]}
          onPress={() => dispatch(setLanguage('ar'))}
        >
          <View style={[styles.langIconCircle, currentLanguage === 'ar' && styles.langIconCircleActive]}>
             <Text style={[styles.langIconText,{marginTop:isiOS?normalize(-10):normalize(-7)}, currentLanguage === 'ar' ? styles.langIconTextActive : {fontSize: normalize(18)}]}>ع</Text>
          </View>
          <Text  style={styles.langText}>Arabic</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

export default BottomTabHidden;

const styles = StyleSheet.create({
  bottomView: {
    borderTopLeftRadius: normalize(20),
    borderTopRightRadius: normalize(20),
    width: SCREEN_WIDTH,
    position: 'absolute',
    bottom: 0,
    // backgroundColor: '#006838', // Brand green
    paddingTop: normalize(20),
    paddingBottom: Platform.OS == 'ios' ? normalize(40) : normalize(20),
    paddingHorizontal: normalize(20),
    shadowOffset: {
      height: -7,
      width: 0,
    },
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 20,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: normalize(20),
  },
  fontSizeSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  fontSizeItem: {
    alignItems: 'center',
    marginRight: normalize(12),
    marginTop:normalize(-25)
  },
  fontSizeLabel: {
    color: '#FFFFFF',
    fontSize: normalize(10),
    marginBottom: normalize(4),
    fontFamily: getFontFamily('medium'),
  },
  radioCircle: {
    width: normalize(24),
    height: normalize(24),
    borderRadius: normalize(12),
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioCircleActive: {
    backgroundColor: '#D9AD56',
  },
  radioInner: {
    width: normalize(8),
    height: normalize(8),
    borderRadius: normalize(4),
    backgroundColor: '#FFFFFF',
  },
  middleLine: {
    height: '80%',
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginHorizontal: normalize(15),
  },
  themeSection: {
    justifyContent: 'center',
  },
  sizeSelectorView: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 30,
    width: normalize(90),
    height: normalize(40),
    overflow: 'hidden',
    // paddingHorizontal: normalize(4),
    backgroundColor: '#FFFFFF',
  },
  themeToggleContent: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 0,
  },
  activeModeLight: {
    position: 'absolute',
    zIndex: 1,
    left: normalize(4),
    alignItems:'center',
    justifyContent:'center',
    // paddingHorizontal:normalize(4)
  },
  activeModeDark: {
    position: 'absolute',
    zIndex: 1,
    left: normalize(-2),
    alignItems:'center',
    justifyContent:'center',
  },
  modetxt: {
    fontSize: normalize(16),
    // fontFamily: getFontFamily('semibold'),
    paddingHorizontal: normalize(10),
  },
  tickBtn: {
    paddingLeft: normalize(15),
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: normalize(16),
    backgroundColor:'#090A0933',
    borderRadius:normalize(25),
    height:normalize(40),
    alignItems:'center',
    alignSelf:'center',
    paddingHorizontal:normalize(5)
  },
  langPill: {
    flexDirection: 'row',
    alignItems: 'center',
    // backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: normalize(25),
    // paddingVertical: normalize(8),
    paddingHorizontal: normalize(5),
    width: normalize(110),
    height:normalize(30)
  },
  langPillActive: {
    backgroundColor: '#D9AD56',
  },
  langIconCircle: {
    width: normalize(28),
    height: normalize(28),
    borderRadius: normalize(14),
    backgroundColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: normalize(5),
  },
  langIconCircleActive: {
    backgroundColor: 'transparent',
  },
  langIconText: {
    color: '#FFFFFF',
    fontSize: normalize(18),
    fontFamily: getFontFamily('semibold'),
    lineHeight:normalize(25),
  },
  langIconTextActive: {
    color: '#006838', // Green text on gold background in circle? Wait, image shows white text.
    color: '#FFFFFF',
    fontSize: normalize(18),
    fontFamily: getFontFamily('semibold'),
    lineHeight:normalize(25)
  },
  langText: {
    color: '#FFFFFF',
    fontSize: normalize(16),
    fontFamily: getFontFamily('Bold'),
  },
});
