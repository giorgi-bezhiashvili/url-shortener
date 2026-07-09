# URL Shortener

A simple URL shortening module built with NestJS. Stores mappings in memory and generates short codes using random hex bytes.

## Features

- Shorten any URL into a random 4-character hex code
- Retrieve the original URL using its shortened code
- Lightweight, in-memory storage (no database required)

## Endpoints

### `POST /urls`

Creates a shortened URL.

**Body:**
```json
{
  "url": "https://example.com/some/very/long/path"
}
```

**Response:**
```json
{
  "url": "https://example.com/some/very/long/path",
  "randomSeq": "a1b2"
}
```

### `GET /urls/:url`

Looks up the original URL from its shortened code.

**Example:**
GET /urls/a1b2
**Response:**
```json
"https://example.com/some/very/long/path"
```

Returns `undefined` (empty body) if the code doesn't exist.

## How it works

1. `UrlsService` keeps an in-memory array (`db`) of `UrlEntry` objects, each with a `url` and a `randomSeq`.
2. `create()` generates a 4-character hex string via `crypto.randomBytes(2).toString('hex')` and stores it alongside the original URL.
3. `returnShortened()` searches the array for a matching `randomSeq` and returns the associated URL.

## Notes / limitations

- **Data is not persistent** — everything resets when the server restarts. Swap the in-memory array for a real database (MongoDB, Postgres, etc.) for production use.
- **No collision checks** — since `randomBytes(2)` only gives 65,536 possible codes, collisions become likely as the store grows. Consider checking for existing codes before inserting, or using a longer sequence.
- **No URL validation** — any string is accepted as a "URL." Add validation (e.g. `class-validator`'s `@IsUrl()`) on the DTO if you want to enforce well-formed input.
- **`console.log(this.db)`** in `create()` is leftover debug output — safe to remove.

## Usage

```bash
# Install dependencies
npm install

# Run the app
npm run start:dev
```

Then test with curl:

```bash
curl -X POST http://localhost:3000/urls -H "Content-Type: application/json" -d '{"url":"https://google.com"}'

curl http://localhost:3000/urls/a1b2
```
