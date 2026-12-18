---
title: "How I Set Clarity MCP and What It Showed?"
metaTitle: "How Do You Set Up the Clarity MCP Server for AI Visibility?"
excerpt: "Clarity MCP server AI visibility setup: the exact Claude Code config I use on Windows, why an old install shows no AI data, and what my first report showed."
date: "2026-12-19"
category: "SEO MCPs"
readTime: "7 min read"
image: "/images/clarity-mcp-server-ai-visibility.webp"
imageAlt: "Clarity MCP server connected in Claude Code, with an AI visibility report showing zero citations."
featured: false
keyTakeaways:
  - "Version 3.0.0 of the Clarity MCP server was published on npm on 16 November 2026 and announced by Microsoft on 2 December 2026."
  - "PPC Land counts 30 tools in 3.0.0, up from 3 in version 2.0.1, including 22 for citations, AI bot activity and Topic Insights."
  - "On Windows, Claude Code needs npx-based MCP servers wrapped in cmd /c, or the server fails to start."
  - "My first connection exposed only three tools and returned no data for a citations question. The 3.0.0 setup in Claude Code worked."
  - "Microsoft says Topic Insights uses simulations, so its results are directional, not a measure of live AI conversations."
faqs:
  - question: "Why does my Clarity MCP server show only three tools?"
    answer: "You are running an older version. Version 3.0.0 has about 30 tools. Install @microsoft/clarity-mcp-server@3.0.0 and sign in through the browser."
  - question: "Does the Clarity MCP server need an API token?"
    answer: "Not in version 3.0.0. It uses browser sign-in by default. The token is optional and, per PPC Land, being deprecated."
  - question: "Why won't the Clarity MCP server start in Claude Code on Windows?"
    answer: "npx needs a cmd /c wrapper on Windows. Set the command to cmd and start the arguments with /c, then npx."
  - question: "Is the Clarity MCP server free?"
    answer: "Clarity and its MCP server are free to use. A CDN integration for AI bot data may cost extra with your provider."
  - question: "Does Clarity show Google AI Overview citations?"
    answer: "Microsoft has not said so. Use Search Console's generative AI reports for Google's AI features."
---

