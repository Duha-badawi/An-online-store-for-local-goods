import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { products } from '@/data/catalog';

export type CartItem = {
  productId: number;
  quantity: number;
};

type CartValue = {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  isHydrated: boolean;
  persistenceError: string | null;
  addItem: (productId: number) => void;
  increment: (productId: number) => void;
  decrement: (productId: number) => void;
  removeItem: (productId: number) => void;
};

const STORAGE_KEY = '@local-thread/cart';
const MAX_QUANTITY = 99;
const validProductIds = new Set(products.map((product) => product.id));
const CartContext = createContext<CartValue | null>(null);

function isValidCart(value: unknown): value is CartItem[] {
  return Array.isArray(value) && value.every((item) => (
    typeof item === 'object'
    && item !== null
    && Number.isInteger((item as CartItem).productId)
    && validProductIds.has((item as CartItem).productId)
    && Number.isInteger((item as CartItem).quantity)
    && (item as CartItem).quantity >= 1
    && (item as CartItem).quantity <= MAX_QUANTITY
  ));
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [persistenceError, setPersistenceError] = useState<string | null>(null);
  const writeSequence = useRef(Promise.resolve());

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((value) => {
        if (value) {
          const parsed: unknown = JSON.parse(value);
          if (!isValidCart(parsed)) throw new Error('Saved cart is in an unexpected format');
          setItems(parsed);
        }
        setPersistenceError(null);
      })
      .catch((error: unknown) => {
        setPersistenceError('Your cart could not be loaded on this device.');
        console.warn('Could not load cart', error);
      })
      .finally(() => setIsHydrated(true));
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    writeSequence.current = writeSequence.current
      .catch(() => undefined)
      .then(() => AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(items)))
      .then(() => setPersistenceError(null))
      .catch((error: unknown) => {
        setPersistenceError('Your latest cart change could not be saved on this device.');
        console.warn('Could not save cart', error);
      });
  }, [isHydrated, items]);

  const changeQuantity = useCallback((productId: number, delta: number) => {
    if (!validProductIds.has(productId)) return;
    Haptics.selectionAsync().catch(() => undefined);
    setItems((current) => {
      const existing = current.find((item) => item.productId === productId);
      if (!existing && delta > 0) return [...current, { productId, quantity: 1 }];
      if (!existing) return current;
      const quantity = existing.quantity + delta;
      if (quantity <= 0) return current.filter((item) => item.productId !== productId);
      return current.map((item) => item.productId === productId
        ? { ...item, quantity: Math.min(quantity, MAX_QUANTITY) }
        : item);
    });
  }, []);

  const removeItem = useCallback((productId: number) => {
    Haptics.selectionAsync().catch(() => undefined);
    setItems((current) => current.filter((item) => item.productId !== productId));
  }, []);

  const value = useMemo<CartValue>(() => ({
    items,
    itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal: items.reduce((sum, item) => {
      const product = products.find((entry) => entry.id === item.productId);
      return sum + (product?.price ?? 0) * item.quantity;
    }, 0),
    isHydrated,
    persistenceError,
    addItem: (productId) => changeQuantity(productId, 1),
    increment: (productId) => changeQuantity(productId, 1),
    decrement: (productId) => changeQuantity(productId, -1),
    removeItem,
  }), [changeQuantity, isHydrated, items, persistenceError, removeItem]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error('useCart must be used within CartProvider');
  return value;
}