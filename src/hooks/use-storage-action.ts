import { useCallback, useEffect, useState } from 'react';

type StorageType = 'localStorage' | 'sessionStorage';

interface StorageActionResult {
  data: Record<string, string | null>;
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
  removeItem: (key: string) => void;
}

/**
 * Custom hook that provides actions and data for a specified storage type.
 *
 * @param storageType - The type of storage to interact with. Either 'localStorage' or 'sessionStorage'.
 * @returns An object containing:
 *   - `data`: An object with all key-value pairs in the specified storage?.
 *   - `getItem(key)`: A function to get the value of a specific key.
 *   - `setItem(key, value)`: A function to set the value for a specific key.
 *   - `removeItem(key)`: A function to remove a specific key-value pair.
 *
 * @example
 *
 *   - const { data, getItem, setItem, removeItem } = useStorageAction('localStorage');
 *   - console.log(data); // Logs all key-value pairs in localStorage
 *   - setItem('myKey', 'myValue'); // Sets 'myValue' for 'myKey'
 *   - console.log(getItem('myKey')); // Logs the value of 'myKey'
 *   - removeItem('myKey'); // Removes 'myKey' from storage
 *
 */
function useStorageAction(storageType: StorageType): StorageActionResult {
  const [data, setData] = useState<Record<string, string | null>>({});

  const storage = typeof window !== 'undefined' ? (window[storageType] as Storage) : null;

  const updateData = useCallback(() => {
    if (!storage) return;

    const allData: Record<string, string | null> = {};
    for (let i = 0; i < storage?.length; i++) {
      const key = storage?.key(i);
      if (key) {
        allData[key] = storage?.getItem(key);
      }
    }
    setData(allData);
  }, [storage]);

  useEffect(() => {
    updateData();
  }, [storageType, updateData]);

  const getItem = useCallback((key: string) => storage?.getItem(key) ?? null, [storage]);

  const setItem = useCallback(
    (key: string, value: string) => {
      if (storage && value) {
        storage?.setItem(key, value);
        updateData();
      }
    },
    [storage, updateData]
  );

  const removeItem = useCallback(
    (key: string) => {
      if (storage) {
        storage?.removeItem(key);
        updateData();
      }
    },
    [storage, updateData]
  );

  return {
    data,
    getItem,
    setItem,
    removeItem,
  };
}

export default useStorageAction;
