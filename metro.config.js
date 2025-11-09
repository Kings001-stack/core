const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

config.transformer = {
  ...config.transformer,
  enableBabelRCLookup: false,
};

config.resolver = {
  ...config.resolver,
  disableHierarchicalLookup: true,
  sourceExts: [...config.resolver.sourceExts, "cjs"],
};

module.exports = config;
