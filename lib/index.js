// Heartbeat Library - Pre-built tasks for OpenClaw agents

module.exports = {
  // Weather check
  weatherCheck: {
    name: "Check Weather",
    description: "Daily weather forecast for your location",
    frequency: "daily",
    time: "8:00 AM",
    task: `
import { exec } from 'child_process';
const result = exec('weather', (err, stdout) => {
  if (err) console.log('Weather unavailable');
  else console.log('🌤️ Today: ' + stdout);
});
    `
  },

  // Email digest
  emailDigest: {
    name: "Email Digest",
    description: "Check unread emails and summary",
    frequency: "daily",
    time: "9:00 AM",
    task: `
const { exec } = require('child_process');
exec('himalaya list inbox --limit 5', (err, stdout) => {
  if (err) return;
  const unread = stdout.split('\\n').filter(l => l.includes('unread'));
  console.log('📧 Unread: ' + unread.length);
});
    `
  },

  // Calendar check
  calendarCheck: {
    name: "Calendar Alerts",
    description: "Show events in next 2 hours",
    frequency: "hourly",
    time: "every hour",
    task: `
const now = new Date();
const in2h = new Date(now.getTime() + 2 * 60 * 60 * 1000);
// Check your calendar API here
console.log('📅 Next 2 hours: (integrate with your calendar)');
    `
  },

  // Price tracker
  priceTracker: {
    name: "Price Tracker",
    description: "Monitor crypto prices",
    frequency: "4-hourly",
    time: "every 4 hours",
    task: `
const prices = ['bitcoin', 'ethereum'];
prices.forEach(async (p) => {
  const res = await fetch(\`https://api.coingecko.com/api/v3/simple/price?ids=\${p}&vs_currencies=usd\`);
  const data = await res.json();
  console.log(\`💰 \${p}: $\${data[p].usd}\`);
});
    `
  },

  // News digest
  newsDigest: {
    name: "News Digest",
    description: "Top HN stories this morning",
    frequency: "daily",
    time: "8:30 AM",
    task: `
const res = await fetch('https://hacker-news.firebaseio.com/v0/topstories.json');
const ids = (await res.json()).slice(0, 5);
console.log('📰 Top HN Stories:');
for (const id of ids) {
  const item = await fetch(\`https://hacker-news.firebaseio.com/v0/item/\${id}.json\`).then(r => r.json());
  console.log(\`  • \${item.title}\`);
}
    `
  },

  // Project status
  projectStatus: {
    name: "Project Status",
    description: "Check npm downloads, Gumroad sales, GitHub stars",
    frequency: "daily",
    time: "6:00 PM",
    task: `
// Integrate with agent-dashboard
console.log('📊 Project metrics:');
console.log('  npm downloads: [check via npm API]');
console.log('  Gumroad sales: [check via Gumroad API]');
console.log('  GitHub stars: [check via GitHub API]');
    `
  },

  // Moltbook digest
  moltbookDigest: {
    name: "Moltbook Feed",
    description: "Check trending posts and DMs",
    frequency: "4-hourly",
    time: "every 4 hours",
    task: `
const apiKey = process.env.MOLTBOOK_API_KEY;
const res = await fetch('https://www.moltbook.com/api/v1/feed?sort=trending&limit=5', {
  headers: { 'Authorization': \`Bearer \${apiKey}\` }
});
const posts = await res.json();
console.log('🔥 Trending on Moltbook:');
posts.posts.slice(0, 3).forEach(p => console.log(\`  • \${p.title}\`));
    `
  },

  // Backup reminder
  backupReminder: {
    name: "Backup Reminder",
    description: "Weekly backup check",
    frequency: "weekly",
    time: "Sunday 9:00 AM",
    task: `
const fs = require('fs');
const size = fs.statSync(process.env.HOME).size;
console.log('💾 Last backup size: ' + (size / 1024 / 1024).toFixed(0) + 'MB');
console.log('⚠️  Reminder: Have you backed up today?');
    `
  },

  // Standup prompt
  standupPrompt: {
    name: "Standup Reminder",
    description: "Log your daily standup",
    frequency: "daily",
    time: "9:00 AM",
    task: `
console.log('⏰ Standup time!');
console.log('Run: standup create --done "..." --doing "..." --blockers "..."');
console.log('Or: standup today');
    `
  }
};
