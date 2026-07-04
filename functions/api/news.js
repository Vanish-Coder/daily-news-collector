export async function onRequestGet({ request, env }) {
  if (!env.key) {
    return Response.json(
      { error: "Missing Cloudflare environment variable: key" },
      { status: 500 }
    );
  }

  const url = new URL(request.url);

  const q = url.searchParams.get("q");
  const type = url.searchParams.get("type");

  let apiUrl;

  if (q) {
    apiUrl =
      "https://newsapi.org/v2/everything?" +
      new URLSearchParams({
        q,
        language: "en",
        sortBy: "publishedAt",
        pageSize: "20",
        apiKey: env.key
      });
  } else {
    apiUrl =
      "https://newsapi.org/v2/top-headlines?" +
      new URLSearchParams({
        country: "us",
        pageSize: "20",
        apiKey: env.key
      });
  }

  try {
    const response = await fetch(apiUrl, {
  headers: {
    "User-Agent": "Daily News Collector/1.0",
    "Accept": "application/json"
  }
});
    const data = await response.json();

    return Response.json(data, {
      headers: {
        "Cache-Control": "public, max-age=300"
      }
    });
  } catch (err) {
    return Response.json(
      { error: "Unable to reach NewsAPI." },
      { status: 500 }
    );
  }
}
