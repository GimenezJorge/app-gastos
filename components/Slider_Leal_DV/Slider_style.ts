import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  SliderWrapper: {
    flexDirection: "row",
    alignItems: "center",   
    justifyContent: "flex-start", 
    gap: 8, 
  },
  ToggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15, 
  },
  ToggleSwitch: {
    width: 60,
    height: 30,
    borderRadius: 30,
    justifyContent: 'center',
    position: 'relative',
    padding: 1,
  },
  ToggleCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    position: 'absolute',
    top: 1,
  },
  On: {
    backgroundColor: 'white',
  },
  Off: {
    backgroundColor: '#FFA500',
  },
  CircleOn: {
    backgroundColor: '#ff6a00',
    left: 31,
  },
  CircleOff: {
    backgroundColor: '#ffffff',
    left: 1,
  },
  Label: {
    color: 'white',
    fontSize: 18,
    marginLeft: 10,
  },
});