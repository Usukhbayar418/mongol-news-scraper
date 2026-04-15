# Mongol News Scraper

A Node.js web scraping project that collects news articles from [gogo.mn](https://gogo.mn), one of Mongolia's leading news websites. This project demonstrates three different scraping approaches, from basic HTTP requests to full browser automation.

## Features

- Three different scraping techniques in one project
- Collects news titles, links, and timestamps
- Removes duplicate articles automatically
- Saves results to JSON files
- Handles dynamic content loaded by JavaScript

## Scraping Approaches

### 1. Axios + Cheerio (Static Scraper)
Basic HTTP request scraper that fetches and parses HTML directly. Fast and lightweight but limited to statically rendered content.

### 2. Puppeteer (Dynamic Scraper)
Full browser automation that handles JavaScript-rendered content. Simulates real user behavior including scrolling and clicking the "Load More" button to collect 39+ articles per session.

### 3. Direct API Scraper
After inspecting network requests, discovered gogo.mn's internal API endpoint. Fetches 20 articles per day across multiple days — collecting 120+ articles in a single run without any browser overhead.

## Tech Stack

- **Runtime:** Node.js
- **HTTP Client:** Axios
- **HTML Parser:** Cheerio
- **Browser Automation:** Puppeteer
- **Data Storage:** JSON files

## Getting Started

### Prerequisites

- Node.js v18 or higher

### Installation

1. Clone the repository

```bash
git clone https://github.com/Usukhbayar418/mongol-news-scraper.git
cd mongol-news-scraper
```

2. Install dependencies

```bash
npm install
```

### Usage

Run the static scraper (axios + cheerio):
```bash
node src/axios-scraper.js
```

Run the dynamic scraper (Puppeteer):
```bash
node src/puppeteer-scraper.js
```

Run the API scraper:
```bash
node src/api-scraper.js
```

## Output

Each scraper saves results to a JSON file:

- `axios-scraper.js` → `news.json`
- `puppeteer-scraper.js` → `puppeteer-news.json`
- `api-scraper.js` → `news-api.json`

Example output:

```json
{
  "title": "Таван шарын төмөр замын гармын баруун талын авто замыг хэсэгчлэн түр хугацаанд хаана",
  "link": "https://gogo.mn/r/387232",
  "scrapedAt": "2026-04-15T14:56:57.271Z"
}
```

## Key Learnings

- Static vs dynamic web scraping and when to use each approach
- Browser automation with Puppeteer including scroll simulation and button clicking
- Network request inspection to discover hidden API endpoints
- Handling infinite scroll and lazy-loaded content

## License

MIT