# Arrangement-nettside

Dette prosjektet er en enkel Express-app for å vise og melde seg på arrangementer. Sidene vises med EJS-maler.

## Forutsetninger

- Node.js
- npm

## Installasjon

1. Åpne en terminal i prosjektmappen.
2. Installer avhengighetene:

```bash
npm install
```

## Start appen

Start serveren med:

```bash
npm start
```

Serveren kjører på:

```text
http://localhost:8080
```

Du kan også starte den direkte med:

```bash
node server.js
```

## Adresser

| Adresse | Beskrivelse |
| --- | --- |
| http://localhost:8080/ | Forsiden |
| http://localhost:8080/arrangementer | Oversikt over alle arrangementer |
| http://localhost:8080/arrangementer/1 | Eksempel på en enkelt arrangementside; `id` kan være 1–5 |
| http://localhost:8080/paameldte | Oversikt over påmeldte |
| http://localhost:8080/invalidform | Siden som vises ved ugyldig påmelding |

Påmelding skjer gjennom skjemaet på arrangementssiden via `POST /pamelding`.

Ukjente adresser og ikke eksisterende arrangement-ID-er gir en feilmelding med HTTP-status 404.
