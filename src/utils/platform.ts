import { Platform } from 'react-native';
import DeviceInfo from 'react-native-device-info';

export const isiOS = Platform.OS === 'ios';
export const isAndroid = Platform.OS === 'android';
export const isTablet = DeviceInfo.isTablet();
export const isIPad = Platform.OS === 'ios' && Platform.isPad;
export const isAndroidTablet = Platform.OS === 'android' && DeviceInfo.isTablet();
