/**
 * State that a parent may own. Pass `value` to control it; leave it undefined and the
 * component keeps its own, starting at `defaultValue`. `onChange` fires either way.
 */
export declare function useControllableState<T>(value: T | undefined, defaultValue: T, onChange?: (next: T) => void): [T, (next: T) => void];
