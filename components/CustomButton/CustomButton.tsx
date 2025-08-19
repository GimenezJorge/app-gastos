// components/CustomButton.tsx

import { IStatus } from '@/constants/enums';
import { useToast } from '@/context';
import React from 'react';
import { TouchableOpacity, Text, StyleSheet, GestureResponderEvent, ViewStyle, TextStyle } from 'react-native';

interface CustomButtonProps {
  title: string;
  style?: ViewStyle;
  textStyle?: TextStyle;
  disabled?: boolean;
}

const CustomButton: React.FC<CustomButtonProps> = ({ title, style, textStyle, disabled = false }) => {

  const {showToast} = useToast()
  return (
    <TouchableOpacity
      onPress={()=> showToast(IStatus.error, "OLA")}
      style={[styles.button, style, disabled && styles.disabled]}
      activeOpacity={0.7}
      disabled={disabled}
    >
      <Text style={[styles.text, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

export default CustomButton;

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  text: {
    color: '#fff',
    fontSize: 16,
  },
  disabled: {
    backgroundColor: '#999',
  },
});
