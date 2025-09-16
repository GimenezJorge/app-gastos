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

    // Simular carga de validación
    setTimeout(() => {
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (text.length === 0) {
        setIsValid(null);
      } else {
        setIsValid(regex.test(text));
      }
      setLoading(false);
    }, 500); // medio segundo de “cargando”
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Correo electrónico</Text>

      <View style={styles.inputRow}>
        <MaterialIcons name="person" size={20} color="#888" style={styles.icon} />

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="your_e-mail@example.com"
            placeholderTextColor="#aaa"
            value={email}
            onChangeText={(text) => {
              setEmail(text);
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
              }, 500);
  }}
/>
        </View>

        {loading && <ActivityIndicator size="small" color="#888" style={styles.iconFeedback} />}
        {!loading && isValid === true && (
          <MaterialIcons name="check-circle" size={20} color="green" style={styles.iconFeedback} />
        )}
        {!loading && isValid === false && (
          <MaterialIcons name="cancel" size={20} color="red" style={styles.iconFeedback} />
        )}
      </View>
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  input: {
  color:'black',                   
  fontSize: 16,
  },
  label: {
    marginBottom: 8,
    fontSize: 16,
    fontWeight: '500',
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
  borderColor: '#ccc',
  borderWidth: 1,
  borderRadius: 4,
  paddingHorizontal: 10,
  height: 40,
  justifyContent: 'center',
},
 iconFeedback: {
    marginLeft: 8,
  },
});

export default MiInput;