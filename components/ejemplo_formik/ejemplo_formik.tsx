import React from "react";
import { View, TextInput, Button, Text, Alert } from "react-native";
import { Formik } from "formik";

// Componente de ejemplo simple de Formik con validación mínima de email
export default function EjemploFormik() {
	return (
		<Formik
			initialValues={{ nombre: "", email: "" }} // Estado inicial del formulario
			onSubmit={(values) => {
				// Validación mínima: el email debe contener "@"
				if (!values.email.includes("@")) {
					Alert.alert("Error", "Email inválido");
					return;
				}
				// Acción al enviar el formulario si todo está bien
				Alert.alert(
					"Datos enviados",
					`Nombre: ${values.nombre}\nEmail: ${values.email}`
				);
			}}
		>
			{({ handleChange, handleSubmit, values }) => (
				<View style={{ padding: 20 }}>
					{/* Campo de texto para el nombre */}
					<TextInput
						placeholder="Nombre"
						onChangeText={handleChange("nombre")}
						value={values.nombre}
						style={{
							borderWidth: 1,
							borderColor: "#aaa",
							borderRadius: 8,
							padding: 10,
							marginBottom: 12,
						}}
					/>

					{/* Campo de texto para el email */}
					<TextInput
						placeholder="Email"
						onChangeText={handleChange("email")}
						value={values.email}
						keyboardType="email-address"
						style={{
							borderWidth: 1,
							borderColor: "#aaa",
							borderRadius: 8,
							padding: 10,
							marginBottom: 12,
						}}
					/>

					{/* Botón para enviar el formulario */}
					<Button
						title="Enviar"
						onPress={handleSubmit as () => void} // Cast para TypeScript
					/>

					{/* Muestra en pantalla los valores actuales */}
					<View style={{ marginTop: 20 }}>
						<Text style={{ fontWeight: "bold" }}>Valores actuales:</Text>
						<Text>Nombre: {values.nombre}</Text>
						<Text>Email: {values.email}</Text>
					</View>
				</View>
			)}
		</Formik>
	);
}
