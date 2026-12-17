# 953261 Lab 4 — Kad Café Server (Node.js + Express 5)

| | |
|---|---|
| **Name** | _jiratheep subsanor_ |
| **Nickname** | _seiki_ |
| **Student ID** | _692115009_ |
| **Section** | 701 |

## How to run

```bash
cd lab04
npm install      # once, after git clone: downloads Express into node_modules
npm run warmup   # Part B
npm test         # Part C (and Task 8)
npm start        # http://localhost:3000   (stop with Ctrl + C)
```

## My API

| Request | Answer |
|---|---|
| `GET /api/hello` | 200, `{ message: "Sawasdee from Kad Café" }` |
| `GET /` | 200, static files from `public/` (`index.html`, `style.css`, `main.js`, `try.html`) |
| `GET /api/shop` | 200, the shop |
| `GET /api/menu` | 200, all 9 items (or filtered by `?category=`) |
| `GET /api/menu/:id` | 200, one menu item (or 404 if not found) |
| `POST /api/orders` | 201, the created order (or 400 if invalid) |
| `GET /api/orders` | 200, all saved orders |
| `DELETE /api/orders/:id` | 204, no body (or 404 if not found) |
| `GET /api/*` | 404, `{ error: "No route <METHOD> <originalUrl>" }` |

## Screenshot

_Order two items on your page and take a screenshot: save it as `screenshot.png` in lab04 and it shows here._

![My Kad Café order page](screenshot.png)

## What I learned today

_oday I learned how to build and debug a REST API using Express 5, including setting up static files, parsing JSON request bodies with express.json(), and handling route parameters and query strings. I also learned the importance of validating input, converting string URL parameters to numbers when matching IDs, and returning the right HTTP status codes (200, 201, 204, 400, 404). Finally, I practiced keeping middleware and catch-all 404 routes in the proper order so requests are handled correctly._

## AI-use statement

_yes i used ai in this work._
