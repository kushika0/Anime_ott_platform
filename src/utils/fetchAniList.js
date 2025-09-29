export async function fetchAniList(query, variables = {}) {
  try {
    const res = await fetch("https://graphql.anilist.co", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ query, variables }),
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`AniList fetch failed: ${res.status} ${res.statusText} - ${text}`);
    }

    const data = await res.json();
    return data;
  } catch (error) {
    console.error("❌ Error fetching AniList:", error);
    throw error;
  }
}
