module.exports = {
    collectCoverageFrom: [
        '<rootDir>/src/**/*.{js,jsx,ts,tsx}',
        '!<rootDir>/src/db/schemas.ts',
        '!<rootDir>/src/graphql/models.ts',
        '!<rootDir>/src/stories/**',
        '!<rootDir>/src/styles/**',
        '!<rootDir>/src/app/**',
        '!<rootDir>/src/types/**',
        '!<rootDir>/src/graphql/queries/**',
        '!<rootDir>/src/services/contracts/generated.ts',
        '!**/*.d.ts',
        '!**/node_modules/**',
    ],
    coverageReporters: ['lcov', 'text-summary'],
    coverageDirectory: '<rootDir>/coverage',
    moduleNameMapper: {
        // wagmi's baseAccount connector imports the Base Account SDK lazily; the
        // real SDK fetches on creation and is not resolvable from the project root.
        '^@base-org/account$': '<rootDir>/__tests__/stubs/baseAccountSdk.ts',

        // Handle CSS imports (with CSS modules)
        // https://jestjs.io/docs/webpack#mocking-css-modules
        '^.+\\.module\\.(css|sass|scss)$': 'identity-obj-proxy',

        // Handle CSS imports (without CSS modules)
        '^.+\\.(css|sass|scss)$': '<rootDir>/__mocks__/styleMock.js',

        // Handle image imports
        // https://jestjs.io/docs/webpack#handling-static-assets
        '^.+\\.(png|jpg|jpeg|gif|webp|avif|ico|bmp|svg)$/i': `<rootDir>/__mocks__/fileMock.js`,
    },
    testMatch: [
        '**/__tests__/**/?(*.)+(spec|test).[jt]s?(x)',
        '**/?(*.)+(spec|test).[jt]s?(x)',
    ],
    testPathIgnorePatterns: [
        '<rootDir>/node_modules/',
        '<rootDir>/.next/',
        '<rootDir>/.github/',
        '<rootDir>/.storybook/',
        '<rootDir>/.vscode/',
        '<rootDir>/public/',
    ],
    testEnvironment: './jsdom.ts',
    // Common setup you would usually add before each test.
    setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
    transform: {
        // Use babel-jest to transpile tests with the next/babel preset
        // https://jestjs.io/docs/configuration#transform-objectstring-pathtotransformer--pathtotransformer-object
        // Outside Next's loader the preset falls back to the classic JSX
        // runtime, so ask for the automatic one explicitly.
        '^.+\\.(js|jsx|mjs|ts|tsx)$': [
            'babel-jest',
            {
                presets: [
                    [
                        'next/babel',
                        { 'preset-react': { runtime: 'automatic' } },
                    ],
                ],
            },
        ],
    },
    transformIgnorePatterns: ['^.+\\.module\\.(css|sass|scss)$'],
};
