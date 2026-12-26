import { NextResponse } from 'next/server';
import { getAllCountries } from '@/lib/countries';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const rawQuery = (searchParams.get('q') || '').trim();
  const regionFilter = (searchParams.get('region') || '').trim();

  if (rawQuery && rawQuery.length < 2) {
    return NextResponse.json(
      {
        error: 'Please enter at least 2 characters to search.',
        results: [],
      },
      { status: 400 }
    );
  }

  try {
    const countries = await getAllCountries();
    const normalizedQuery = rawQuery.toLowerCase();

    const matches = countries.filter((country) => {
      if (
        regionFilter &&
        regionFilter.toLowerCase() !== 'all' &&
        country.region.toLowerCase() !== regionFilter.toLowerCase()
      ) {
        return false;
      }

      if (!normalizedQuery) return true;

      const common = country.name.common.toLowerCase();
      const official = country.name.official.toLowerCase();
      const code = country.cca3.toLowerCase();
      const capital = (country.capital || []).join(' ').toLowerCase();
      const region = (country.region || '').toLowerCase();

      return (
        common.includes(normalizedQuery) ||
        official.includes(normalizedQuery) ||
        code === normalizedQuery ||
        capital.includes(normalizedQuery) ||
        region.includes(normalizedQuery)
      );
    });

    return NextResponse.json({
      query: rawQuery,
      count: matches.length,
      results: matches.slice(0, 24),
    });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : 'Unable to search countries right now.',
        results: [],
      },
      { status: 502 }
    );
  }
}
