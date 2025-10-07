import { themes } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { styles } from "./styles";
import { HeaderProps } from "./types";

const Header: React.FC<HeaderProps> = ({
  title,
  onBackPress,
  onNextPress,
  leftIcon,
  rightIcon,
}) => {
  const leftIconName = leftIcon ?? "chevron-back";
  const rightIconName = rightIcon ?? "chevron-forward";

  return (
    <View style={styles.container}>
      <View style={styles.side}>
        {onBackPress && (
          <TouchableOpacity style={styles.pillBtn} onPress={onBackPress}>
            <Ionicons name={leftIconName} size={24} color={themes.header.icon} />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.center}>
        <Text style={styles.title}>{title}</Text>
      </View>

      <View style={styles.side}>
        {onNextPress && (
          <TouchableOpacity style={styles.pillBtn} onPress={onNextPress}>
            <Ionicons
              name={rightIconName}
              size={24}
              color={themes.header.icon}
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default Header;
