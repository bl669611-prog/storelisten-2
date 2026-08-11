const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Fix for Windows: disable watchman (not required, uses node watcher instead)
config.watchFolders = [];
config.resolver.platforms = ['ios', 'android', 'native', 'web'];

module.exports = config;
