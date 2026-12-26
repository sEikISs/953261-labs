# 953261 Lab 5 — Kad Café Website (EJS)

| | |
|---|---|
| **Name** | jiratheep subsanor |
| **Nickname** | seiki |
| **Student ID** | 692115009 |
| **Section** | 701 |

## How to run

```bash
cd lab05
npm install      # once, after git clone: downloads Express and EJS into node_modules
npm test         # Tasks 1–6
npm start        # http://localhost:3000   (stop with Ctrl + C)
```

## My pages

| Address | Template | Data it gets |
|---|---|---|
| `/` | `home.ejs` | `title`, `shop` |
| `/menu` | `menu.ejs` | `title`, `items` (filtered by `?category=` when given) |
| `/menu/:id` | `item.ejs` (or `404.ejs` if not found) | `title`, `item` (or `title: "Not found"`) |
| `/about` | `about.ejs` | `title`, `shop` |
| `*` (any other address) | `404.ejs` | `title: "Not found"` |

## Screenshot

_Take a screenshot of your /menu page: save it as `screenshot.png` in lab05 and it shows here._

![My Kad Café menu page](screenshot.png)

## What I learned today

In EJS, `<% %>` is used to run JavaScript code like loops and `if` statements without printing anything, `<%= %>` prints a value safely (escaping HTML), and `<%- %>` prints raw HTML so we should only use it for `include()`. We use partials (`head.ejs`, `header.ejs`, and `footer.ejs`) so we do not have to copy and paste the same layout code on every page, and if we want to update the navigation bar we only edit one file.

## AI-use statement

Yes, I used an AI tool (Antigravity) to help write the EJS templates, Express routes in `app.js`, and `README.md` notes for Lab 5.
