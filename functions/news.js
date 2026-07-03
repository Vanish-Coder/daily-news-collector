```javascript
export async function onRequestGet(context) {
  const { request, env } = context;

  const apiKey = env.key;

  if (!apiKey) {
    return Response.json(
      {
        error: "Missing NewsAPI key. Set the Cloudflare Pages environment variable named 'key'."
      },
      { status: 500 }
    );
  }

  const url = new URL(request.url);

  const type = url.searchParams.get("type");
  const q = url.searchParams.get("q");

  let endpoint;

  if (q && q.trim() !== "") {
    endpoint =
      `https://newsapi.org/v2/everything` +
      `?q=${encodeURIComponent(q)}` +
      `&language=en` +
      `&sortBy=publishedAt` +
      `&pageSize=20` +
      `&apiKey=${apiKey}`;
  } else if (type === "top") {
    endpoint =
      `https://newsapi.org/v2/top-headlines` +
      `?country=us` +
      `&pageSize=20` +
      `&apiKey=${apiKey}`;
  } else {
    endpoint =
      `https://newsapi.org/v2/top-headlines` +
      `?country=us` +
      `&pageSize=20` +
      `&apiKey=${apiKey}`;
  }

  try {
    const response = await fetch(endpoint, {
      headers: {
        "User-Agent": "Daily News Collector"
      }
    });

    const data = await response.json();

    if (!response.ok) {
      return Response.json(
        {
          error: data.message || "NewsAPI request failed"
        },
        {
          status: response.status
        }
      );
    }

    return Response.json(data, {
      headers: {
        "Cache-Control": "public, max-age=300"
      }
    });

  } catch (err) {
    return Response.json(
      {
        error: "Unable to reach NewsAPI."
      },
      {
        status: 500
      }
    );
  }
}
```
