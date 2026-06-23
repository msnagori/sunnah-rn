import { type ReactElement } from "react";
import Toast from "react-native-toast-message";

import { normalizedSizes } from "@/theme";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ErrorToastPreview } from "./ErrorToastPreview";
import { InfoToastPreview } from "./InfoToastPreview";
import { SuccessToastPreview } from "./SuccessToastPreview";

export const AppToast = (): ReactElement => {
  const Insets = useSafeAreaInsets();
  return (
    <Toast
      config={{
        success: ({ text1 }) => <SuccessToastPreview text1={text1} />,
        error: ({ text1 }) => <ErrorToastPreview text1={text1} />,
        info: ({ text1, text2 }) => (
          <InfoToastPreview text1={text1} text2={text2 ?? ""} />
        ),
      }}
      topOffset={Insets.top + normalizedSizes["size8"]}
    />
  );
};
