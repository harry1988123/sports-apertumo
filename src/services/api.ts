import type { LeaguesResponse, SeasonsResponse } from '@/types/league';

const cache = new Map<string, any>();

const API_BASE = 'https://www.thesportsdb.com/api/v1/json/3';

async function fetchWithCache<T>(url: string, cacheKey: string): Promise<T> {
    if (cache.has(cacheKey)) {
        return cache.get(cacheKey);
    }

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        cache.set(cacheKey, data);
        return data;
    } catch (error) {
        console.error('API fetch error:', error);
        throw error;
    }
}

export async function fetchAllLeagues(): Promise<LeaguesResponse> {
    return fetchWithCache<LeaguesResponse>(
        `${API_BASE}/all_leagues.php`,
        'all_leagues'
    );
}

export async function fetchSeasonBadges(leagueId: string): Promise<SeasonsResponse> {
    return fetchWithCache<SeasonsResponse>(
        `${API_BASE}/search_all_seasons.php?badge=1&id=${leagueId}`,
        `seasons_${leagueId}`
    );
}