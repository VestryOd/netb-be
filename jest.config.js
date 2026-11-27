module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  roots: ["<rootDir>/app"],
  moduleNameMapper: { "^@/(.*)$": "<rootDir>/app/$1" },
  setupFiles: ["<rootDir>/jest.setup.js"],
  setupFilesAfterEnv: ["<rootDir>/jest.mongo.setup.js"],
  globals: { "ts-jest": { diagnostics: false } },
};
