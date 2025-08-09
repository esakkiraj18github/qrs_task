export const storage = {
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key)
      if (raw == null) return fallback
      try {
        return JSON.parse(raw)
      } catch (_) {
        return raw
      }
    } catch (_) {
      return fallback
    }
  },
  set(key, value) {
    try {
      const serialized = typeof value === 'string' ? value : JSON.stringify(value)
      localStorage.setItem(key, serialized)
    } catch (_) {
      // ignore
    }
  },
  remove(key) {
    try {
      localStorage.removeItem(key)
    } catch (_) {
      // ignore
    }
  },
} 