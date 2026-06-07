const { getDefaultConfig } = require("expo/metro-config");
const path = require("path");

const config = getDefaultConfig(__dirname);

// Exclude tmp directories created by expo-sensors and other native packages
config.watchFolders = (config.watchFolders || []).filter(
  (folder) => !folder.includes("_tmp_")
);

const originalBlockList = config.resolver.blockList;
config.resolver.blockList = [
  ...(Array.isArray(originalBlockList) ? originalBlockList : originalBlockList ? [originalBlockList] : []),
  /.*_tmp_.*\/android\/.*/,
  /.*_tmp_.*\/ios\/.*/,
];

module.exports = config;
