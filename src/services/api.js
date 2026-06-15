import axios from "axios";

import newsData from "../data/news.json";
import { API_MODES, PAGE_SIZE } from "../utils/constants";

const API_MODE = API_MODES.LOCAL;
const NEWS_API_KEY = "VOTRE_CLE_NEWSAPI";
const GNEWS_API_KEY = "VOTRE_CLE_GNEWS";

const http = axios.create({
  timeout: 12000,
});

function normalizeArticle(article, index = 0) {
  return {
    id: article.id || article.url || String(index + 1),
    title: article.title || "Titre indisponible",
    description: article.description || "",
    content: article.content || article.description || "",
    author: article.author || "Redaction GuineeNew",
    source: article.source?.name || article.source || "GuineeNew",
    image: article.urlToImage || article.image || "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80",
    url: article.url || "",
    category: article.category || "Monde",
    publishedAt: article.publishedAt || new Date().toISOString(),
  };
}

function filterLocalNews({ query = "", category = "Toutes" }) {
  const normalizedQuery = query.trim().toLowerCase();

  return newsData.filter((article) => {
    const matchesCategory = category === "Toutes" || article.category === category;
    const searchable = [
      article.title,
      article.description,
      article.author,
      article.category,
      article.source,
    ]
      .join(" ")
      .toLowerCase();

    return matchesCategory && (!normalizedQuery || searchable.includes(normalizedQuery));
  });
}

async function fetchLocalNews(params) {
  await new Promise((resolve) => setTimeout(resolve, 350));

  const { page = 1 } = params;
  const filtered = filterLocalNews(params);
  const start = (page - 1) * PAGE_SIZE;
  const articles = filtered.slice(start, start + PAGE_SIZE).map(normalizeArticle);

  return {
    articles,
    total: filtered.length,
    hasMore: start + PAGE_SIZE < filtered.length,
  };
}

async function fetchNewsApiNews({ query = "Guinee", category = "Toutes", page = 1 }) {
  const response = await http.get("https://newsapi.org/v2/everything", {
    params: {
      apiKey: NEWS_API_KEY,
      q: category === "Toutes" ? query || "Guinee" : `${query} ${category}`.trim(),
      language: "fr",
      page,
      pageSize: PAGE_SIZE,
      sortBy: "publishedAt",
    },
  });

  return {
    articles: response.data.articles.map(normalizeArticle),
    total: response.data.totalResults,
    hasMore: page * PAGE_SIZE < response.data.totalResults,
  };
}

async function fetchGNews({ query = "Guinee", category = "Toutes", page = 1 }) {
  const response = await http.get("https://gnews.io/api/v4/search", {
    params: {
      token: GNEWS_API_KEY,
      q: category === "Toutes" ? query || "Guinee" : `${query} ${category}`.trim(),
      lang: "fr",
      page,
      max: PAGE_SIZE,
    },
  });

  return {
    articles: response.data.articles.map(normalizeArticle),
    total: response.data.totalArticles,
    hasMore: page * PAGE_SIZE < response.data.totalArticles,
  };
}

export async function getNews(params = {}) {
  if (API_MODE === API_MODES.NEWS_API) {
    return fetchNewsApiNews(params);
  }

  if (API_MODE === API_MODES.GNEWS) {
    return fetchGNews(params);
  }

  return fetchLocalNews(params);
}
