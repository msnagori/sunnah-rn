import { getTimezoneOffsetInSeconds } from "@/utils/utils";
import { Platform } from "react-native";
import DeviceInfo from "react-native-device-info";

export type Environment = 'dev' | 'staging' | 'production';
const BASE_URLS: Record<Environment, string> = {
  //dev: 'https://dev-sunnah-api.mgc26.in/app/v1',
  //staging: 'https://staging-sunnah-api.mgc26.in/app/v1',
  dev: 'https://dev-api.thewayofthebest.com/app/v1',
  staging: 'https://staging-api.thewayofthebest.com/app/v1',
  production: 'https://api.thewayofthebest.com/app/v1',
};
export const CURRENT_ENV: Environment = 'production';

export const ApiConfig = {
  API_BASE_URL: BASE_URLS[CURRENT_ENV],
  TIMEOUT: 10000,
};

export async function commonAPIHeaders() {
  const headers = {
    "Content-Type": "application/json",
    "appversion": DeviceInfo.getVersion(),
    "platform": Platform.OS,
    "device-id": await DeviceInfo.getUniqueId(),
    "environment": CURRENT_ENV,
    "timezoneOffset": getTimezoneOffsetInSeconds(),
  };

  console.log("headers = ", headers);

  return headers;
}