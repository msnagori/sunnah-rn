import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import {
  Animated,
  BackHandler,
  Platform,
  StatusBar,
  StyleSheet,
  View
} from 'react-native';
import WebView from 'react-native-webview';
//import {Icn_Font_White} from '../../../../assets/icons/icon';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DeviceInfo from 'react-native-device-info';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
//import BackgroundImg from '../../../../components/BackgroundImg';
import BottomTabHidden from '@/components/BottomTabHidden';
//import Loader from '../../../../components/Loader';
//import TopHeader from '../../../../components/TopHeader';
//import { COLORS, SIZES } from '../../../../global_data/appTheme';
import { getZuhairFontBase64 } from '@/global-data/Global_Values';
import { useAppSelector } from '@/store/hooks';

let isTablet = DeviceInfo.isTablet();
const HtmlViewer = forwardRef(({navigation, route}, ref) => {
  const [isVisible, setIsVisible] = useState(false);
  const [webViewloaded, setWebViewloaded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [scrollPosition, setScrollPosition] = useState();
  const { fontSizeIndex, themeIndex } = useAppSelector((state) => state.htmlSettings);
  
  // Map index to actual values
  const currentFontSize = fontSizeIndex === 0 ? '0.95' : fontSizeIndex === 1 ? '1.1' : '1.3';
  const bg_Color = themeIndex === 0 ? 'white' : 'black';
  const txtColor = themeIndex === 0 ? 'black' : 'white';
  const [activeUrl, setActiveUrl] = useState(route.params.key);
  const animation = useRef(new Animated.Value(0)).current;
  const webViewRef = useRef(null);
  let scrollRef = useRef();
  const safeAreaInset = useSafeAreaInsets();
  const currentLanguage = useAppSelector((state) => state.language?.language);
  const showEnglish = currentLanguage === 'en';
  
  //console.log('--- HtmlViewer Language Status ---', { currentLanguage, showEnglish });
  useImperativeHandle(ref, () => ({
    toggle
  }));

  const [htmlContent, setHtmlContent] = useState('');

  useEffect(() => {
    loadHtml();
  }, []);

  const loadHtml = async () => {
    //console.log('html ----------> start');

    let html = '';

    try {
      // Use expo-asset and expo-file-system to correctly load bundled assets on iOS
      const { Asset } = require('expo-asset');
      const FileSystem = require('expo-file-system/legacy');
      
      const fileModule = getCurrentUrl(route?.params?.fileName);
      const [asset] = await Asset.loadAsync(fileModule);
      html = await FileSystem.readAsStringAsync(asset.localUri || asset.uri);
    } catch (e) {
      console.log('Expo asset read failed:', e);
      html = '<p>Error loading content.</p>';
    }

    const fontBase64 = getZuhairFontBase64();

    const fontStyle = `
                @font-face {
                  font-family: 'zuhair';
                  src: url(data:font/opentype;base64,${fontBase64}) format('opentype');
                  font-weight: normal;
                  font-style: normal;
                }
             *{
            text-align: center;
        }
        p{
            margin: 0px;
        }

          .p1{
            margin: 20.0px 0.0px 0.0px 0.0px;
            text-align: center;
            font-family:  Helvetica ;
            font-size: 30px;
            line-height: 100%;
          }
          .verse-block {
              margin-bottom: 30px;
              padding-bottom: 15px;
            }
          .new_line {
            margin: 32.0px 0.0px 0.0px 0.0px;
          }

          .arbic {
            font-family:  'zuhair' ;
            font-size: 30px;

          }
            .english {
              text-align: center ;
            font-family:  Helvetica !important;
            font-size: 20px;
            line-height: 125%;
            margin-top: 12px;
            margin-bottom: 25px;
            }
          .arabic-small {
            margin: 0.0px 0.0px 0.0px 0.0px;
            text-align: center;
            font-family:  'zuhair' ;
            font-size:18px;
          }
          .pages {
              max-inline-size: 800px;
              margin: auto;
            }
        .arabic-xsmall {
            margin: 0.0px 0.0px 0.0px 0.0px;
            text-align: center;
            font-family:  'zuhair' ;
            font-size:14px;
          }

          .eng_text {
            text-align: center ;
            font-family:  Helvetica !important;
            font-size: 20px;
            line-height: 125%;
            margin-top: 12px;
            margin-bottom: 25px;
          }

          .eng_text_heading {
            text-align: center ;
            font-family: Helvetica !important;
            font-size: 26px;
          }
          .numbering {
            margin: 0.0px 0.0px 10.0px 0.0px;
            font-family: Helvetica ;
            font-size: 24px;
            text-align: center;
            direction: rtl !important;
          }
            .english {
              text-align: center ;
              font-family:  Helvetica !important;
              font-size: 20px;
              line-height: 125%;
              margin-top: 12px;
              margin-bottom: 25px;
            }
              `;

    const finalHtml = html.replace(
      '<style id="dynamic-font-style"></style>',
      `<style id="dynamic-font-style">${fontStyle}</style>`,
    );
    //console.log('html ---------->', finalHtml);

    setHtmlContent(finalHtml);
  };
  useEffect(() => {
    getPageScrollPosition();
  }, []);

  // Font size is now managed via Redux

  const toggle = () => {
    setIsVisible(!isVisible);
    Animated.timing(animation, {
      toValue: isVisible ? 0 : 1,
      duration: 350,
      useNativeDriver: true,
    }).start();
  };

  const coverTransform = {
    transform: [
      {
        translateY: animation.interpolate({
          inputRange: [0, 1],
          outputRange: [350, 0],
        }),
      },
    ],
  };

  const funcChangeFontSize = size => {
    if (webViewRef.current) {
      webViewRef.current.injectJavaScript(
        `document.body.style.zoom = ${size}; true;`,
      );
    }
  };

  const funcChangeTheme = theme => {
    const backGroundColor = `document.getElementsByTagName('body')[0].style.background ='${theme}'`;
    if (webViewRef.current) {
      webViewRef.current.injectJavaScript(backGroundColor);
    }
  };
  const funcChangeFontColor = theme => {
    const fontColor = `document.getElementsByTagName('body')[0].style.color = '${theme}'`;
    if (webViewRef.current) {
      webViewRef.current.injectJavaScript(fontColor);
    }
  };

  const funcScrollToPosition = position => {
    const scrollToPosition = `window.scroll({top: ${position}, left: 0, behavior: 'smooth'})`;

    if (webViewRef.current) {
      webViewRef.current.injectJavaScript(scrollToPosition);
    }
  };

  const injectEnglishVisibility = (show) => {
    const js = `
      (function() {
        var style = document.getElementById('english-visibility-style');
        if (!style) {
          style = document.createElement('style');
          style.id = 'english-visibility-style';
          document.head.appendChild(style);
        }
        style.innerHTML = '.eng_text, .english { display: ${show ? 'block' : 'none'} !important; }';
      })();
      true;
    `;
    webViewRef.current?.injectJavaScript(js);
  };

  function handleBack() {
    if (webViewRef.current) {
      if (Platform.OS == 'android') {
        webViewRef.current.clearCache(true);
      }
    }
    savePageScrollPosition();
    navigation.goBack();
  }

  // get scroll position

  async function getPageScrollPosition() {
    try {
      const value = await AsyncStorage.getItem(
        `SCROLLPOSITION-${route?.params?.fileName}`,
      );
      if (value !== null) {
        console.log('got scroll Position', value);
        setScrollPosition(value);
      } else {
        setScrollPosition(0);
      }
    } catch (e) {
      console.log('error getting scroll position value in async storage', e);
    }
  }

  // save scroll position

  async function savePageScrollPosition() {
    try {
      let pos = scrollRef.current.toFixed(0);
      await AsyncStorage.setItem(
        `SCROLLPOSITION-${route?.params?.fileName}`,
        pos,
      );
    } catch (e) {
      console.log(
        'error saving savePageScrollPosition value in async storage',
        e,
      );
    }
  }

  // getting the scroll position of webView
  const handleScroll = event => {
    const {nativeEvent} = event;
    const {contentOffset} = nativeEvent;
    scrollRef.current = contentOffset?.y;
  };

  // handling back button click android

  const handleBackPress = async () => {
    savePageScrollPosition();
    navigation.goBack();
    // Allow the default back button behavior
    return false;
  };

  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', handleBackPress);

    // Clean up the event listener
    // return () => BackHandler.exitApp();
  }, []);

  useEffect(() => {
    injectEnglishVisibility(showEnglish);
  }, [showEnglish]);

  useEffect(() => {
    if (webViewloaded) {
      funcChangeFontSize(currentFontSize);
      funcChangeTheme(bg_Color);
      funcChangeFontColor(txtColor);
    }
  }, [fontSizeIndex, themeIndex, webViewloaded]);

  return (
    <>
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent={true}
      />
      {/* <BackgroundImg /> */}
      <View
        style={{
          flex: 1,
          paddingTop: Platform.OS == 'android' ? 0 : 0,
        }}>
        
        {/* <TopHeader
          onLeftButtonClick={() => handleBack()}
          onRightButtonClick={() => {
            toggle();
          }}
          BackIcn={true}
          label={route?.params?.fileName}
          rightIcn={<View/>
          }
          /> */}
          {/* <Icn_Font_White
            width={isTablet ? 55 : 38}
            height={isTablet ? 55 : 38}
          /> */}

        <View
          // style={[styles.bodyView]}>
          style={[
            styles.bodyView,
            Platform.OS === 'android' &&
            Platform.Version >= 35 &&
            safeAreaInset.bottom > 30
              ? {marginBottom: safeAreaInset.bottom || 0}
              : {marginBottom: 0},
          ]}>
          {/* <Loader isVisible={isLoading} /> */}
          <View
            style={{
              flex: 1,
              marginTop: -6,
              backgroundColor: 'transparent',
              width:'100%'
            }}>
            {/* DEBUG UI */}
            {/* <View style={{ backgroundColor: 'yellow', padding: 10, zIndex: 999 }}>
              <Text>Params: {JSON.stringify(route?.params)}</Text>
              <Text>HTML Length: {htmlContent?.length || 0}</Text>
              <Text>HTML Snippet: {htmlContent?.substring(0, 50)}</Text>
            </View> */}

            {htmlContent ? (
              <WebView
                source={{html: htmlContent, baseUrl: ''}}
                showsVerticalScrollIndicator={false}
                cacheEnabled={false}
                scalesPageToFit
                pagingEnabled={false}
                javaScriptEnabled={true}
                bounces={false}
                domStorageEnabled={true}
                originWhitelist={['*']}
                onLoad={() => {
                  try {
                    funcChangeFontSize(currentFontSize || 1.1);
                    funcChangeFontColor(txtColor || 'black');
                    funcChangeTheme(bg_Color || 'white');
                    funcScrollToPosition(scrollPosition || 0);
                    injectEnglishVisibility(showEnglish);
                  } catch (e) {
                    console.log('WebView JS Injection failed', e);
                  }
                  setTimeout(() => {
                    setWebViewloaded(true);
                    setIsLoading(false);
                  }, 400);
                }}
                ref={webViewRef}
                onScroll={handleScroll}
                style={{
                  flex: 1,
                  backgroundColor: bg_Color || 'white',
                  opacity: 1,
                }}
              />
            ) : null}
          </View>

           <Animated.View style={[styles.BottomSheetView, coverTransform]}>
            <BottomTabHidden
              isTabOpen={true}
              handleClick={() => toggle()}
              theme={val => {
                // Settings are now handled via Redux dispatch in BottomTabHidden
              }}
              fontSize={val => {
                // Settings are now handled via Redux dispatch in BottomTabHidden
              }}
            />
          </Animated.View> 
        </View>
      </View>
    </>
  );

  function getCurrentUrl(key) {
    switch (key) {
      case '99 Durood':
        return require('@/assets/html/99DuroodLatest.html');
      case '40 Durood':
        return require('@/assets/html/40SalatAndSalam.html');
    }
  }

  function getCurrentUrlFileName(key) {
    switch (key) {
      case '99 Durood':
        {
          return '99DuroodLatest.html';
        }
      case '40 Durood':
        {
          return '40Salat&Salam.html';
        }
      
    }
  }
});

const styles = StyleSheet.create({
  BottomSheetView: {
    width: '100%',
    height: 85,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  bodyView: {
    flex: 1,
    //borderTopLeftRadius: 20,
    //borderTopRightRadius: 20,
    backgroundColor: "#fff",
    alignItems: 'center',
    // paddingTop: 20,
    // marginTop: 5,
    overflow: 'hidden',
  },
  toptxtView: {
    // paddingBottom: 10,
    borderBottomWidth: 2,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    // marginBottom: 10,
  },
});

export default HtmlViewer;
