const moduleNameMapper = {
  '^@shared/(.*)$': '<rootDir>/src/types/$1'
};

module.exports = {
  projects: [
    {
      displayName: 'renderer',
      preset: 'jest-preset-angular',
      setupFilesAfterEnv: ['<rootDir>/setup-jest.ts'],
      testEnvironment: 'jsdom',
      moduleNameMapper,
      testMatch: ['<rootDir>/src/renderer/**/*.spec.ts']
    },
    {
      displayName: 'main',
      testEnvironment: 'node',
      transform: {
        '^.+\\.ts$': ['ts-jest', { tsconfig: '<rootDir>/src/main/tsconfig.test.json' }]
      },
      moduleNameMapper,
      testMatch: ['<rootDir>/src/main/**/*.spec.ts']
    },
    {
      displayName: 'preload',
      testEnvironment: 'node',
      transform: {
        '^.+\\.ts$': ['ts-jest', { tsconfig: '<rootDir>/tsconfig.spec.json' }]
      },
      moduleNameMapper,
      testMatch: ['<rootDir>/src/preload/**/*.spec.ts']
    }
  ]
};
