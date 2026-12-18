import React, { createContext, useContext, useEffect, useState } from 'react';
import { DEFAULT_STORE_CONFIG } from '../config/storeConfig';
import {
  SEED_CATEGORIES,
  SEED_SUBCATEGORIES,
  SEED_PRODUCTS,
  SEED_DESIGNERS,
} from '../data/seedData';

const StoreContext = createContext();

const STORAGE_KEYS = {
  config: 'kusum_store_config_v1',
  categories: 'kusum_categories_v1',
  subcategories: 'kusum_subcategories_v1',
  products: 'kusum_products_v1',
  designers: 'kusum_designers_v1',
  orders: 'kusum_orders_v1',
  cart: 'kusum_cart_v1',
};

function loadState(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [config, setConfig] = useState(() =>
    loadState(STORAGE_KEYS.config, DEFAULT_STORE_CONFIG)
  );
  const [categories, setCategories] = useState(() =>
    loadState(STORAGE_KEYS.categories, SEED_CATEGORIES)
  );
  const [subcategories, setSubcategories] = useState(() =>
    loadState(STORAGE_KEYS.subcategories, SEED_SUBCATEGORIES)
  );
  const [products, setProducts] = useState(() =>
    loadState(STORAGE_KEYS.products, SEED_PRODUCTS)
  );
  const [designers, setDesigners] = useState(() =>
    loadState(STORAGE_KEYS.designers, SEED_DESIGNERS)
  );
  const [orders, setOrders] = useState(() => loadState(STORAGE_KEYS.orders, []));
  const [cart, setCart] = useState(() => loadState(STORAGE_KEYS.cart, []));

  // Persist everything automatically
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.config, JSON.stringify(config));
  }, [config]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.categories, JSON.stringify(categories));
  }, [categories]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.subcategories, JSON.stringify(subcategories));
  }, [subcategories]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
  }, [products]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.designers, JSON.stringify(designers));
  }, [designers]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  // Cart helpers
  const addToCart = (item) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (c) =>
          c.productId === item.productId &&
          c.color === item.color &&
          c.size === item.size
      );
      if (idx > -1) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + (item.qty || 1) };
        return copy;
      }
      return [...prev, { ...item, qty: item.qty || 1 }];
    });
  };

  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const updateCartQty = (index, delta) => {
    setCart((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  // Order helpers
  const addOrder = (order) => {
    const newOrder = {
      ...order,
      id: `KSM-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      status: 'New',
      assignedDesignerId: null,
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const updateOrder = (orderId, patch) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, ...patch } : o))
    );
  };

  const deleteOrder = (orderId) => {
    setOrders((prev) => prev.filter((o) => o.id !== orderId));
  };

  // Export / Import entire store data as JSON backup
  const exportBackup = () => {
    const payload = {
      config,
      categories,
      subcategories,
      products,
      designers,
      orders,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kusum-store-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importBackup = (data) => {
    if (data.config) setConfig(data.config);
    if (data.categories) setCategories(data.categories);
    if (data.subcategories) setSubcategories(data.subcategories);
    if (data.products) setProducts(data.products);
    if (data.designers) setDesigners(data.designers);
    if (data.orders) setOrders(data.orders);
  };

  const resetToDefaults = () => {
    setConfig(DEFAULT_STORE_CONFIG);
    setCategories(SEED_CATEGORIES);
    setSubcategories(SEED_SUBCATEGORIES);
    setProducts(SEED_PRODUCTS);
    setDesigners(SEED_DESIGNERS);
    setOrders([]);
  };

  return (
    <StoreContext.Provider
      value={{
        config,
        setConfig,
        categories,
        setCategories,
        subcategories,
        setSubcategories,
        products,
        setProducts,
        designers,
        setDesigners,
        orders,
        addOrder,
        updateOrder,
        deleteOrder,
        cart,
        addToCart,
        removeFromCart,
        updateCartQty,
        clearCart,
        exportBackup,
        importBackup,
        resetToDefaults,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}
