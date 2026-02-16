#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { lookupTopic, searchAll, lookupUIElement } from "./tools.js";
import { fetchWebDocs } from "./web.js";

const server = new McpServer({
  name: "hytale-api",
  version: "1.0.0",
});

server.tool(
  "hytale_api_lookup",
  "Look up Hytale SDK API documentation by topic. Topics: commands, components, events, items, blocks, ui, worldgen, permissions, config, teleport, setup",
  { topic: z.string().describe("The API topic to look up (e.g. 'commands', 'events', 'ui', 'components')") },
  async ({ topic }) => ({
    content: [{ type: "text", text: lookupTopic(topic) }],
  })
);

server.tool(
  "hytale_search",
  "Search across all Hytale SDK documentation for a keyword or class name",
  { query: z.string().describe("Search query (e.g. 'BuilderCodec', 'AbstractPlayerCommand', 'LayoutMode')") },
  async ({ query }) => ({
    content: [{ type: "text", text: searchAll(query) }],
  })
);

server.tool(
  "hytale_ui_element",
  "Get documentation for a specific Hytale Custom UI element type",
  { element: z.string().describe("UI element name (e.g. 'Button', 'Label', 'ItemGrid', 'Panel')") },
  async ({ element }) => ({
    content: [{ type: "text", text: lookupUIElement(element) }],
  })
);

server.tool(
  "hytale_web_docs",
  "Fetch live documentation from hytalemodding.dev. Pages: commands, events, persistence, config, permissions, items, blocks, teleportation, setup, build-test, logging, custom-ui, npc-doc, worldgen, faq, server-plugin-insights",
  { page: z.string().describe("Doc page slug (e.g. 'commands', 'custom-ui', 'faq', 'persistence')") },
  async ({ page }) => ({
    content: [{ type: "text", text: await fetchWebDocs(page) }],
  })
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch(console.error);
