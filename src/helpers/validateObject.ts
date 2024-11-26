import { isString } from './isString';

export const validateObject = <T extends Record<string, unknown>>(obj: T): T =>
  Object.fromEntries(
    Object.entries(obj)
      .filter(([_, value]) => {
        if (isString(value)) {
          return value.trim() !== '';
        }
        return value !== undefined;
      })
      .map(([key, value]) => {
        if (isString(value)) {
          return [key, value.trim()];
        }
        return [key, value];
      }),
  ) as T;
