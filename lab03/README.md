# 953261 Lab 3 — Kad Café Online Menu (fetch + DOM)

| | |
|---|---|
| **Name** | _jiratheep subsanor_ |
| **Nickname** | _seiki_ |
| **Student ID** | _692115009_ |
| **Section** | 701 |

## How to run

```bash
cd lab03
npm run warmup   # Part B
npm test         # Part C (and Task 8)
npm start        # Part D — open http://localhost:3000   (stop with Ctrl + C)
npm run slow     # the API waits 2 s → you should see "Loading menu…"
npm run broken   # the API returns 500 → you should see your error message
```

## Screenshot

_Add a screenshot of your page with the weather line: save it as `screenshot.png` in lab03 and it shows here._

![My Kad Café page](screenshot.png)

## What I learned today

_Write 2–3 sentences in your own words: why does `fetch` need `await` twice? What does your page show while it waits, and when it fails?
because Using fetch requires await twice because the first await fetch(...) resolves as soon as the server sends back the HTTP response headers and status, while the second await response.json() waits for the full response body stream to finish downloading and parses that raw text into a JavaScript object. While waiting, the page shows whatever loading state you set beforehand—such as "Loading menu…" in start(), or whatever text/blank state is already present in #weather for loadWeather() since no loading message is set there. If the request fails or throws an error (such as a network failure, a non-OK HTTP status, or invalid JSON), execution jumps to the catch block and updates the UI with the fallback error state _

## AI-use statement

_yes i use gemini to explain about aPI AND write some code that i read alrady_
