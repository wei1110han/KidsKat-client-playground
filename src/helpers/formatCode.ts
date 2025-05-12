export const formatCode = (number: number): string => {
  if (number < 1000000) {
    return `#${number.toString().padStart(6, '0')}`;
  }
  return `#${number.toString()}`;
};
