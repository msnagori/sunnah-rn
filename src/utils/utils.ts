import { APP_VERSION_ANDROID, APP_VERSION_IOS } from "@/constants/constants";
import { CURRENT_ENV } from "@/services/api";
import { isiOS } from "./platform";

export const capitalizeFirst = (value: string): string => {
  if (!value) return "";
  const lower = value.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
};
export const getAppVersion = () => {
  const ver = `Version ${isiOS ? APP_VERSION_IOS : APP_VERSION_ANDROID} ${CURRENT_ENV}`;
  return ver;
};
export const getTimezoneOffsetInSeconds = () => {
  const offsetInMinutes = new Date().getTimezoneOffset(); // e.g. -330 for IST
  return offsetInMinutes * 60; // convert to seconds
};
export const truncateText = (text: string, maxLength: number): string => {
  if (!text) return "";

  return text.length > maxLength
    ? text.substring(0, maxLength)
    : text;
};