module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./'],
        alias: {
          '@data': './src/data',
          '@di': './src/di',
          '@domain': './src/domain',
          '@screens': './src/presentations',
          '@shared': './src/shared',
        },
      },
    ],
  ],
};
