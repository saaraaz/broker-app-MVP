module.exports = function (api) {
  api.cache(true);
  return {
    // NativeWind v4 must be a PRESET; expo-router/babel is deprecated on SDK 50+
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel",
    ],
    // No plugins needed here for expo-router
  };
};
