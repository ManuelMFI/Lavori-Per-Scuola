# Test dell'API Biblioteca

## Come eseguire i test

1. Avviare il server con `npm start`.
2. Inviare le richieste con Postman, Thunder Client oppure `curl`.
3. Per i test che modificano o cancellano dati, rispettare l'ordine indicato oppure riavviare il server per ripristinare i due libri iniziali.

> Nota: la colonna “Ottenuto” va compilata dopo aver eseguito materialmente la richiesta sul proprio computer. Non sono indicati risultati come già verificati se non sono stati eseguiti.

## Tabella dei test manuali

| # | Richiesta | Risultato atteso | Ottenuto | Esito |
|---|---|---|---|---|
| 1 | `GET /libri` | 200 e array con i 2 libri iniziali | Da eseguire | Da verificare |
| 2 | `GET /libri/1` | 200 e dettaglio del libro con id 1 | Da eseguire | Da verificare |
| 3 | `GET /libri/999` | 404 e `{"errore":"Libro non trovato"}` | Da eseguire | Da verificare |
| 4 | `POST /libri` con dati validi | 201, nuovo libro con id assegnato e header Location | Da eseguire | Da verificare |
| 5 | `POST /libri` con titolo vuoto | 400 e messaggio di errore | Da eseguire | Da verificare |
| 6 | `POST /libri` con anno non numerico | 400 e messaggio di errore | Da eseguire | Da verificare |
| 7 | `PUT /libri/1` con tutti i campi validi | 200 e libro sostituito | Da eseguire | Da verificare |
| 8 | `PUT /libri/1` con anno non numerico | 400 e messaggio di errore | Da eseguire | Da verificare |
| 9 | `PATCH /libri/1` con `{"disponibile":true}` | 200; cambia solo la disponibilità | Da eseguire | Da verificare |
| 10 | `PATCH /libri/1` con campo non valido | 400 e messaggio di errore | Da eseguire | Da verificare |
| 11 | `DELETE /libri/2` | 204 senza body | Da eseguire | Da verificare |
| 12 | `DELETE /libri/999` | 404 e messaggio di errore | Da eseguire | Da verificare |
| 13 | `GET /libri?autore=Eco` | 200 e libri dell'autore corrispondente | Da eseguire | Da verificare |

## Comandi curl

Eseguire i comandi uno alla volta con il server avviato.

### 1. Elenco libri

```bash
curl -i http://localhost:3000/libri
```

### 2. Dettaglio libro

```bash
curl -i http://localhost:3000/libri/1
```

### 3. Libro inesistente

```bash
curl -i http://localhost:3000/libri/999
```

### 4. Creazione

```bash
curl -i -X POST http://localhost:3000/libri \
  -H "Content-Type: application/json" \
  -d '{"titolo":"I promessi sposi","autore":"Alessandro Manzoni","anno":1827,"disponibile":true}'
```

### 5. Creazione con dati non validi

```bash
curl -i -X POST http://localhost:3000/libri \
  -H "Content-Type: application/json" \
  -d '{"titolo":"","autore":"Autore","anno":2000,"disponibile":true}'
```

### 6. Sostituzione completa

```bash
curl -i -X PUT http://localhost:3000/libri/1 \
  -H "Content-Type: application/json" \
  -d '{"titolo":"Il nome della rosa","autore":"Umberto Eco","anno":1980,"disponibile":false}'
```

### 7. Modifica parziale

```bash
curl -i -X PATCH http://localhost:3000/libri/1 \
  -H "Content-Type: application/json" \
  -d '{"disponibile":true}'
```

### 8. Eliminazione

```bash
curl -i -X DELETE http://localhost:3000/libri/2
```

### 9. Filtro per autore (bonus)

```bash
curl -i "http://localhost:3000/libri?autore=Eco"
```

## Risultati

Dopo aver eseguito i test, sostituire “Da eseguire” con il codice HTTP e una breve descrizione della risposta realmente ottenuta; indicare OK o KO nella colonna Esito.
