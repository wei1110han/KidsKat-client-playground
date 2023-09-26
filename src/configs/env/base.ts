export const baseEnv = () => ({
  IS_PRODUCTION: true,
  IS_DEVELOPMENT: false,
  IS_TESTING: false,
  BASE_URL: '',
});

export type Environment = ReturnType<typeof baseEnv>;
