module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./'],
        alias: {
          '@shared': './src/shared',
          '@screens': './src/presentations',
          '@domain': './src/domain',
          '@data': './src/data',
        },
      },
    ],
  ],
};
