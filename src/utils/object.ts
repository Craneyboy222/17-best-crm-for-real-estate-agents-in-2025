export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

export function mergeObjects<T, U>(obj1: T, obj2: U): T & U {
  return Object.assign({}, obj1, obj2);
}