import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';

interface ISlider {
  label: string;
}

export default function Slider({ label }: ISlider) {
  const [status, setStatus] = useState(false);

  const toggle = () => {
    setStatus(prev => !prev);
  };

  return (
    <View style={styles.sliderWrapper}>
      <TouchableOpacity onPress={toggle} style={styles.toggleContainer}>
        <View style={[styles.toggleSwitch, status ? styles.on : styles.off]}>
          <View style={[styles.toggleCircle, status ? styles.circleOn : styles.circleOff]} />
        </View>
      </TouchableOpacity>

      <Text style={styles.label}>{label}</Text>
    </View>
  );
}
