// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*'],
    extends: [
      '@react-native-community',
      'plugin:prettier/recommended',
      '@tanstack/eslint-plugin-query',
    ],
    plugins: ['prettier'],
    rules: {
      'prettier/prettier': ['error'],
    },
  },
]);
