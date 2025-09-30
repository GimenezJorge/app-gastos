import { Ionicons } from "@expo/vector-icons";

type IoniconsName = keyof typeof Ionicons.glyphMap;

export interface HeaderProps {
  title: string;                
  onBackPress?: () => void;
  onNextPress?: () => void;
  leftIcon?: IoniconsName;
  rightIcon?: IoniconsName;
}
