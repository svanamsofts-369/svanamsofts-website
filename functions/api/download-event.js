const APP_ID = "disciplined-ai-alarm";
const ALLOWED_SOURCES = new Set(["home", "downloads", "product"]);

export async function onRequestPost({ request, env }) {
  if (!env.DOWNLOAD_ANALYTICS_DB) {
    return Response.json({ error: "Download analytics is not configured." }, { status: 503 });
  }

  const origin = request.headers.get("Origin");
  if (origin && origin !== new URL(request.url).origin) {
    return Response.json({ error: "Cross-origin requests are not allowed." }, { status: 403 });
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON." }, { status: 400 });
  }

  const appId = String(payload.app || "");
  const version = String(payload.version || "");
  const source = String(payload.source || "");

  if (appId !== APP_ID || !/^\\d+\\.\\d+\\.\\d+$/.test(version) || !ALLOWED_SOURCES.has(source)) {
    return Response.json({ error: "Invalid download event." }, { status: 400 });
  }

  try {
    await env.DOWNLOAD_ANALYTICS_DB
      .prepare("INSERT INTO download_events (app_id, version, source, created_at) VALUES (?, ?, ?, datetime('now'))")
      .bind(appId, version, source)
      .run();
    return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ error: "Could not record download event." }, { status: 503 });
  }
}
