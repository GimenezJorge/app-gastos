import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from './Slider_style';

interface ISlider {
  label: string;
}

export default function Slider({ label }: ISlider) {
  const [status, setStatus] = useState(false);

  const toggle = () => {
    setStatus(prev => !prev);
  };

  return (
    <View style={styles.SliderWrapper}>
      <TouchableOpacity onPress={toggle} style={styles.ToggleContainer}>
        <View style={[styles.ToggleSwitch, status ? styles.On : styles.Off]}>
          <View style={[styles.ToggleCircle, status ? styles.CircleOn : styles.CircleOff]} />
        </View>
      </TouchableOpacity>

      <Text style={styles.Label}>{label}</Text>
    </View>
  );
}
