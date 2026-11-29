import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { lightColors, darkColors } from '../theme/colors';

const ThemeContext = createContext();
let cachedTheme = 'light';
let themeChanged = false;

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(cachedTheme === 'dark');

  useEffect(() => {
    async function loadTheme() {
      try {
        const saved = await AsyncStorage.getItem('theme');
        if (saved && !themeChanged) {
          cachedTheme = saved;
          setIsDark(saved === 'dark');
        }
      } catch {}
    }
    loadTheme();
  }, []);

  function toggleTheme() {
    const next = !isDark;
    cachedTheme = next ? 'dark' : 'light';
    themeChanged = true;
    setIsDark(next);
    AsyncStorage.setItem('theme', cachedTheme).catch(() => {});
  }

  const colors = isDark ? darkColors : lightColors;

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
