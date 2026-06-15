import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { fetchNews as fetchNewsFromService } from "../services/newsService";

export const useNewsStore = create(
  persist(
    (set, get) => ({
      news: [],
      cachedNews: [],
      favorites: [],
      loading: false,
      error: null,
      selectedCategory: "Toutes",
      searchQuery: "",
      page: 1,
      hasMore: true,
      themeMode: "light",

      fetchNews: async ({ reset = false } = {}) => {
        const state = get();
        const nextPage = reset ? 1 : state.page;

        if (!reset && (state.loading || !state.hasMore)) {
          return;
        }

        set({ loading: true, error: null });

        try {
          const result = await fetchNewsFromService({
            page: nextPage,
            query: state.searchQuery,
            category: state.selectedCategory,
          });

          const nextNews = reset ? result.articles : [...state.news, ...result.articles];

          set({
            news: nextNews,
            cachedNews: nextNews,
            loading: false,
            error: null,
            page: nextPage + 1,
            hasMore: result.hasMore,
          });
        } catch (error) {
          set({
            loading: false,
            error: error.message || "Impossible de charger les actualites.",
          });
        }
      },

      refreshNews: async () => {
        set({ page: 1, hasMore: true });
        await get().fetchNews({ reset: true });
      },

      setSearchQuery: (searchQuery) => {
        set({ searchQuery, page: 1, hasMore: true });
      },

      setSelectedCategory: (selectedCategory) => {
        set({ selectedCategory, page: 1, hasMore: true });
      },

      addFavorite: (article) => {
        const exists = get().favorites.some((item) => item.id === article.id);

        if (!exists) {
          set({ favorites: [article, ...get().favorites] });
        }
      },

      removeFavorite: (articleId) => {
        set({ favorites: get().favorites.filter((article) => article.id !== articleId) });
      },

      toggleFavorite: (article) => {
        if (get().isFavorite(article.id)) {
          get().removeFavorite(article.id);
        } else {
          get().addFavorite(article);
        }
      },

      isFavorite: (articleId) => get().favorites.some((article) => article.id === articleId),

      toggleTheme: () => {
        set({ themeMode: get().themeMode === "dark" ? "light" : "dark" });
      },
    }),
    {
      name: "guineenew-store",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        favorites: state.favorites,
        cachedNews: state.cachedNews,
        themeMode: state.themeMode,
      }),
      merge: (persistedState, currentState) => ({
        ...currentState,
        ...persistedState,
        news: persistedState?.cachedNews || currentState.news,
      }),
    },
  ),
);
