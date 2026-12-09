const test = require("node:test");
const assert = require("node:assert/strict");
const { app } = require("../server");

let server;
let baseUrl;

test.before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  const address = server.address();
  baseUrl = `http://127.0.0.1:${address.port}`;
});

test.after(async () => {
  await new Promise((resolve, reject) => {
    server.close((err) => (err ? reject(err) : resolve()));
  });
});

test("GET /libri restituisce i due libri iniziali", async () => {
  const response = await fetch(`${baseUrl}/libri`);
  const data = await response.json();
  assert.equal(response.status, 200);
  assert.equal(data.length, 2);
});

test("GET /libri/1 restituisce il libro richiesto", async () => {
  const response = await fetch(`${baseUrl}/libri/1`);
  const data = await response.json();
  assert.equal(response.status, 200);
  assert.equal(data.titolo, "Il nome della rosa");
});

test("GET /libri/999 restituisce 404", async () => {
  const response = await fetch(`${baseUrl}/libri/999`);
  assert.equal(response.status, 404);
});

test("POST /libri crea un libro e restituisce 201", async () => {
  const response = await fetch(`${baseUrl}/libri`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      titolo: "Libro di test",
      autore: "Autore di test",
      anno: 2020,
      disponibile: true
    })
  });
  const data = await response.json();
  assert.equal(response.status, 201);
  assert.equal(data.id, 3);
  assert.equal(response.headers.get("location"), "/libri/3");
});

test("POST con titolo vuoto restituisce 400", async () => {
  const response = await fetch(`${baseUrl}/libri`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      titolo: "",
      autore: "Autore",
      anno: 2020,
      disponibile: true
    })
  });
  assert.equal(response.status, 400);
});

test("PUT sostituisce il libro esistente", async () => {
  const response = await fetch(`${baseUrl}/libri/1`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      titolo: "Titolo aggiornato",
      autore: "Autore aggiornato",
      anno: 2001,
      disponibile: false
    })
  });
  const data = await response.json();
  assert.equal(response.status, 200);
  assert.equal(data.titolo, "Titolo aggiornato");
  assert.equal(data.disponibile, false);
});

test("PATCH modifica soltanto il campo indicato", async () => {
  const response = await fetch(`${baseUrl}/libri/1`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ disponibile: true })
  });
  const data = await response.json();
  assert.equal(response.status, 200);
  assert.equal(data.disponibile, true);
  assert.equal(data.autore, "Autore aggiornato");
});

test("DELETE elimina un libro e restituisce 204", async () => {
  const response = await fetch(`${baseUrl}/libri/2`, { method: "DELETE" });
  assert.equal(response.status, 204);
  assert.equal(await response.text(), "");
});

test("GET con filtro autore restituisce il risultato filtrato", async () => {
  const response = await fetch(`${baseUrl}/libri?autore=aggiornato`);
  const data = await response.json();
  assert.equal(response.status, 200);
  assert.equal(data.length, 1);
});
