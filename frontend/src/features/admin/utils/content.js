export function toPathKeys(path) {
  if (Array.isArray(path)) return path;
  if (typeof path === 'number') return [path];
  if (!path) return [];
  return String(path).split('.');
}

export function getByPath(source, path) {
  const keys = toPathKeys(path);
  let current = source;
  for (const key of keys) {
    if (current == null) return undefined;
    current = current[key];
  }
  return current;
}

/**
 * Immutable deep setter. Clones only the objects/arrays along the path so
 * untouched content keeps referential identity (less re-rendering, safe undo).
 */
export function setByPath(source, path, value) {
  const keys = toPathKeys(path);
  if (keys.length === 0) return value;

  const setRecursive = (node, index) => {
    const key = keys[index];
    const nextNode = index === keys.length - 1
      ? value
      : setRecursive(node == null ? undefined : node[key], index + 1);
    if (Array.isArray(node)) {
      const copy = node.slice();
      copy[key] = nextNode;
      return copy;
    }
    return { ...(node && typeof node === 'object' ? node : {}), [key]: nextNode };
  };

  return setRecursive(source, 0);
}

export function cloneJson(value) {
  if (value === undefined) return undefined;
  return JSON.parse(JSON.stringify(value));
}

/**
 * Counts differing leaf values between two JSON-like values.
 * Used for the dirty / unsaved changes badge.
 */
export function countDiff(a, b) {
  if (a === b) return 0;
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return 1;
    let count = 0;
    for (let i = 0; i < a.length; i++) {
      count += countDiff(a[i], b[i]);
    }
    return count;
  }
  if (a && b && typeof a === 'object' && typeof b === 'object'
      && !Array.isArray(a) && !Array.isArray(b)) {
    const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
    let count = 0;
    for (const key of keys) {
      count += countDiff(a[key], b[key]);
    }
    return count;
  }
  return 1;
}
