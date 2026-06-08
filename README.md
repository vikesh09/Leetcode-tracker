# Daily LC Grind Tracker

LeetCode CORS problem solve — local proxy via Node.js.

## Setup (2 minutes)

### 1. Install dependencies
```bash
cd lc-tracker
npm install
```

### 2. Start the proxy server
```bash
node server.js
# Output: ✅ Proxy running at http://localhost:3001
```

### 3. Open the frontend
```bash
# Option A — directly open the HTML file
open index.html   # Mac
start index.html  # Windows

# Option B — use a simple HTTP server
npx serve .
# then open http://localhost:3000
```

### 4. Use the app
- Apna LeetCode username daalo
- Load karo — solved questions fetch honge
- 3-4 unsolved questions daily assign ho jaayenge
- Topic filter se focus karo specific area pe
- Done ✓ mark karo as you solve

## How it works

```
Browser (index.html)
    |
    | POST /lc/user   (localhost:3001 — no CORS issue)
    v
Node.js Proxy (server.js)
    |
    | POST https://leetcode.com/graphql
    v
LeetCode API → returns solved stats + recent submissions
    |
    v
Proxy → Browser → Display + Assign questions
```

## Files

| File | Purpose |
|------|---------|
| `server.js` | Express proxy server — talks to LeetCode |
| `index.html` | Frontend UI |
| `package.json` | Node dependencies |
