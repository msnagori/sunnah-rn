import { normalize } from '@/utils';
import React, { useCallback, useEffect, useState } from 'react';
import { LayoutChangeEvent, StyleSheet, View, ScrollView } from 'react-native';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { Text, TextProps } from './Text/Text';

interface MarqueeTextProps extends TextProps {
  speed?: number; // pixels per second
  delay?: number;
  gap?: number;
}

export const MarqueeText = ({
  children,
  speed = 40,
  delay = 1000,
  gap = 50,
  style,
  ...rest
}: MarqueeTextProps) => {
  const [containerWidth, setContainerWidth] = useState(0);
  const [textWidth, setTextWidth] = useState(0);
  const translateX = useSharedValue(0);

  const handleContainerLayout = useCallback((e: LayoutChangeEvent) => {
    setContainerWidth(e.nativeEvent.layout.width);
  }, []);

  const handleTextLayout = useCallback((e: LayoutChangeEvent) => {
    const measuredWidth = e.nativeEvent.layout.width;
    if (measuredWidth > 0) {
      // Use a small buffer to ensure we don't truncate
      setTextWidth(measuredWidth + 1);
    }
  }, []);

  useEffect(() => {
    // Reset measurement when children change to avoid using stale truncated widths
    setTextWidth(0);
  }, [children]);

  useEffect(() => {
    const shouldScroll = textWidth > containerWidth && containerWidth > 0;
    
    if (shouldScroll) {
      const scrollDistance = textWidth + gap;
      const duration = (scrollDistance / speed) * 1000;

      translateX.value = 0;
      translateX.value = withDelay(
        delay,
        withRepeat(
          withTiming(-scrollDistance, {
            duration: duration,
            easing: Easing.linear,
          }),
          -1,
          false
        )
      );
    } else {
      cancelAnimation(translateX);
      translateX.value = 0;
    }

    return () => cancelAnimation(translateX);
  }, [textWidth, containerWidth, speed, delay, gap]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const shouldScroll = textWidth > containerWidth && containerWidth > 0;

  return (
    <View style={styles.container} onLayout={handleContainerLayout}>
      {/* 
          Ghost measurement: We use an absolute horizontal ScrollView that is invisible.
          ScrollView naturally allows its children to take their full width without 
          any truncation constraints from the parent tree.
      */}
      <ScrollView 
        horizontal 
        style={styles.ghostScroll} 
        pointerEvents="none"
        showsHorizontalScrollIndicator={false}
      >
        <Text
          {...rest}
          key={children?.toString()} // Force re-render/re-measure when content changes
          style={[style, styles.ghostText]}
          onLayout={handleTextLayout}
          numberOfLines={1}
          ellipsizeMode="clip"
        >
          {children}
        </Text>
      </ScrollView>

      <Animated.View style={[
        styles.animatedView, 
        shouldScroll ? animatedStyle : { justifyContent: 'center', width: '100%' }
      ]}>
        <View style={[styles.textWrapper, shouldScroll && { width: textWidth }]}>
          <Text 
            {...rest} 
            style={style} 
            numberOfLines={1}
            ellipsizeMode={shouldScroll ? "clip" : "tail"}
          >
            {children}
          </Text>
        </View>

        {shouldScroll && (
          <View style={[styles.textWrapper, { marginLeft: gap, width: textWidth }]}>
            <Text 
              {...rest} 
              style={style} 
              numberOfLines={1}
              ellipsizeMode="clip"
            >
              {children}
            </Text>
          </View>
        )}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    width: '100%',
  },
  ghostScroll: {
    position: 'absolute',
    opacity: 0,
    zIndex: -1,
    width: 2000,
  },
  ghostText: {
    // No width or flex constraints here
    alignSelf: 'flex-start',
    backgroundColor: 'transparent',
  },
  animatedView: {
    flexDirection: 'row',
  },
  textWrapper: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
  },
});
