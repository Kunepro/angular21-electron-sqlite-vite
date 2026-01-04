module.exports = {
  projects: [
    {
      displayName: 'renderer',
      preset: 'jest-preset-angular',
      testMatch: ['<rootDir>/src/renderer/**/*.spec.ts']
    },
    {
      displayName: 'main',
      testEnvironment: 'node',
      testMatch: ['<rootDir>/src/main/**/*.spec.ts']
    },
    {
      displayName: 'preload',
      testEnvironment: 'node',
      testMatch: ['<rootDir>/src/preload/**/*.spec.ts']
    }
  ]
};
