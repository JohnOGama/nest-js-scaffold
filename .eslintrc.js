
module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 2020,
    sourceType: 'module',
    project: './tsconfig.json',
    tsconfigRootDir: __dirname,
  },
  env: {
    node: true,
    jest: true,
    es2021: true,
  },
  plugins: ['@typescript-eslint', 'prettier', 'unused-imports'],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:prettier/recommended',
  ],
  rules: {
    // TypeScript relaxed rules
    '@typescript-eslint/no-explicit-any': 'off', // allow any
    '@typescript-eslint/no-floating-promises': 'warn',
    '@typescript-eslint/explicit-module-boundary-types': 'off',
    '@typescript-eslint/no-unsafe-assignment': 'off',
    '@typescript-eslint/no-unsafe-argument': 'off',
    '@typescript-eslint/no-unsafe-call': 'off',

    // Unused imports & variables
    'no-unused-vars': 'off', // disable JS default
    '@typescript-eslint/no-unused-vars': [
      'error',
      { vars: 'all', args: 'after-used', ignoreRestSiblings: true },
    ],
    'unused-imports/no-unused-imports': 'error',

    // JS rules
    'no-empty': 'warn',

    // Prettier formatting
    'prettier/prettier': [
      'error',
      {
        singleQuote: false,
        semi: true,
        trailingComma: 'all',
      },
    ],

    // Quotes
    quotes: 'off',
    '@typescript-eslint/quotes': 'off',
  },
  ignorePatterns: ['dist/', 'node_modules/', 'scripts/**/*.js'],
};
