import images from "@/assets/images/images";
import { View } from "@/components";
import { Image } from "expo-image";
import { ReactElement, useEffect, useState } from "react";
import { styles } from "./Splash.styles";

export const SPLASH_DURATION_MS = 2000; // 10 seconds
export function Splash(): ReactElement {
  const TOTAL_STEPS = 100; // keep ProgressBar scale simple
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frameId: number;
    const start = Date.now();
    const animate = () => {
      const elapsed = Date.now() - start;
      const percent = Math.min(elapsed / SPLASH_DURATION_MS, 1);
      setProgress(percent * TOTAL_STEPS);
      if (percent < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };
    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <View style={styles.viewContainer}>
      <Image source={images.splash} style={styles.imgLogo} />
      {/* <SafeAreaView color={"themeBg"}> */}
      {/* <View isAbsolute center>
          <View style={styles.viewLogoContainer}>
            <Image source={images.splash} style={styles.imgLogo} />
          </View>
        </View>
        <View isFlex /> */}
      {/* <View p={"size16"}>
          <ProgressBar
            value={progress}
            maxValue={TOTAL_STEPS}
            primaryColor="white"
            secondaryColor="white60"
          />
        </View> */}
      {/* </SafeAreaView> */}
    </View>
  );
}
