module.exports = {
  root: true,
  extends: [
    '@react-native',
    'plugin:@typescript-eslint/recommended',
    'prettier',
  ],
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint', 'jest', 'unused-imports'],
  env: {
    'jest/globals': true,
  },
  rules: {
    // React in scope
    'react/react-in-jsx-scope': 'off',
    'react/jsx-uses-react': 'off',
    // Turn on hook dependecies
    'react-hooks/exhaustive-deps': 'warn',
    'react-hooks/rules-of-hooks': 'error',

    // Remove unused imports
    'unused-imports/no-unused-imports': 'error',
    '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],

    // clear console.log
    'no-console': ['warn', { allow: ['warn', 'error'] }],

    'no-shadow': 'off',
    '@typescript-eslint/no-shadow': 'error',
    '@typescript-eslint/func-call-spacing': 'off',
    '@typescript-eslint/no-require-imports': 'off',
    '@typescript-eslint/no-namespace': 'off',
  },
};
