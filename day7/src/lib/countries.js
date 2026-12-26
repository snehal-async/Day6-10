/**
 * Data fetching utility for Roamly's live country directory.
 *
 * NOTE ON REST COUNTRIES API:
 * As of 2026, `restcountries.com/v3.1/*` is deprecated and returns
 * `countries.version_deprecated` (v5 requires an API key).
 *
 * To keep Roamly 100% free, key-less, and powered by real live HTTP data,
 * this utility fetches the open-source upstream dataset behind REST Countries
 * (`mledoze/countries`) plus live population figures (`samayo/country-json`),
 * and normalizes every record into the standard REST Countries v3.1 shape:
 * { name, cca3, cca2, capital, region, subregion, population, flags, languages, currencies, maps, area, borders, latlng }.
 *
 * Caching & Revalidation:
 * Next.js 16 (with default config, without Cache Components enabled) supports
 * route/fetch-level ISR via `{ next: { revalidate: 86400 } }`. Country metadata
 * changes rarely, so a 24-hour (86,400s) cache lifetime avoids unnecessary
 * upstream traffic while keeping data fresh.
 */

export const COUNTRIES_REVALIDATE_SECONDS = 86400; // 24 hours

const COUNTRIES_DATASET_URL =
  'https://raw.githubusercontent.com/mledoze/countries/master/countries.json';
const POPULATION_DATASET_URL =
  'https://raw.githubusercontent.com/samayo/country-json/master/src/country-by-population.json';

const POPULATION_ALIASES = {
  'United States': 'United States of America',
  Russia: 'Russian Federation',
  'Czech Republic': 'Czechia',
  'South Korea': 'Korea, Republic of',
  'North Korea': "Korea, Democratic People's Republic of",
  'United Kingdom': 'United Kingdom',
  Vietnam: 'Viet Nam',
  Iran: 'Iran, Islamic Republic of',
  Syria: 'Syrian Arab Republic',
  Bolivia: 'Bolivia, Plurinational State of',
  Venezuela: 'Venezuela, Bolivarian Republic of',
  Tanzania: 'Tanzania, United Republic of',
  Moldova: 'Moldova, Republic of',
  Laos: "Lao People's Democratic Republic",
  Brunei: 'Brunei Darussalam',
  Taiwan: 'Taiwan, Province of China',
  'Ivory Coast': "Cote d'Ivoire",
};

function buildFlagUrls(cca2, commonName) {
  if (!cca2 || typeof cca2 !== 'string') {
    return { svg: '', png: '', alt: `Flag of ${commonName}` };
  }
  const code = cca2.toLowerCase();
  return {
    svg: `https://flagcdn.com/${code}.svg`,
    png: `https://flagcdn.com/w640/${code}.png`,
    alt: `Flag of ${commonName}`,
  };
}

function buildMapsUrl(latlng, commonName) {
  if (
    Array.isArray(latlng) &&
    latlng.length === 2 &&
    typeof latlng[0] === 'number' &&
    typeof latlng[1] === 'number'
  ) {
    return {
      googleMaps: `https://www.google.com/maps?q=${latlng[0]},${latlng[1]}`,
      openStreetMaps: `https://www.openstreetmap.org/?mlat=${latlng[0]}&mlon=${latlng[1]}#map=5/${latlng[0]}/${latlng[1]}`,
    };
  }

  return {
    googleMaps: `https://www.google.com/maps/search/${encodeURIComponent(commonName)}`,
    openStreetMaps: '',
  };
}

function normalizeCountry(raw, populationMap) {
  if (!raw || typeof raw !== 'object') return null;

  const cca3 = typeof raw.cca3 === 'string' ? raw.cca3.trim().toUpperCase() : '';
  const commonName = raw.name?.common?.trim() || 'Unknown Country';
  const officialName = raw.name?.official?.trim() || commonName;

  if (!cca3) return null;

  const capital = Array.isArray(raw.capital)
    ? raw.capital.filter((item) => typeof item === 'string' && item.trim())
    : [];

  const region =
    typeof raw.region === 'string' && raw.region.trim()
      ? raw.region.trim()
      : 'Other';

  const subregion =
    typeof raw.subregion === 'string' && raw.subregion.trim()
      ? raw.subregion.trim()
      : '';

  const population =
    populationMap.get(commonName.toLowerCase()) ??
    populationMap.get(officialName.toLowerCase()) ??
    populationMap.get((POPULATION_ALIASES[commonName] || '').toLowerCase()) ??
    null;

  const languages =
    raw.languages && typeof raw.languages === 'object' ? raw.languages : {};

  const currencies =
    raw.currencies && typeof raw.currencies === 'object' ? raw.currencies : {};

  const borders = Array.isArray(raw.borders) ? raw.borders : [];
  const area = typeof raw.area === 'number' && raw.area >= 0 ? raw.area : null;
  const latlng = Array.isArray(raw.latlng) ? raw.latlng : [];

  return {
    cca3,
    cca2: typeof raw.cca2 === 'string' ? raw.cca2.trim().toUpperCase() : '',
    name: {
      common: commonName,
      official: officialName,
    },
    capital,
    region,
    subregion,
    population,
    area,
    borders,
    latlng,
    flags: buildFlagUrls(raw.cca2, commonName),
    languages,
    currencies,
    maps: buildMapsUrl(latlng, commonName),
  };
}

