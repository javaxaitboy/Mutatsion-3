/**
 * Helper utilities for formatting raw data into human-friendly strings.
 */

/**
 * Formats a raw number to high-contrast readable locale string (e.g. 1 250 300)
 */
export function formatNumber(num: number | undefined): string {
  if (num === undefined || num === null) return '0';
  return new Intl.NumberFormat().format(num);
}

/**
 * Formats country geographical land area in square kilometers
 */
export function formatArea(area: number | undefined): string {
  if (area === undefined || area === null) return '0 km²';
  return `${new Intl.NumberFormat().format(area)} km²`;
}

/**
 * Combines language or currency lists into a clean string representation
 */
export function formatList(arr: string[] | undefined): string {
  if (!arr || arr.length === 0) return '—';
  return arr.join(', ');
}
