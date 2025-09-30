import React, { useEffect, useMemo, useRef } from "react";
import { Text, Animated, Easing } from "react-native";

import { screenHeight, themes } from "@/constants/theme";
import { NotifProps } from "@/constants/interfaces";
import { IStatus } from "@/constants/enums";

import { styles } from "./styles";

const DURATION = 700;
const VISIBLE_TIME = 3000; // 3 segundos visible

export function Notif({ status, text, isVisible }: NotifProps) {
  const translateY = useRef(new Animated.Value(screenHeight)).current;

  const backgroundColor = useMemo(() => {
    switch (status) {
      case IStatus.success:
        return themes.toast.success;
      case IStatus.warning:
        return themes.toast.warning;
      default:
        return themes.toast.error;
    }
  }, [status]);

  useEffect(() => {
    if (!isVisible) {
      // Reset al salir (opcional)
      translateY.setValue(screenHeight);
      return;
    }

    // Animación: entra desde abajo
    Animated.timing(translateY, {
      toValue: 0, // llega a la posición final (bottom: 0 + marginBottom)
      duration: DURATION,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();

    // Programar salida después de VISIBLE_TIME
    const timer = setTimeout(() => {
      Animated.timing(translateY, {
        toValue: -100, // sube fuera de pantalla
        duration: DURATION,
        easing: Easing.in(Easing.ease),
        useNativeDriver: true,
      }).start();
    }, VISIBLE_TIME);

    // Cleanup: limpiar el timeout si el componente se desmonta
    return () => clearTimeout(timer);
  }, [isVisible, translateY]);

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
      <Text style={styles.notifText}>{text}</Text>
    </Animated.View>
  );
}
