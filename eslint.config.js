
const globals = require('globals');

module.exports = [
    {
        files: ['src/**/*.js', 'tests/**/*.js'],
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'commonjs',
            globals: {
                ...globals.browser,
                ...globals.node
            }
        },
        rules: {
            'no-unused-vars': ['error', {
                varsIgnorePattern: '^(appendNumber|appendOperator|appendDecimal|calculate|clearDisplay|deleteLast)$'
            }],
            'no-undef': 'error',
            'semi': ['error', 'always']
        }
    }
];
