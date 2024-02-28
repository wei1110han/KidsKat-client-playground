const path = require('path');

module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['module:metro-react-native-babel-preset'],
    plugins: [
      [
        'module-resolver',
        {
          extensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
          alias: {
            '@': path.resolve(__dirname, 'src/'),
          },
        },
      ],
      ['@babel/plugin-proposal-decorators', { legacy: true }],
      [
        'module:react-native-dotenv',
        {
          envName: 'APP_ENV',
          moduleName: '@env',
          path: '.env',
          safe: false,
          allowUndefined: true,
          verbose: false,
        },
      ],
      'react-native-reanimated/plugin',
    ],
  };
};
