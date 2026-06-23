import Toast from "react-native-toast-message";

export const showSuccessToast = (message: string): void => {
  Toast.show({
    type: "success",
    text1: message,
  });
};

export const hideToast = (): void => {
  Toast.hide();
};

export const showInfoToast = (title: string, message?: string): void => {
  Toast.show({
    type: "info",
    text1: title,
    text2: message,
  });
};

export const showErrorToast = (message: string): void => {
  Toast.show({
    type: "error",
    text1: message,
  });
};
export const toastMealLoggedSuccsfully = (
  message: string,
  onUndo: () => void
): void => {
  Toast.show({
    type: "mealLogged",
    text1: message,
    onPress: onUndo,
  });
};
