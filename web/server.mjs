import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { calcularTotal } from "./src/carrito/calcularTotal.ts";

const page = await readFile(new URL("./index.html", import.meta.url));

function sendJson(response, status, body) {
  response.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(body));
}

const server = createServer(async (request, response) => {
  if (request.method === "GET" && request.url === "/") {
    response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    response.end(page);
    return;
  }

  if (request.method === "POST" && request.url === "/api/calcular-total") {
    try {
      const chunks = [];
      for await (const chunk of request) {
        chunks.push(chunk);
      }

      const payload = JSON.parse(Buffer.concat(chunks).toString("utf8"));
      if (!payload || !Array.isArray(payload.items)) {
        sendJson(response, 400, { error: "Se requiere una lista de productos." });
        return;
      }

      sendJson(response, 200, { total: calcularTotal(payload.items) });
    } catch (error) {
      sendJson(response, 400, {
        error: error instanceof Error ? error.message : "No se pudo calcular el total.",
      });
    }
    return;
  }

  response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  response.end("No encontrado");
});

server.listen(4173, "127.0.0.1", () => {
  console.log("Probador disponible en http://127.0.0.1:4173");
});
