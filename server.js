const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Serve static files
app.use(express.static(__dirname));

// Homepage
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Main proxy endpoint
app.post("/lc/user", async (req, res) => {
  const { username } = req.body;

  if (!username) {
    return res.status(400).json({ error: "Username required" });
  }

  const query = `
    query userProfile($username: String!) {
      matchedUser(username: $username) {
        submitStats: submitStatsGlobal {
          acSubmissionNum {
            difficulty
            count
          }
        }
      }
      recentAcSubmissionList(username: $username, limit: 50) {
        titleSlug
        title
      }
    }
  `;

  try {
    const response = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: "https://leetcode.com",
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      },
      body: JSON.stringify({
        query,
        variables: { username },
      }),
    });

    if (!response.ok) {
      return res
        .status(response.status)
        .json({ error: "LeetCode request failed" });
    }

    const data = await response.json();

    if (!data.data || !data.data.matchedUser) {
      return res
        .status(404)
        .json({ error: `User "${username}" not found or profile is private` });
    }

    const stats = data.data.matchedUser.submitStats.acSubmissionNum;
    const recent = data.data.recentAcSubmissionList || [];

    res.json({
      easy: stats.find((s) => s.difficulty === "Easy")?.count || 0,
      medium: stats.find((s) => s.difficulty === "Medium")?.count || 0,
      hard: stats.find((s) => s.difficulty === "Hard")?.count || 0,
      solvedSlugs: recent.map((r) => r.titleSlug),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});