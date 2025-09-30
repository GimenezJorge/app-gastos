import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  notif: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
    height: 40,
    width: "90%",
    marginLeft: "5%",
    marginRight: "5%",
    marginBottom: 20,
    position: "absolute",
    bottom: 0,
  },
  notifText: {
    color: "white",
    fontSize: 16,
    fontWeight: 500,
    margin: 20,
  },
});
