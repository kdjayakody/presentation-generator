const STORAGE_KEY = 'genprez.geminiApiKey';

const readEnvApiKey = (): string => {
  const fromGemini = typeof process.env.GEMINI_API_KEY === 'string' ? process.env.GEMINI_API_KEY : '';
  const fromApiKey = typeof process.env.API_KEY === 'string' ? process.env.API_KEY : '';
  return (fromGemini || fromApiKey).trim();
};

export const getEnvApiKey = (): string => readEnvApiKey();

export const getStoredApiKey = (): string => {
  try {
    return (localStorage.getItem(STORAGE_KEY) || '').trim();
  } catch {
    return '';
  }
};

export const saveApiKey = (apiKey: string): void => {
  const trimmed = apiKey.trim();
  try {
    if (trimmed) {
      localStorage.setItem(STORAGE_KEY, trimmed);
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // Ignore storage failures (private mode, blocked storage).
  }
};

export const clearApiKey = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage failures (private mode, blocked storage).
  }
};

/** Browser-saved key wins so a Pages visitor can override a build-time env key. */
export const getApiKey = (): string => getStoredApiKey() || getEnvApiKey();

export const hasApiKey = (): boolean => Boolean(getApiKey());
