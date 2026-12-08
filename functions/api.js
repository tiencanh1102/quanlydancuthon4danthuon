export async function onRequest(context) {
  const { request, env } = context;
  const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
  };
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders });
  if (request.method === "GET") {
    return new Response(JSON.stringify({ ok: true, service: "DanSoThon-PagesFunction" }), {
      status: 200, headers: { ...corsHeaders, "Content-Type": "application/json; charset=utf-8" }
    });
  }
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ success: false, message: "Method not allowed" }), {
      status: 405, headers: { ...corsHeaders, "Content-Type": "application/json; charset=utf-8" }
    });
  }
  try {
    const body = await request.json();
    const targetUrl = (body && body.apiUrl) || env.GAS_API_URL || "";
    if (!targetUrl || !targetUrl.startsWith("https://script.google.com/")) {
      return new Response(JSON.stringify({ success: false, message: "Thiếu hoặc sai Link Google Apps Script URL." }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json; charset=utf-8" }
      });
    }
    const payload = { ...body };
    delete payload.apiUrl;
    const gasRes = await fetch(targetUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      redirect: "follow",
    });
    const textData = await gasRes.text();
    return new Response(textData, {
      status: 200, headers: { ...corsHeaders, "Content-Type": "application/json; charset=utf-8" }
    });
  } catch (err) {
    return new Response(JSON.stringify({ success: false, message: "Proxy error: " + (err && err.message ? err.message : String(err)) }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json; charset=utf-8" }
    });
  }
}
