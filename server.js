import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PORT = process.env.PORT || 3000;
const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;
const table = "api_tarefas_supabase_items";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function supabaseRequest(path, options = {}) {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    return { demo: true, data: [{ id: "demo", title: "API tarefas Supabase", status: "todo" }] };
  }
  const response = await fetch(SUPABASE_URL + path, {
    ...options,
    headers: {
      apikey: SUPABASE_ANON_KEY,
      authorization: "Bearer " + SUPABASE_ANON_KEY,
      "content-type": "application/json",
      ...(options.headers || {}),
    },
  });
  return response.json();
}

function send(res, status, payload) {
  res.writeHead(status, {
    "access-control-allow-origin": "*",
    "access-control-allow-methods": "GET,POST,OPTIONS",
    "access-control-allow-headers": "content-type",
    "content-type": "application/json",
  });
  res.end(JSON.stringify(payload));
}

const server = http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") return send(res, 204, {});
  if (req.url === "/" && req.method === "GET") {
    const html = fs.readFileSync(path.join(__dirname, "public", "index.html"), "utf-8");
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    res.end(html);
    return;
  }
  if (req.url === "/health") return send(res, 200, { ok: true, name: "API tarefas Supabase", supabase: Boolean(SUPABASE_URL) });
  if (req.url === "/api/items" && req.method === "GET") {
    const data = await supabaseRequest("/rest/v1/" + table + "?select=*");
    return send(res, 200, data);
  }
  if (req.url === "/api/items" && req.method === "POST") {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const body = JSON.parse(Buffer.concat(chunks).toString("utf-8") || "{}");
    const data = await supabaseRequest("/rest/v1/" + table, {
      method: "POST",
      headers: { prefer: "return=representation" },
      body: JSON.stringify({ title: body.title || "Novo item", status: body.status || "todo" }),
    });
    return send(res, 201, data);
  }
  return send(res, 404, { error: "Rota nao encontrada" });
});

server.listen(PORT, () => console.log("API API tarefas Supabase online em " + PORT));
