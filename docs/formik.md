Formik (React Native)

¿Qué es Formik?
Formik es una librería para React y React Native que facilita el manejo de formularios.  
Controla el estado de los campos, la validación, los errores y el envío con muy poco código.  
Suele usarse junto con "Yup" para validar los datos.

¿Qué es Yup?
Yup es una librería que se usa junto con Formik para validar los datos del formulario.  
Permite definir reglas como que un campo sea obligatorio, que un email tenga formato correcto o que una contraseña tenga una longitud mínima.

Instalación
Para instalar Formik y Yup, se debe abrir la terminal dentro de la carpeta del proyecto y ejecutar:

npm install formik yup


Una vez instaladas, se importan en los archivos donde se necesiten con:


import { Formik } from "formik";
import * as Yup from "yup";


## Ejemplo básico

```tsx
import React from "react";                                                  // Importa React, necesario para crear componentes
import { View, TextInput, Button, Alert } from "react-native";              // Importa componentes nativos de React Native
import { Formik } from "formik";                                            // Importa Formik, la librería para manejar formularios

export default function Formulario() {                                      // Define un componente funcional llamado Formulario
	return (
		<Formik
			initialValues={{ nombre: "" }}                                  // Define los valores iniciales del formulario (un campo vacío "nombre")
			onSubmit={(values) => Alert.alert("Enviado", values.nombre)}    // Define qué hacer al enviar (muestra una alerta con el valor)
		>
			{({ handleChange, handleSubmit, values }) => (                  // Desestructura funciones y valores que da Formik
				<View> {/* Contenedor visual del formulario */}
					<TextInput
						placeholder="Nombre"                                // Texto que aparece como sugerencia en el campo
						onChangeText={handleChange("nombre")}               // Actualiza el valor del campo "nombre" cuando se escribe
						value={values.nombre}                               // Muestra el valor actual del campo
					/>
					<Button title="Enviar" onPress={() => handleSubmit()}   //Botón que envía el formulario
                    >  
				</View>
			)}
		</Formik>
	);
}

