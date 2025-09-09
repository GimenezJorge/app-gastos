import { themes } from '@/constants/theme';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  sliderWrapper: {
    flexDirection: "row",
    alignItems: "center",   
    justifyContent: "flex-start", 
    gap: 8, 
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15, 
  },
  toggleSwitch: {
    width: 60,
    height: 30,
    borderRadius: 30,
    justifyContent: 'center',
    position: 'relative',
    padding: 1,
  },
  toggleCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    position: 'absolute',
    top: 1,
  },
  on: {
    backgroundColor: themes.Slider.on,
  },
  off: {
    backgroundColor: themes.Slider.off,
  },
  circleOn: {
    backgroundColor: themes.Slider.circleOn,
    left: 31,
  },
  circleOff: {
    backgroundColor: themes.Slider.circleOff,
    left: 1,
  },
  label: {
    color: themes.Slider.label,
    fontSize: 18,
    marginLeft: 10,
  },
});