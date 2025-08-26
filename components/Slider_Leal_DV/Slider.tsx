import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from './Slider_style';

export default function Slider() {
  const [isOn, setIsOn] = useState(false);

  const toggle = () => {
    setIsOn(prev => !prev);
  };

  return (
    <View style={styles.sliderWrapper}>
      <TouchableOpacity onPress={toggle} style={styles.toggleContainer}>
        <View style={[styles.toggleSwitch, isOn ? styles.on : styles.off]}>
          <View style={[styles.toggleCircle, isOn ? styles.circleOn : styles.circleOff]} />
        </View>
        <Text style={styles.label}>{isOn ? 'Prendido' : 'Apagado'}</Text>
      </TouchableOpacity>
    </View>
  );
}
