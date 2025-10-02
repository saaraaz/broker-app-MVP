const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

// Point NativeWind at your Tailwind entry (global.css)
module.exports = withNativeWind(config, { input: "./global.css" });
