/**
 * Metro configuration for React Native
 * https://github.com/facebook/react-native
 *
 * @format
 */

const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');

const config = {
  maxWorkers: 2,  // 워커 수를 제한
  resetCache: true,  // 캐시 초기화
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
