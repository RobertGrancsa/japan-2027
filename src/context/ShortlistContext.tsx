import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { ShortlistItem } from '../types';

const STORAGE_KEY = 'japan2027_shortlist_v1';

interface ShortlistContextValue {
  items: ShortlistItem[];
  isSaved: (id: string) => boolean;
  toggleItem: (item: ShortlistItem) => void;
  removeItem: (id: string) => void;
  clearAll: () => void;
  formatForChat: () => string;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
}

const ShortlistContext = createContext<ShortlistContextValue | null>(null);

export const ShortlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<ShortlistItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const isSaved = useCallback(
    (id: string) => items.some((item) => item.id === id),
    [items]
  );

  const toggleItem = useCallback((item: ShortlistItem) => {
    setItems((prev) => {
      const exists = prev.some((x) => x.id === item.id);
      if (exists) return prev.filter((x) => x.id !== item.id);
      return [...prev, item];
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((x) => x.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    setItems([]);
  }, []);

  const formatForChat = useCallback(() => {
    if (items.length === 0) return '';
    const order = [
      'fukuoka',
      'hiroshima',
      'osaka',
      'kyoto',
      'fuji',
      'tokyo',
      'everywhere',
    ];
    const grouped = new Map<string, { label: string; list: ShortlistItem[] }>();
    for (const item of items) {
      const entry = grouped.get(item.locationId) ?? {
        label: item.locationName,
        list: [],
      };
      entry.list.push(item);
      grouped.set(item.locationId, entry);
    }

    const lines: string[] = [
      `🇯🇵 MY JAPAN 2027 MUST-DO PICKS (${items.length} selected)`,
      'May 6–23, 2027 • Group of 8',
      '',
    ];

    const sortedKeys = [...grouped.keys()].sort((a, b) => {
      const ia = order.indexOf(a);
      const ib = order.indexOf(b);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });

    for (const key of sortedKeys) {
      const group = grouped.get(key)!;
      lines.push(`📍 ${group.label.toUpperCase()}`);
      for (const pick of group.list) {
        const tag = pick.isCore ? '[Core]' : '[Bonus]';
        lines.push(`  • ${pick.title} ${tag}`);
      }
      lines.push('');
    }

    return lines.join('\n').trim();
  }, [items]);

  return (
    <ShortlistContext.Provider
      value={{
        items,
        isSaved,
        toggleItem,
        removeItem,
        clearAll,
        formatForChat,
        drawerOpen,
        setDrawerOpen,
      }}
    >
      {children}
    </ShortlistContext.Provider>
  );
};

export const useShortlist = (): ShortlistContextValue => {
  const ctx = useContext(ShortlistContext);
  if (!ctx) throw new Error('useShortlist must be used within ShortlistProvider');
  return ctx;
};
