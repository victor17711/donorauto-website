import React, { useEffect, useState } from 'react';

export function useSessionStorage<T>(key: string, initialValue: T): [T, React.Dispatch<React.SetStateAction<T>>] {
    const [storedValue, setStoredValue] = useState<T>(() => {
        if (typeof window === 'undefined') return initialValue;
        try {
            const item = window.sessionStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.error(`Error reading sessionStorage key "${key}":`, error);
            return initialValue;
        }
    });

    const setValue = (value: T | ((val: T) => T)) => {
        try {
            const valueToStore = value instanceof Function ? value(storedValue) : value;
            setStoredValue(valueToStore);
            if (typeof window !== 'undefined') {
                window.sessionStorage.setItem(key, JSON.stringify(valueToStore));
            }
        } catch (error) {
            console.error(`Error setting sessionStorage key "${key}":`, error);
        }
    };

    return [storedValue, setValue] as const;
}

export function useSessionStorageValue<T>(key: string, defaultValue: T): T {
    const [value, setValue] = useState<T>(() => {
        // Wrapping in try/catch to catch the wrong json string at parsing
        try {
            if (typeof window !== 'undefined') {
                const storedValue = window.sessionStorage.getItem(key);
                return storedValue ? JSON.parse(storedValue) : defaultValue;
            }

            return defaultValue;
        } catch {
            return defaultValue;
        }
    });

    useEffect(() => {
        // Wrapping in try/catch to catch the wrong json string at parsing
        try {
            if (typeof window === 'undefined') {
                return;
            }

            const storedValue = window.sessionStorage.getItem(key);
            setValue(storedValue ? JSON.parse(storedValue) : defaultValue);
        } catch {
            setValue(defaultValue);
        }
    }, [key, defaultValue]);

    return value;
}

