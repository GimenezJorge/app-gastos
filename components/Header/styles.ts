import { themes } from "@/constants/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 10,
    width: "100%",              
    height: 74,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: themes.header.backgroundColor,
    borderRadius: 20,
    paddingHorizontal: 12,
    alignSelf: "center",        
  },
  side: {
    width: 56,                  
    alignItems: "center",
    justifyContent: "center",
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  pillBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,           
    backgroundColor: themes.header.buttonBg, 
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 30,               
    fontWeight: "600",
    color: themes.header.text,  
    textAlign: "center",
  },
});
