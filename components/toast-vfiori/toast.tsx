import React, { useEffect, useMemo, useRef } from "react";
import { Text, Animated } from "react-native";

import { screenHeight, themes } from "@/constants/theme";
import { NotifProps } from "@/constants/interfaces";
import { IStatus } from "@/constants/enums";

import { styles } from "./style";

export function Notif({ status, text, isVisible }: NotifProps) {
  const translateY = useRef(new Animated.Value(screenHeight)).current;
  const delay = 500;

  const backgroundColor = useMemo(() => {
    switch (status) {
      case IStatus.success:
        return "green";
      case IStatus.warning:
        return "yellow";
      default:
        return themes.toast.error;
    }
  }, [status]);

  useEffect(() => {
    if (!isVisible) return;

    Animated.timing(translateY, {
      toValue: -10,
      duration: 700,
      delay,
      useNativeDriver: true,
    }).start();
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <Animated.View
      style={[
        styles.notif,
        {
          backgroundColor,
          transform: [{ translateY }],
        },
      ]}
    >
      <Text>{text}</Text>
    </Animated.View>
  );
}
