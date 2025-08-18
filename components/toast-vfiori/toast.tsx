import React, { useEffect, useRef } from "react";
import { View, Text, Animated } from "react-native";
import { styles } from "./_style";

type NotifProps = {
  backgroundColor: string;
  text: string;
  delay: number;
};

function Notif({ backgroundColor, text, delay }: NotifProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1500,
        delay,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        delay,
        useNativeDriver: true,
      }),
    ]).start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Animated.View
      style={[
        styles.notif,
        {
          backgroundColor,
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }],
        },
      ]}
    >
      <Text>{text}</Text>
    </Animated.View>
  );
}

// contenedor principal
export default function ToastApp() {
  return (
    <View style={styles.contenedor}>
      <Notif backgroundColor="lightgreen" text="Aceptado" delay={0} />
      <Notif backgroundColor="yellow" text="Precaución" delay={0} />
      <Notif backgroundColor="red" text="Denegado" delay={0} />
    </View>
  );
}
