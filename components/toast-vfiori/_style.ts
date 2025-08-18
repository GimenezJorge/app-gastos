import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "space-around",
    alignItems: "stretch",
    paddingHorizontal: 10,
    backgroundColor: "#222",
    height: 59,
    minWidth: 200,
    padding: 20,
  },
  notif: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
    height: 40,
    minWidth: 200,
  },
});

export { styles };
