const APP_NAME = 'BEATME_MUSIC_PLAYER';

// Initial list of hosts to try if the main endpoint fails or for initial selection
const DEFAULT_HOST = 'https://api.audius.co';

let currentHost = null;

/**
 * Selects an Audius discovery provider host.
 */
async function getHost() {
  if (currentHost) return currentHost;

  try {
    const response = await fetch(`${DEFAULT_HOST}`);
    const data = await response.json();
    // The 'api.audius.co' endpoint returns { data: [host1, host2, ...] }
    if (data && data.data && data.data.length > 0) {
       // Pick a random host to distribute load
       currentHost = data.data[Math.floor(Math.random() * data.data.length)];
       return currentHost;
    }
  } catch (error) {
    console.error("Failed to fetch Audius hosts", error);
  }
  
  return 'https://discoveryprovider.audius.co'; // Fallback to a single known discovery provider
}

/**
 * Fetches trending tracks.
 */
export async function getTrendingTracks(limit = 20) {
  const host = await getHost();
  try {
    const response = await fetch(`${host}/v1/tracks/trending?app_name=${APP_NAME}&limit=${limit}`);
    const data = await response.json();
    return data.data || [];
  } catch (error) {
    console.error("Error fetching trending tracks:", error);
    return [];
  }
}

/**
 * Search for tracks.
 */
export async function searchTracks(query, limit = 20) {
  if (!query) return [];
  const host = await getHost();
  try {
    const response = await fetch(`${host}/v1/tracks/search?query=${encodeURIComponent(query)}&app_name=${APP_NAME}&limit=${limit}`);
    const data = await response.json();
    return data.data || [];
  } catch (error) {
    console.error("Error searching tracks:", error);
    return [];
  }
}

/**
 * Get a single track by ID.
 */
export async function getTrack(trackId) {
  const host = await getHost();
  try {
    const response = await fetch(`${host}/v1/tracks/${trackId}?app_name=${APP_NAME}`);
    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error("Error fetching track:", error);
    return null;
  }
}

/**
 * Stream URL helper
 */
export async function getStreamUrl(trackId) {
    const host = await getHost();
    return `${host}/v1/tracks/${trackId}/stream?app_name=${APP_NAME}`;
}
