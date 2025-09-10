import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function CustomInput({
  placeholder,
  label,
  leftIcon,
  rightIcon,
  onRightIconPress,
  value,
  onChangeText,
  maxLabelLength = 25,
  maxTextLength = 50,
  state = 'default', // 'default', 'success', 'error', 'loading'
  errorMessage,
}) {
  const getBorderColor = () => {
    switch(state) {
      case 'success': return 'green';
      case 'error': return 'red';
      case 'loading': return 'gray';
      default: return '#ccc';
    }
  };

  const renderIcon = (icon, color='black') => icon ? <Ionicons name={icon} size={20} color={color} /> : null;

  const trimmedLabel = label && label.length > maxLabelLength 
    ? label.slice(0, maxLabelLength) + '…' 
    : label;

  const trimmedValue = value && value.length > maxTextLength 
    ? value.slice(0, maxTextLength) + '…' 
    : value;

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{trimmedLabel}</Text>}
      <View style={[styles.inputWrapper, { borderColor: getBorderColor() }]}>
        {leftIcon && renderIcon(leftIcon, '#555')}
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          value={trimmedValue}
          onChangeText={onChangeText}
          placeholderTextColor="#aaa"
        />
        {rightIcon && (
          <TouchableOpacity 
            onPress={onRightIconPress} 
            disabled={!onRightIconPress} 
            style={styles.rightIconWrapper}
          >
            {renderIcon(rightIcon, '#555')}
          </TouchableOpacity>
        )}
        {state === 'success' && renderIcon('checkmark-circle', 'green')}
        {state === 'error' && renderIcon('alert-circle', 'red')}
        {state === 'loading' && renderIcon('refresh-circle', 'gray')}
      </View>
      {errorMessage && <Text style={styles.error}>{errorMessage}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 10 },
  label: { fontSize: 14, marginBottom: 4, color: '#333' },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 44,
    backgroundColor: '#fff'
  },
  input: { flex: 1, fontSize: 16, paddingVertical: 6, color: '#000' },
  rightIconWrapper: { paddingLeft: 8 },
  error: { color: 'red', fontSize: 12, marginTop: 4 }
});
