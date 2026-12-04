import type { Config } from 'jest';
import nextJest from 'next/jest.js';

// load next.config.ts and .env files in the test environment
const createJestConfig = nextJest({ dir: './' });

const config: Config = {
  coverageProvider: 'v8',
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  testEnvironment: 'jsdom',
};

export default createJestConfig(config);