To get [Clarity MCP server](https://clarity.microsoft.com/blog/ai-visibility-clarity-mcp-server/) AI visibility data into an AI assistant, install version 3.0.0 of `@microsoft/clarity-mcp-server`, sign in through your browser, and pick your Clarity project.

## What does version 3.0.0 of the Clarity MCP server add?

Version 3.0.0 brings Clarity's AI Visibility reports into any MCP-compatible AI assistant, alongside Clarity's existing website analytics.

Microsoft's announcement names Visual Studio Code and Claude Desktop as example clients.

* **Citations (6 tools).** A citation overview for your verified domain, ranked lists of cited queries, topics, and pages, and trends over time.
* **AI bot activity (9 tools).** AI crawler requests, the paths they hit, robots.txt violations, and a scrape-to-referral ratio by provider.
* **Topic Insights (7 tools).** Reading, creating, regenerating, and deleting simulated AI visibility reports.

The other tools handle sign-in, project switching, the original analytics dashboard, session recordings and documentation search. Sign-in also changed.

Version 3.0.0 uses a browser OAuth sign-in by default, and the old Data Export API token is optional.

## How did I set up the Clarity MCP server in Claude Code?

I added it as a project-scoped server in Claude Code, pinned to version 3.0.0, with no token in the config. The whole setup is one file and one browser sign-in.

1. **Turn on the reports in Clarity first.** Verify your domain so Citations works. Clarity's Topic Insights launch post says Citations must be enabled before Topic Insights is available. Bot activity needs a connected CDN.
2. **Create `.mcp.json` in your project folder.** Claude Code reads project-scope servers from this file in the project root.
3. **Add the Clarity server.** This is my config on Windows.

```json
{
  "mcpServers": {
    "microsoft-clarity": {
      "command": "cmd",
      "args": ["/c", "npx", "-y", "@microsoft/clarity-mcp-server@3.0.0"]
    }
  }
}
```

4. **Start Claude Code in that folder and approve the server.** Claude Code asks for approval the first time it loads a project-scope server.
5. **Sign in through the browser.** The server opens Clarity's sign-in page. Per PPC Land's reading of the package code, the sign-in is stored in your operating system's credential store, so it is not written into the config file.
6. **Check the tool count.** Run `/mcp` in Claude Code and open the Clarity server. You should see around 30 tools, not 3.
7. **Select your project and ask a test question with a date range.**

**Three choices in that config are deliberate.**

* **`cmd /c` is for Windows only.** On Windows, `npx` is a batch script that Claude Code cannot start directly, so the server appears in the list but never connects. On macOS or Linux, use `"command": "npx"` and drop `/c`.
* **`@3.0.0` pins the version.** That stopped me from silently running an older build. The trade-off is that you must change the number yourself when Microsoft releases an update.
* **No token.** Because 3.0.0 uses browser sign-in, there is no secret in `.mcp.json`. That matters because a project-scope file is often committed to Git.

![The microsoft-clarity MCP server listed as a connected project-scope server in Claude Code](/images/clarity-mcp-connected-claude-code.webp)

*Source: Microsoft Clarity connected from Claude Code.*

## What did Clarity AI visibility show for my site?

It showed that seowithsiva.com was close to invisible in AI answers. That made it a useful baseline.

For November 2026, Clarity recorded zero AI citations for my domain. Perplexity sent two sessions all month, and Google sent about 20.

I then ran Topic Insights on 7 December 2026 for three topics. Across 34 simulated AI answers, my site was cited in none. In one topic of 10 questions, the most-cited sites were Semrush (19 citations), Google's developer documentation (13), HubSpot (13), Search Engine Land (12) and Ahrefs (9). Neil Patel's site appeared once, and no Indian SEO agency appeared at all.

Two things stood out. Several small sites focused on GEO were cited more often than some big brands, which suggests a well-structured page on a narrow topic can compete. And Clarity would not let me regenerate a report for seven days, so every test needs a waiting period built in.

One simulated report is not proof. Microsoft itself says Topic Insights results "should not be interpreted as measurements of all live AI conversations or guarantees of future citations."

![Claude Code chat using the Clarity MCP server to list Topic Insights topics, suggested topics and the weekly report limits](/images/clarity-topic-insights-claude-code.webp)

*Source: Claude Code chat, using Clarity MCP and getting a Topic Insights result.*

## What limits should you plan around?

Plan weekly, not daily, testing. The citation and bot tools default to recent data, and Topic Insights has a weekly limit and a cooldown.

| Report | Data source | What you need | Limits to plan for |
| ----- | ----- | ----- | ----- |
| Citations | Signals unified across Bing Webmaster Tools and Clarity | A verified domain | Defaults to the last 7 days and up to 100 rows per request, per PPC Land's reading of the code |
| AI bot activity | Server-side logs from a CDN or server integration | A connected CDN | Your CDN provider may charge for the integration |
| Scrape-to-referral | Bot activity plus Clarity sessions | Both of the above | Covers only correctly mapped domains |
| Topic Insights | Simulations | Citations enabled | 10 reports per project per week at launch; 10 to 15 questions per topic; I hit a 7-day regenerate cooldown |

Limits can change. The `get-topic-insight-constraints` tool returns the current ones, so ask your assistant for them before planning a test schedule.

## Which questions should you ask it?

Ask questions that lead to a decision, and always give a date range. These six cover the checks I now run each week. The first two are close to Microsoft's own examples.

1. Which AI queries cited my domain most often in the last 7 days?
2. Which AI crawlers requested my site in the last 7 days, and which pages returned errors?
3. Which of my priority pages did no AI crawler request this month?
4. Which AI providers have the highest scrape-to-referral ratio?
5. What content gaps does my latest Topic Insights report show, and who is cited instead of me?
6. What are the current Topic Insights limits for this project?

Question 3 is the one most people skip. A page no AI crawler requests cannot be cited, however well it is written.

## How does Clarity compare with Bing and Search Console?

Clarity is the only one of the three that shows AI crawler logs and what visitors do after they arrive, and the only one you can query through an AI assistant.

Bing Webmaster Tools reports citations and grounding queries for Microsoft's AI surfaces. Search Console reports appearances in Google's AI Overviews and AI Mode.

|  | Clarity (via MCP) | Bing Webmaster Tools AI Performance | Search Console generative AI reports |
| ----- | ----- | ----- | ----- |
| Citations or appearances | Citations | Citations and grounding queries | Impressions in AI Overviews and AI Mode |
| AI crawler logs | Yes, with a CDN | No | No |
| Visitor behaviour after the click | Yes | No | No |
| Google AI Overviews and AI Mode | Not stated | No | Yes |
| Queried through an AI assistant | Yes | No | No |

Use all three. Microsoft has not said which AI platforms Clarity's citations cover. Because the feature unifies signals with Bing Webmaster Tools, the coverage is probably weighted towards Microsoft's own surfaces. That is my inference, not something Microsoft states.

For how these reports fit into a full plan, see [how to build an AEO and GEO strategy](/blog/aeo-and-geo-strategy/).

## Your next step

Check which version of the Clarity MCP server your assistant is running. If it lists three tools, switch to 3.0.0, sign in, and ask for last month's citation count. A zero is still a baseline.

## Frequently asked questions

### Why does my Clarity MCP server show only three tools?

You are running an older version. Version 3.0.0 has about 30 tools. Install `@microsoft/clarity-mcp-server@3.0.0` and sign in through the browser.

### Does the Clarity MCP server need an API token?

Not in version 3.0.0. It uses browser sign-in by default. The token is optional and, per PPC Land, being deprecated.

### Why won't the Clarity MCP server start in Claude Code on Windows?

npx needs a `cmd /c` wrapper on Windows. Set the command to `cmd` and start the arguments with `/c`, then `npx`.

### Is the Clarity MCP server free?

Clarity and its MCP server are free to use. A CDN integration for AI bot data may cost extra with your provider.

### Does Clarity show Google AI Overview citations?

Microsoft has not said so. Use Search Console's generative AI reports for Google's AI features.
