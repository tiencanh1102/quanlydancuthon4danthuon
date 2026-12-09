// Cloudflare Pages Function: /functions/api.js
// Ẩn GAS_URL qua biến môi trường (context.env.GAS_URL)
// Proxy ảnh Google Drive (?action=driveImg&id=...) và mã VietQR (?action=qrProxy&...) sạch CORS

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

export async function onRequestOptions() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function onRequestGet(context) {
  const url = new URL(context.request.url);
  const action = url.searchParams.get("action") || "";

  if (action === "driveImg") {
    const fileId = url.searchParams.get("id") || "";
    if (!/^[a-zA-Z0-9_-]{10,}$/.test(fileId)) {
      return new Response("Invalid Drive file id", { status: 400, headers: CORS_HEADERS });
    }
    const driveUrl = `https://drive.google.com/uc?export=view&id=${encodeURIComponent(fileId)}`;
    const upstream = await fetch(driveUrl);
    return new Response(upstream.body, {
      status: upstream.status,
      headers: {
        ...CORS_HEADERS,
        "Content-Type": upstream.headers.get("Content-Type") || "image/jpeg",
        "Cache-Control": "public, max-age=3600"
      }
    });
  }

  if (action === "qrProxy") {
    const bankBin = url.searchParams.get("bankBin") || "";
    const accountNo = url.searchParams.get("accountNo") || "";
    const amount = url.searchParams.get("amount") || "0";
    const addInfo = url.searchParams.get("addInfo") || "";
    const accountName = url.searchParams.get("accountName") || "";
    const qrUrl =
      `https://img.vietqr.io/image/${encodeURIComponent(bankBin)}-${encodeURIComponent(accountNo)}-compact2.png` +
      `?amount=${encodeURIComponent(amount)}&addInfo=${encodeURIComponent(addInfo)}&accountName=${encodeURIComponent(accountName)}`;
    const upstream = await fetch(qrUrl);
    return new Response(upstream.body, {
      status: upstream.status,
      headers: {
        ...CORS_HEADERS,
        "Content-Type": upstream.headers.get("Content-Type") || "image/png",
        "Cache-Control": "public, max-age=86400"
      }
    });
  }

  const gasUrl = context.env.GAS_URL;
  if (!gasUrl) {
    return new Response(JSON.stringify({ ok: false, error: "GAS_URL not configured" }), {
      status: 500,
      headers: { ...CORS_HEADERS, "Content-Type": "application/json" }
    });
  }

  const upstream = await fetch(`${gasUrl}?action=${encodeURIComponent(action)}`);
  const text = await upstream.text();
  return new Response(text, {
    status: upstream.status,
    headers: { ...CORS_HEADERS, "Content-Type": "application/json" }
  });
}

export async function onRequestPost(context) {
  const gasUrl = context.env.GAS_URL;
  if (!gasUrl) {
    return new Response(JSON.stringify({ ok: false, error: "GAS_URL not configured" }), {
      status: 500,
      headers: { ...CORS_HEADERS, "Content-Type": "application/json" }
    });
  }

  const bodyText = await context.request.text();
  const upstream = await fetch(gasUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: bodyText
  });
  const text = await upstream.text();
  return new Response(text, {
    status: upstream.status,
    headers: { ...CORS_HEADERS, "Content-Type": "application/json" }
  });
}
