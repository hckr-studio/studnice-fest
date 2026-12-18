async function getAllNewsIndex(env) {
  const items = (await env.NEWS.get("/news", "json")) ?? [];
  return new Map(
    items.map(({ timestamp, postId }) => [postId, { timestamp, postId }])
  );
}

async function saveAllNewsIndex(env, allNews) {
  // sort news by date desc so we can easily fetch them
  const items = Array.from(allNews.values()).sort(
    (a, b) => b.timestamp - a.timestamp
  );
  await env.NEWS.put("/news", JSON.stringify(items));
  return items;
}

// APIFY_TOKEN may be stored as the bare token ("apify_api_…") or with the
// "Bearer " prefix; Apify expects "Authorization: Bearer <token>".
function apifyAuthHeader(token = "") {
  const t = token.trim();
  return /^bearer\s/i.test(t) ? t : `Bearer ${t}`;
}

async function fetchScrapeResults(env, defaultDatasetId) {
  const resp = await fetch(
    `https://api.apify.com/v2/datasets/${defaultDatasetId}/items`,
    {
      headers: { Authorization: apifyAuthHeader(env.APIFY_TOKEN) }
    }
  );
  if (!resp.ok) {
    const detail = (await resp.text()).slice(0, 300);
    throw new Error(`Apify ${resp.status}: ${detail}`);
  }
  const items = await resp.json();
  if (!Array.isArray(items)) {
    throw new Error("Apify: unexpected dataset response");
  }
  // ignore updates without text
  return items.filter((x) => x.text);
}

function updateNewsIndex(allNews, items) {
  const news = items.map(({ timestamp, postId }) => ({ timestamp, postId }));
  for (const { timestamp, postId } of news) {
    allNews.set(postId, { timestamp, postId });
  }
  return allNews;
}

async function saveNewsEntries(env, items) {
  for (const item of items) {
    await env.NEWS.put(`/news/${item.postId}`, JSON.stringify(item));
  }
  return items;
}

function triggerSiteBuild(env) {
  return fetch(env.DEPLOY_HOOK, { method: "POST" });
}

export async function onRequestPost({ env, request }) {
  const url = new URL(request.url);
  if (url.searchParams.get("secret") !== env.APIFY_WEBHOOK_SECRET) {
    return new Response("Invalid secret", { status: 403 });
  }

  const body = await request.json();
  const { defaultDatasetId } = body.resource;
  if (!defaultDatasetId) {
    return new Response("Dataset not found", { status: 404 });
  }
  let items;
  try {
    items = await fetchScrapeResults(env, defaultDatasetId);
  } catch (err) {
    console.error(err.message);
    return new Response(err.message, { status: 502 });
  }
  const allNews = await getAllNewsIndex(env);
  updateNewsIndex(allNews, items);
  await saveAllNewsIndex(env, allNews);
  await saveNewsEntries(env, items);
  await triggerSiteBuild(env);
  return new Response(null, { status: 200 });
}
