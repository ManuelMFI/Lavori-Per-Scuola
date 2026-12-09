# Progettazione API - Biblioteca

## Risorsa: Libro

Ogni libro è rappresentato da un oggetto JSON con questa struttura:

```json
{
  "id": 1,
  "titolo": "Il nome della rosa",
  "autore": "Umberto Eco",
  "anno": 1980,
  "disponibile": true
}
```

L'identificatore `id` viene assegnato dal server e non deve essere scelto dal client.

## Tabella degli endpoint

| Metodo | Endpoint | Descrizione | Codici di stato previsti |
|---|---|---|---|
| GET | `/libri` | Restituisce l'elenco di tutti i libri | 200, 400 |
| GET | `/libri/:id` | Restituisce il dettaglio di un libro | 200, 400, 404 |
| POST | `/libri` | Crea un nuovo libro | 201, 400 |
| PUT | `/libri/:id` | Sostituisce integralmente un libro esistente | 200, 400, 404 |
| PATCH | `/libri/:id` | Aggiorna solo i campi indicati | 200, 400, 404 |
| DELETE | `/libri/:id` | Elimina un libro senza restituire un body | 204, 400, 404 |

### Formato dei dati

- `titolo`: stringa non vuota.
- `autore`: stringa non vuota.
- `anno`: numero intero compreso tra 1000 e l'anno corrente.
- `disponibile`: valore booleano (`true` oppure `false`).

Per POST e PUT sono richiesti tutti e quattro i campi. Per PATCH è sufficiente indicare almeno un campo valido.

## Domande sui principi REST

### 1. Perché gli endpoint usano sostantivi al plurale e non verbi?

Gli endpoint identificano le risorse gestite dall'API. In questo caso la risorsa è il libro e la raccolta dei libri è indicata con `/libri`. L'azione da eseguire è già espressa dal metodo HTTP (GET, POST, PUT, PATCH o DELETE), quindi non è necessario inserire verbi nell'URL.

### 2. Perché la richiesta è stateless? Cosa implica?

Un'API REST è stateless perché ogni richiesta contiene tutte le informazioni necessarie per essere compresa ed elaborata. Il server non deve mantenere una sessione del client per ricordare il contesto delle richieste precedenti. Questo rende le richieste indipendenti tra loro e semplifica la gestione del servizio.

In questa esercitazione i libri sono conservati in un array sul server, ma questo non cambia il principio stateless delle richieste HTTP: l'array rappresenta i dati della risorsa, non una sessione del client.

### 3. Qual è la differenza tra PUT e PATCH?

- **PUT** sostituisce integralmente la risorsa: il client invia tutti i campi richiesti del libro.
- **PATCH** modifica soltanto i campi specificati nel body, lasciando invariati gli altri.

## Bonus realizzato

È disponibile il filtro per autore:

```http
GET /libri?autore=Eco
```

La ricerca non distingue tra lettere maiuscole e minuscole e restituisce i libri il cui autore contiene il testo indicato.
