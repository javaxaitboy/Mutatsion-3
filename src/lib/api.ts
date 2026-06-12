import { Country } from '../types';
import { backupCountries } from '../utils/backupCountries';

const REST_COUNTRIES_BASE = 'https://restcountries.com/v3.1';

// In-memory cache to prevent multiple round-trips for "fetch all"
let cachedAllCountries: Country[] | null = null;

/**
 * Helper to fetch with a timeout
 */
async function fetchWithTimeout(url: string, options: RequestInit = {}, timeoutMs = 4000): Promise<Response> {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    clearTimeout(id);
    return response;
  } catch (err) {
    clearTimeout(id);
    throw err;
  }
}

/**
 * Fetches all countries with standard fields from the specified REST Countries URL.
 * Falls back to local backup dataset in case of API server downtime or CORS blocks.
 */
export async function fetchAllCountries(): Promise<Country[]> {
  if (cachedAllCountries && cachedAllCountries.length > 0) {
    return cachedAllCountries;
  }

  const endpoint = `${REST_COUNTRIES_BASE}/all`;
  console.log("WorldExplorer: Attempting to fetch primary API", endpoint);
  
  try {
    // Attempt standard fetch with a 4-second timeout to avoid long loading screens
    const response = await fetchWithTimeout(endpoint, {}, 4000);
    if (!response.ok) {
      throw new Error(`API returned status ${response.status}`);
    }
    const data: Country[] = await response.json();
    if (data && data.length > 0) {
      cachedAllCountries = data;
      console.log("WorldExplorer: Successfully fetched countries from primary API!");
      return data;
    }
    throw new Error("API returned empty dataset");
  } catch (err: any) {
    console.warn("WorldExplorer: Primary API failed due to network, CORS or timeout. Error details:", err.message || err);
    console.log("WorldExplorer: Falling back to lightning-fast local cache database to ensure 100% uptime!");
    
    // Fallback to high-quality backupCountries
    cachedAllCountries = backupCountries;
    return backupCountries;
  }
}

/**
 * Fetches detailed statistics of a single country based on its 3-character ISO code (cca3).
 */
export async function fetchCountryByCode(cca3: string): Promise<Country> {
  // Try local cached list first for instant navigation
  if (cachedAllCountries && cachedAllCountries.length > 0) {
    const matched = cachedAllCountries.find(
      (c) => c.cca3.toLowerCase() === cca3.toLowerCase()
    );
    if (matched) return matched;
  }

  const endpoint = `${REST_COUNTRIES_BASE}/alpha/${cca3}`;
  try {
    const response = await fetchWithTimeout(endpoint, {}, 4000);
    if (!response.ok) {
      throw new Error(`API returned status ${response.status}`);
    }
    const data: Country[] = await response.json();
    if (data && data.length > 0) {
      const matched = Array.isArray(data) ? data[0] : (data as any);
      if (matched) return matched;
    }
    throw new Error("Country not found in network response");
  } catch (err: any) {
    console.warn(`WorldExplorer: Single fetch for ${cca3} failed, searching backing dataset:`, err.message || err);
    
    // Look up in backupCountries directly
    const fallbackMatch = backupCountries.find(
      (c) => c.cca3.toLowerCase() === cca3.toLowerCase()
    );
    if (fallbackMatch) {
      return fallbackMatch;
    }
    throw new Error(`Mamlakat ma'lumotlarini yuklab bo'lmadi: ${cca3}`);
  }
}

/**
 * Resolves full names for multiple CCA3 border codes.
 */
export async function getBorderNamesByCodes(codes: string[]): Promise<Record<string, string>> {
  if (codes.length === 0) return {};

  try {
    const all = await fetchAllCountries();
    const mapping: Record<string, string> = {};
    const codeSet = new Set(codes.map(c => c.toUpperCase()));
    
    for (const c of all) {
      if (codeSet.has(c.cca3.toUpperCase())) {
        mapping[c.cca3.toUpperCase()] = c.name.common;
      }
    }
    return mapping;
  } catch (err) {
    console.error('Failed to resolve border names, falling back to direct codes', err);
    return {};
  }
}
