# indian-statute-mcp

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-kinverylong-ai-indian-statute-mcp-fa4a665f/badge.svg)](https://www.tensorblock.co/mcp/servers/github-kinverylong-ai-indian-statute-mcp-fa4a665f)

[![kinverylong-ai/indian-statute-mcp MCP server](https://glama.ai/mcp/servers/@kinverylong-ai/indian-statute-mcp/badges/score.svg)](https://glama.ai/mcp/servers/@kinverylong-ai/indian-statute-mcp)

Zero-dependency Node.js STDIO JSON-RPC 2.0 Model Context Protocol (MCP) server exposing structured lookup tools over an original starter reference table for core sections of India's DPDP Act 2023, Information Technology Act 2000, and MSMED Act 2006.

No API keys, no GPU, and no outbound HTTP calls. Everything runs locally over stdin/stdout pipes.

> **Disclaimer:** This package is an engineering reference starter for local MCP prototyping and compliance checklist workflows. It is **not legal advice** and does **not** reproduce official Gazette of India bare-act text. Verify exact statutory language, notifications, and applicability against IndiaCode, MeitY publications, or qualified legal counsel before acting on any entry.

## What is included

32 original compliance summary records across three Indian statutes:

- `DPDP-2023`: 16 entries (Sections `3`, `4`, `5`, `6`, `7`, `8(5)`, `8(6)`, `9`, `10`, `11-14`, `15`, `16`, `18-28`, `32`, `33`, `44(2)`) plus the 7-row penalty ceiling Schedule and DPDP Rules, 2025 staggered enforcement status notes.
- `IT-2000`: 10 entries (Sections `43`, `43A`, `66`, `66C`, `66D`, `67`, `69`, `70B`, `72`, `79`), noting the 2008 removal of Section 43's INR 1 crore cap and DPDP Section 44(2)(a)'s scheduled omission of Section 43A.
- `MSMED-2006`: 6 entries (Sections `7`, `8`, `15`, `16`, `17`, `18`) covering Udyam eligibility, the 15-day / 45-day payment rule, monthly-compounded 3x RBI bank rate interest, and MSEFC conciliation/arbitration.

## Tools

- `search_statutory_code`: weighted keyword and section lookup with optional `act` filter (`DPDP-2023`, `IT-2000`, `MSMED-2006`) and `limit` (`1-20`, default `5`).
- `get_statute_section`: exact lookup by `act` and `section` (for example `DPDP-2023` + `8(5)`).
- `list_statutes`: lists included acts, section counts, enforcement status notes, and disclaimer.
- `get_dpdp_penalty_schedule`: returns the DPDP Act 2023 Schedule maximum penalty ceilings.

## Usage

Node.js 18+ required. No `npm install` step needed.

```bash
git clone https://github.com/kinverylong-ai/indian-statute-mcp.git
cd indian-statute-mcp
node bin/indian-statute-mcp.js
```

Example MCP client config (`stdio`):

```json
{
  "mcpServers": {
    "indian-statute-mcp": {
      "command": "node",
      "args": ["/path/to/indian-statute-mcp/bin/indian-statute-mcp.js"]
    }
  }
}
```

## Running tests

```bash
npm test
```

The `node:test` suite validates `glama.json`, spawns `bin/indian-statute-mcp.js` over real STDIO pipes, and exercises `initialize`, `notifications/initialized`, `ping`, `tools/list`, all four `tools/call` handlers, unknown methods (`-32601`), unknown tools (`-32602`), and malformed JSON recovery (`-32700`).

## Limitations

- Ships a compact keyword-indexed starter table (32 summaries), not full bare acts, Supreme Court case law, or state rules. For full document retrieval, swap `src/search.js` for a local `BGE-M3` + `ChromaDB`/`pgvector` backend.
- Does not implement SSE or HTTP streaming transport; stdio only.
- Uses newline-delimited JSON-RPC 2.0 over stdin/stdout (protocol version `2024-11-05`).
- `glama.json` is verified and listed on Glama: [glama.ai/mcp/servers/@kinverylong-ai/indian-statute-mcp](https://glama.ai/mcp/servers/@kinverylong-ai/indian-statute-mcp), where users can browse the server's tools, check its quality score, and test it online with [MCP Inspector](https://glama.ai/mcp/inspector).

## Architecture notes

Built as the lightweight starter companion to our air-gapped local legal AI setup documented in [DPDP-safe air-gapped legal LLM architecture](https://www.gurdharam.com/blog/dpdp-air-gapped-legal-llm) and [full-stack engineering at Gurdharam Enterprise](https://www.gurdharam.com/products/orionix).

## License

MIT. Built by Gurdharam Enterprise (`UDYAM-PB-03-0079744`).
