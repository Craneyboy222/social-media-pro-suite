/* Object utilities */

// Deep clone function to ensure immutability
export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

// Merge two objects with deep merge capability
export function mergeDeep(target: any, source: any): any {
  const output = { ...target };
  if (typeof target === 'object' && typeof source === 'object') {
    for (const key in source) {
      if (source[key] instanceof Object) {
        output[key] = mergeDeep(target[key], source[key]);
      } else {
        output[key] = source[key];
      }
    }
  }
  return output;
}

// Error handling wrapper for async functions
export async function asyncHandler(fn: Function) {
  try {
    return await fn();
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
}