async function fetchJsonWithValidation(url, label) {
  let response;
  try {
    response = await fetch(url, {
      next: { revalidate: COUNTRIES_REVALIDATE_SECONDS },
      headers: {
        Accept: 'application/json',
      },
    });
  } catch {
    throw new Error(
      `Network error while loading ${label}. Please check your connection and try again.`
    );
  }

  if (!response.ok) {
    throw new Error(
      `Unable to load ${label} (HTTP ${response.status}). Please try again shortly.`
    );
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error(`Received invalid JSON while loading ${label}.`);
  }

  if (!Array.isArray(data)) {
    throw new Error(`Unexpected response format while loading ${label}.`);
  }

  return data;
}

async function fetchPopulationMap() {
  const map = new Map();
  try {
    const records = await fetchJsonWithValidation(
      POPULATION_DATASET_URL,
      'population data'
    );
    for (const entry of records) {
      if (
        entry &&
        typeof entry.country === 'string' &&
        typeof entry.population === 'number'
      ) {
        map.set(entry.country.trim().toLowerCase(), entry.population);
      }
    }
  } catch {
    // Population is optional enrichment — do not fail the entire directory if it is unavailable.
  }
  return map;
}

/**
 * Fetch and normalize all countries on the server (cached for 24 hours).
 */
export async function getAllCountries() {
  const [rawCountries, populationMap] = await Promise.all([
    fetchJsonWithValidation(COUNTRIES_DATASET_URL, 'countries directory'),
    fetchPopulationMap(),
  ]);

  const normalized = rawCountries
    .map((item) => normalizeCountry(item, populationMap))
    .filter(Boolean)
    .sort((a, b) => a.name.common.localeCompare(b.name.common));

  return normalized;
}

/**
 * Fetch a single country by its 3-letter ISO code (cca3).
 * Returns null when the code is invalid or not found so the caller can invoke notFound().
 */
export async function getCountryByCode(code) {
  if (!code || typeof code !== 'string') return null;

  const cleaned = code.trim().toUpperCase();
  if (!/^[A-Z]{3}$/.test(cleaned)) {
    return null;
  }

  const allCountries = await getAllCountries();
  return allCountries.find((country) => country.cca3 === cleaned) || null;
}

/**
 * Extract unique sorted region names from a list of countries.
 */
export function getAvailableRegions(countries = []) {
  const set = new Set();
  for (const country of countries) {
    if (country.region) set.add(country.region);
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}

/**
 * Display helpers with safe fallbacks for missing or incomplete API fields.
 */
export function formatPopulation(value) {
  if (typeof value !== 'number' || Number.isNaN(value) || value < 0) {
    return 'Not available';
  }
  return new Intl.NumberFormat('en-US').format(value);
}

export function formatArea(value) {
  if (typeof value !== 'number' || Number.isNaN(value) || value < 0) {
    return 'Not available';
  }
  return `${new Intl.NumberFormat('en-US').format(Math.round(value))} km²`;
}

export function formatCapital(capital) {
  if (!Array.isArray(capital) || capital.length === 0) {
    return 'No official capital';
  }
  return capital.join(', ');
}

export function formatLanguages(languages) {
  if (!languages || typeof languages !== 'object') {
    return [];
  }
  return Object.values(languages).filter(
    (lang) => typeof lang === 'string' && lang.trim()
  );
}

export function formatCurrencies(currencies) {
  if (!currencies || typeof currencies !== 'object') {
    return [];
  }
  return Object.entries(currencies).map(([code, details]) => {
    const name = details?.name || code;
    const symbol = details?.symbol ? ` (${details.symbol})` : '';
    return `${name}${symbol} · ${code}`;
  });
}
