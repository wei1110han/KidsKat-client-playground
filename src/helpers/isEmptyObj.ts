export const isEmptyObj = <T extends object>(obj: T) =>
  !!Object.keys(obj).length;
