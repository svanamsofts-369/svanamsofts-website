export async function onRequestGet({ request, env }) {
  const expected = env.DOWNLOAD_ANALYTICS_ADMIN_TOKEN;
  const supplied = request.headers.get("Authorization") || "";
  if (!expected || supplied !== `Bearer ${expected}`) {
    return Response.json({ error: "Unauthorised." }, { status: 401, headers: { "Cache-Control": "no-store" } });
  }
  if (!env.DOWNLOAD_ANALYTICS_DB) {
    return Response.json({ error: "Download analytics database is not configured." }, { status: 503 });
  }

  try {
    const db = env.DOWNLOAD_ANALYTICS_DB;
    const [total, recent, byVersion, bySource] = await Promise.all([
      db.prepare("SELECT COUNT(*) AS count FROM download_events").first(),
      db.prepare("SELECT date(created_at) AS day, COUNT(*) AS count FROM download_events WHERE created_at >= datetime('now', '-30 days') GROUP BY date(created_at) ORDER BY day DESC").all(),
      db.prepare("SELECT app_id, version, COUNT(*) AS count FROM download_events GROUP BY app_id, version ORDER BY app_id, version DESC").all(),
      db.prepare("SELECT source, COUNT(*) AS count FROM download_events GROUP BY source ORDER BY count DESC").all()
    ]);

    return Response.json({
      total: Number(total?.count || 0),
      last30Days: recent.results || [],
      byVersion: byVersion.results || [],
      bySource: bySource.results || [],
      metric: "download-link requests (not confirmed completed file transfers)"
    }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ error: "Could not read download analytics." }, { status: 503 });
  }
}
