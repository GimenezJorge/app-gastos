import { MaterialIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TextInput, View } from 'react-native';

const MiInput = () => {
  const [email, setEmail] = useState('');
  const [isValid, setIsValid] = useState(null); // null = no mostrar ícono
  const [loading, setLoading] = useState(false);

  const validarEmail = (text) => {
    setLoading(true);
    setIsValid(null);

    setTimeout(() => {
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (text.length === 0) {
        setIsValid(null);
      } else {
        setIsValid(regex.test(text));
      }
      setLoading(false);
    }, 1200);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Correo electrónico</Text>

      <View style={styles.inputRow}>
        <MaterialIcons name="person" size={40} color="white" style={styles.icon} />

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="your_e-mail@example.com"
            placeholderTextColor="#aaa"
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              validarEmail(text);
            }}
          />
        </View>

        {loading && <ActivityIndicator size="small" color="white" style={styles.iconFeedback} />}
        {!loading && isValid === true && (
          <MaterialIcons name="check-circle" size={25} color="orange" style={styles.iconFeedback} />
        )}
        {!loading && isValid === false && (
          <MaterialIcons name="cancel" size={25} color="red" style={styles.iconFeedback} />
        )}
      </View>

      {/* Mensaje de error debajo del input */}
      {!loading && isValid === false && (
        <Text style={styles.errorText}>Usuario o contraseña incorrecta</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 70,
    backgroundColor: "#888"
  },
  input: {
    color: 'black',
    fontSize: 16,
  },
  label: {
    marginBottom: 8,
    fontSize: 17,
    fontWeight: '400',
    color: 'orange',
    marginLeft: 48,
  },
  icon: {
    marginRight: 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputContainer: {
    width: 230,
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 33,
    backgroundColor: 'orange',
    justifyContent: 'center',
  },
  iconFeedback: {
    marginLeft: 10,
  },
  errorText: {
    color: 'red',
    fontSize: 14,
    marginLeft: 60,
    marginTop: 0, 
  },
});

export default MiInput;
