export const uniqueArray = <T>(array: T[]): T[] => {
  return Array.from(new Set(array));
};

export const flattenArray = <T>(array: T[][]): T[] => {
  return array.reduce((acc, val) => acc.concat(val), []);
};