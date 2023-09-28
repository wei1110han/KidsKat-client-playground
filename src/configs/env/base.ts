export const baseEnv = () => ({
  IS_PRODUCTION: true,
  IS_DEVELOPMENT: false,
  IS_TESTING: false,
  BASE_URL: 'http://localhost:9090',
});

export type Environment = ReturnType<typeof baseEnv>;
