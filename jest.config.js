const nextJest = require("next/jest");

const createJestConfig = nextJest({ dir: "./" });

const customConfig = {
  testEnvironment: "node",
  moduleNameMapper: {
    "^infra/(.*)$": "<rootDir>/infra/$1",
    "^models/(.*)$": "<rootDir>/models/$1",
  },
  testPathPattern: "tests/",
};

module.exports = createJestConfig(customConfig);
