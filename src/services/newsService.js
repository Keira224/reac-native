import { getNews } from "./api";

export async function fetchNews(params) {
  return getNews(params);
}
