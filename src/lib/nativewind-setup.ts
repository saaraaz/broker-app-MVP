// Register expo-image with NativeWind cssInterop
// This allows className props to work on expo-image components
import { cssInterop } from "nativewind";
import { Image } from "expo-image";

// Register expo-image Image component with NativeWind
cssInterop(Image, {
  className: "style",
});
