export const validateObject = <T extends Record<string, unknown>>(
  obj: T,
): T => {
  const result = {} as T;

  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const value = obj[key];

      if (typeof value === 'string') {
        const trimmedValue = value.trim();
        if (trimmedValue !== '') {
          result[key as keyof T] = trimmedValue as T[keyof T];
        }
      } else if (value !== undefined) {
        result[key] = value;
      }
    }
  }

  return result;
};
