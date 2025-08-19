export const capitalizeFirstLetter = (string: string): string => {
  return string.charAt(0).toUpperCase() + string.slice(1);
};

export const toCamelCase = (string: string): string => {
  return string.replace(/[-_](.)/g, (_, group1) => group1.toUpperCase());
};