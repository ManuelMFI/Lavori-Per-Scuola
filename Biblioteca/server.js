const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Archivio temporaneo in memoria: i dati si azzerano quando il server si riavvia.
let libri = [
  {
    id: 1,
    titolo: "Il nome della rosa",
    autore: "Umberto Eco",
    anno: 1980,
    disponibile: true
  },
  {
    id: 2,
    titolo: "Se questo è un uomo",
    autore: "Primo Levi",
    anno: 1947,
    disponibile: false
  }
];

let nextId = 3;

/**
 * Controlla i dati di un libro.
 * Se parziale è true, controlla soltanto i campi presenti (PATCH).
 * Restituisce null se i dati sono validi, altrimenti un messaggio di errore.
 */
function validaLibro(body, parziale = false) {
  if (body === null || typeof body !== "object" || Array.isArray(body)) {
    return "Il body deve essere un oggetto JSON.";
  }

  const campiConsentiti = ["titolo", "autore", "anno", "disponibile"];
  const campiRicevuti = Object.keys(body);

  if (campiRicevuti.length === 0) {
    return "Il body non può essere vuoto.";
  }

  const campoSconosciuto = campiRicevuti.find(
    (campo) => !campiConsentiti.includes(campo)
  );
  if (campoSconosciuto) {
    return `Il campo '${campoSconosciuto}' non è consentito.`;
  }

  if (!parziale) {
    const campiMancanti = campiConsentiti.filter(
      (campo) => !Object.prototype.hasOwnProperty.call(body, campo)
    );
    if (campiMancanti.length > 0) {
      return `Campi obbligatori mancanti: ${campiMancanti.join(", ")}.`;
    }
  }

  if (Object.prototype.hasOwnProperty.call(body, "titolo")) {
    if (typeof body.titolo !== "string" || body.titolo.trim() === "") {
      return "Il titolo deve essere una stringa non vuota.";
    }
  }

  if (Object.prototype.hasOwnProperty.call(body, "autore")) {
    if (typeof body.autore !== "string" || body.autore.trim() === "") {
      return "L'autore deve essere una stringa non vuota.";
    }
  }

  if (Object.prototype.hasOwnProperty.call(body, "anno")) {
    const annoCorrente = new Date().getFullYear();
    if (
      !Number.isInteger(body.anno) ||
      body.anno < 1000 ||
      body.anno > annoCorrente
    ) {
      return `L'anno deve essere un numero intero compreso tra 1000 e ${annoCorrente}.`;
    }
  }

  if (Object.prototype.hasOwnProperty.call(body, "disponibile")) {
    if (typeof body.disponibile !== "boolean") {
      return "Il campo disponibile deve essere true oppure false.";
    }
  }

  return null;
}

function trovaLibro(id) {
  return libri.findIndex((libro) => libro.id === id);
}

function leggiId(parametro) {
  if (!/^[1-9]\d*$/.test(parametro)) {
    return null;
  }

  const id = Number(parametro);
  return Number.isSafeInteger(id) ? id : null;
}

// GET /libri - restituisce tutti i libri.
// Bonus: filtro facoltativo per autore (?autore=...).
app.get("/libri", (req, res) => {
  const autore = req.query.autore;

  if (autore !== undefined && typeof autore !== "string") {
    return res.status(400).json({ errore: "Il filtro autore deve essere una stringa." });
  }

  let risultato = libri;
  if (autore && autore.trim() !== "") {
    risultato = libri.filter((libro) =>
      libro.autore.toLowerCase().includes(autore.trim().toLowerCase())
    );
  }

  return res.status(200).json(risultato);
});

// GET /libri/:id - restituisce il dettaglio di un libro.
app.get("/libri/:id", (req, res) => {
  const id = leggiId(req.params.id);
  if (id === null) {
    return res.status(400).json({ errore: "L'id deve essere un intero positivo." });
  }

  const indice = trovaLibro(id);
  if (indice === -1) {
    return res.status(404).json({ errore: "Libro non trovato" });
  }

  return res.status(200).json(libri[indice]);
});

// POST /libri - crea un nuovo libro.
app.post("/libri", (req, res) => {
  const errore = validaLibro(req.body);
  if (errore) {
    return res.status(400).json({ errore });
  }

  const nuovoLibro = {
    id: nextId++,
    titolo: req.body.titolo.trim(),
    autore: req.body.autore.trim(),
    anno: req.body.anno,
    disponibile: req.body.disponibile
  };

  libri.push(nuovoLibro);
  res.location(`/libri/${nuovoLibro.id}`);
  return res.status(201).json(nuovoLibro);
});

// PUT /libri/:id - sostituisce integralmente un libro esistente.
app.put("/libri/:id", (req, res) => {
  const id = leggiId(req.params.id);
  if (id === null) {
    return res.status(400).json({ errore: "L'id deve essere un intero positivo." });
  }

  const indice = trovaLibro(id);
  if (indice === -1) {
    return res.status(404).json({ errore: "Libro non trovato" });
  }

  const errore = validaLibro(req.body);
  if (errore) {
    return res.status(400).json({ errore });
  }

  const libroAggiornato = {
    id,
    titolo: req.body.titolo.trim(),
    autore: req.body.autore.trim(),
    anno: req.body.anno,
    disponibile: req.body.disponibile
  };

  libri[indice] = libroAggiornato;
  return res.status(200).json(libroAggiornato);
});

// PATCH /libri/:id - modifica soltanto i campi indicati.
app.patch("/libri/:id", (req, res) => {
  const id = leggiId(req.params.id);
  if (id === null) {
    return res.status(400).json({ errore: "L'id deve essere un intero positivo." });
  }

  const indice = trovaLibro(id);
  if (indice === -1) {
    return res.status(404).json({ errore: "Libro non trovato" });
  }

  const errore = validaLibro(req.body, true);
  if (errore) {
    return res.status(400).json({ errore });
  }

  const modifiche = { ...req.body };
  if (typeof modifiche.titolo === "string") modifiche.titolo = modifiche.titolo.trim();
  if (typeof modifiche.autore === "string") modifiche.autore = modifiche.autore.trim();

  libri[indice] = { ...libri[indice], ...modifiche };
  return res.status(200).json(libri[indice]);
});

// DELETE /libri/:id - elimina un libro.
app.delete("/libri/:id", (req, res) => {
  const id = leggiId(req.params.id);
  if (id === null) {
    return res.status(400).json({ errore: "L'id deve essere un intero positivo." });
  }

  const indice = trovaLibro(id);
  if (indice === -1) {
    return res.status(404).json({ errore: "Libro non trovato" });
  }

  libri.splice(indice, 1);
  return res.status(204).send();
});

// JSON non valido oppure body malformato.
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ errore: "Il JSON inviato non è valido." });
  }
  return next(err);
});

// Rotta non prevista.
app.use((req, res) => {
  res.status(404).json({ errore: "Endpoint non trovato" });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server in ascolto su http://localhost:${PORT}`);
  });
}

module.exports = { app, validaLibro };
