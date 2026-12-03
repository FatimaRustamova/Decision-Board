import { useRef, useState } from "react";
import type { Dispatch, SetStateAction } from "react";

function useLocalStorage<T>(
  key: string,
  initialValue: T,
): [T, Dispatch<SetStateAction<T>>] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = localStorage.getItem(key);
      return item !== null ? (JSON.parse(item) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const valueRef = useRef(storedValue);

  const setValue: Dispatch<SetStateAction<T>> = (value) => {
    const newValue =
      typeof value === "function"
        ? (value as (prevValue: T) => T)(valueRef.current)
        : value;
    valueRef.current = newValue;
    setStoredValue(newValue);
    try {
      localStorage.setItem(key, JSON.stringify(newValue));
    } catch (error) {
      console.error("Failed to save data to localStorage:", error);
    }
  };

  return [storedValue, setValue];
}

export default useLocalStorage;
