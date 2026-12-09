# Biblioteca API

API RESTful realizzata con **Node.js** ed **Express** per gestire il catalogo dei libri di una biblioteca scolastica.

## Funzionalità

- Visualizzazione di tutti i libri.
- Ricerca di un libro tramite ID.
- Inserimento, sostituzione, modifica parziale ed eliminazione di un libro.
- Validazione dei dati ricevuti.
- Risposte JSON e codici di stato HTTP coerenti.
- Filtro facoltativo per autore (`?autore=...`).

## Tecnologie utilizzate

- Node.js
- Express
- JavaScript
- HTTP e JSON

## Requisiti

È necessario avere Node.js e npm installati.

## Installazione

Clonare la repository e aprire la cartella del progetto:

```bash
git clone https://github.com/<utente>/biblioteca-api.git
cd biblioteca-api
```

Installare le dipendenze:

```bash
npm install
```

## Avvio

```bash
npm start
```

Il server sarà disponibile all'indirizzo:

`http://localhost:3000`

Per arrestarlo, premere `CTRL+C` nel terminale.

## Dati iniziali

Il progetto parte con due libri già inseriti:

```json
[
  {
    "id": 1,
    "titolo": "Il nome della rosa",
    "autore": "Umberto Eco",
    "anno": 1980,
    "disponibile": true
  },
  {
    "id": 2,
    "titolo": "Se questo è un uomo",
    "autore": "Primo Levi",
    "anno": 1947,
    "disponibile": false
  }
]
```

I dati sono conservati in memoria: vengono persi quando il server viene arrestato o riavviato.

## Endpoint

| Metodo | Endpoint | Descrizione | Risposte principali |
|---|---|---|---|
| GET | `/libri` | Elenco dei libri | 200 |
| GET | `/libri/:id` | Dettaglio di un libro | 200, 404 |
| POST | `/libri` | Crea un libro | 201, 400 |
| PUT | `/libri/:id` | Sostituisce un libro | 200, 400, 404 |
| PATCH | `/libri/:id` | Modifica alcuni campi | 200, 400, 404 |
| DELETE | `/libri/:id` | Elimina un libro | 204, 404 |

Gli ID non validi producono anche una risposta 400. Un endpoint non previsto restituisce 404.

## Esempi di utilizzo

### Ottenere tutti i libri

Richiesta:

```http
GET /libri
```

Risposta `200 OK` (estratto):

```json
[
  {
    "id": 1,
    "titolo": "Il nome della rosa",
    "autore": "Umberto Eco",
    "anno": 1980,
    "disponibile": true
  }
]
```

### Aggiungere un libro

Richiesta:

```http
POST /libri
Content-Type: application/json
```

Body:

```json
{
  "titolo": "I promessi sposi",
  "autore": "Alessandro Manzoni",
  "anno": 1827,
  "disponibile": true
}
```

Risposta `201 Created`:

```json
{
  "id": 3,
  "titolo": "I promessi sposi",
  "autore": "Alessandro Manzoni",
  "anno": 1827,
  "disponibile": true
}
```

Il server assegna automaticamente l'ID e restituisce anche l'header `Location: /libri/3`.

### Modificare parzialmente un libro

Richiesta:

```http
PATCH /libri/1
Content-Type: application/json
```

Body:

```json
{
  "disponibile": false
}
```

La risposta `200 OK` contiene il libro aggiornato; gli altri campi restano invariati.

## Validazione

- `titolo` e `autore` devono essere stringhe non vuote.
- `anno` deve essere un numero intero compreso tra 1000 e l'anno corrente.
- `disponibile` deve essere un booleano.
- POST e PUT richiedono tutti i campi del libro.
- PATCH richiede almeno un campo valido e modifica soltanto quelli ricevuti.

Gli errori vengono restituiti in formato JSON, per esempio:

```json
{
  "errore": "Libro non trovato"
}
```

## Test

I casi di test manuali e i comandi `curl` sono descritti in [TEST.md](TEST.md). Per eseguirli, avviare prima il server.

## Documentazione di progettazione

La tabella completa degli endpoint e le risposte alle domande sui principi REST sono in [PROGETTAZIONE.md](PROGETTAZIONE.md).

## Estensioni realizzate

- Filtro dei libri per autore tramite query string, ad esempio `GET /libri?autore=Eco`.

## Pubblicazione su GitHub

Dopo aver creato una repository pubblica vuota su GitHub, eseguire:

```bash
git init
git add .
git commit -m "Crea struttura iniziale del progetto"
git add server.js
git commit -m "Implementa API CRUD e validazione"
git add README.md PROGETTAZIONE.md TEST.md
git commit -m "Aggiunge documentazione e piano di test"
git branch -M main
git remote add origin https://github.com/<utente>/biblioteca-api.git
git push -u origin main
```

Sostituire `<utente>` con il proprio nome utente GitHub. Consegnare il link della repository tramite Classroom o registro, come richiesto dal docente.
