import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  sliderWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15, // Nota: `gap` no funciona en RN puro, podés usar `marginRight` manual si necesitás espacio.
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
    backgroundColor: 'white',
  },
  off: {
    backgroundColor: '#FFA500',
  },
  circleOn: {
    backgroundColor: '#ff6a00',
    left: 31,
  },
  circleOff: {
    backgroundColor: '#ffffff',
    left: 1,
  },
  label: {
    color: 'white',
    fontSize: 18,
    marginLeft: 10,
  },
});