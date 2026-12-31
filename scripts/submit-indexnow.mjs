const payload = {
  host: "anaxabids.com.au",
  key: "a9f4c2e8b1d7403e96a5c8f2e1b4d709",
  keyLocation: "https://anaxabids.com.au/a9f4c2e8b1d7403e96a5c8f2e1b4d709.txt",
  urlList: [
    "https://anaxabids.com.au/",
    "https://anaxabids.com.au/readiness-check",
    "https://anaxabids.com.au/portfolio",
    "https://anaxabids.com.au/portfolio/placeholder-demo",
    "https://anaxabids.com.au/civil-earthmoving-capability-statement",
    "https://anaxabids.com.au/live/redbank-civil",
    "https://anaxabids.com.au/live/placeholder-demo",
  ],
};

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify(payload),
});

const text = await response.text();
console.log(`IndexNow HTTP ${response.status}`);
console.log(text || "(empty response body)");
if (!response.ok) process.exit(1);
