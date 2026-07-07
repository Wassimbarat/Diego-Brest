export const BASE = import.meta.env.BASE_URL

export const withBase = (path) => BASE + String(path).replace(/^\//, '')
