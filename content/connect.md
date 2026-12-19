---
title: Connect an AI Assistant
blurb: How to let Claude, ChatGPT, or another AI assistant look things up on this site while it answers your questions.
---

## What this does

This site can be read by an AI assistant as well as by a person. It has an MCP server: MCP, the Model Context Protocol, is a common way for an assistant to consult an outside source. Once your assistant is connected, you can ask it a question about a passage and it can search the commentary here, read the notes on the verses, and see the sources each note cites, with the words quoted from them.

The address to give your assistant is:

```
https://scriptures.conlin.io/mcp
```

There is no account and no sign-in.

- **It only reads.** The assistant cannot change anything on this site.
- **It offers only what is on this site:** the commentary, the guides and theme pages, the King James text, and the sources behind each note.
- **It is not the Church’s.** Like the rest of this site, it is not an official publication of The Church of Jesus Christ of Latter-day Saints.

## Claude

Custom connectors are available on every Claude plan; the free plan allows one.

1. Open the [connectors page](https://claude.ai/customize/connectors) in Claude.
2. Choose **+ Add**, then **Add custom connector**.
3. Paste the address above and choose **Continue**.
4. Check the name. For the sign-in method, choose **No sign-in**.
5. Choose **Add**.

In a conversation, the **+** button beside the message box opens **Connectors**, where the connector is turned on or off. Anthropic’s own instructions are in [Get started with custom connectors](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp).

## ChatGPT

OpenAI describes custom MCP servers for its Business, Enterprise, and Edu plans, and only in ChatGPT on the web.

1. Open **Plugins** in ChatGPT.
2. Choose the plus button, then **Add custom MCP server**.
3. Give it a name, and under **Connection** paste the address above.
4. For authentication, choose **No authentication**.
5. Accept the warning, choose **Create as a plugin**, and install it.

In a conversation, type **@** and choose the plugin. OpenAI’s own instructions are in [Connecting custom MCP servers in ChatGPT](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt).

## Codex and other assistants

For Codex, add these lines to the file `~/.codex/config.toml`:

```
[mcp_servers.line-upon-line]
url = "https://scriptures.conlin.io/mcp"
```

Any other assistant that supports MCP can use the same address. Add it as a remote server with no authentication, choosing Streamable HTTP if your assistant asks for the connection type.

## What to ask

Ask the way you would ask a well-read friend, and name the passage when you have one in mind:

- “Why did Uzzah die for steadying the ark in 2 Samuel 6?”
- “What does Line upon Line say about the almond tree in Jeremiah 1?”
- “Where does the phrase ‘fountain of living waters’ appear, and what do the notes say about it?”

When the answer comes from this site, the assistant can give you a link to the page, so you can read the note and its sources yourself.

## What to expect

This site asks every assistant that connects to look here first and to say plainly when the site does not answer a question. If the assistant then answers from elsewhere, that part of the answer is the assistant’s, not this site’s. That part has not been checked the way the pages here are, and an AI can be confidently wrong.

Treat what it tells you the way the [About page](/about/#how-this-site-was-made) asks you to treat this commentary: as a starting point for your own study, prayer, and pondering.
