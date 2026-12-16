import readline from 'node:readline';
import {
  searchStatutoryCode,
  getStatuteSection,
  listStatutes,
  getDpdpPenaltySchedule
} from './search.js';

export const SERVER_INFO = {
  name: 'indian-statute-mcp',
  version: '1.0.0'
};

export const SUPPORTED_PROTOCOL_VERSION = '2024-11-05';

export const TOOLS = [
  {
    name: 'search_statutory_code',
    description:
      'Keyword search over the bundled starter compliance summaries for Indian DPDP Act 2023, IT Act 2000, and MSMED Act 2006. Engineering reference only, not legal advice.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Keywords, concept, or section number (for example "breach notification", "45 days", "43A").'
        },
        act: {
          type: 'string',
          enum: ['DPDP-2023', 'IT-2000', 'MSMED-2006'],
          description: 'Optional act filter.'
        },
        limit: {
          type: 'integer',
          minimum: 1,
          maximum: 20,
          default: 5,
          description: 'Maximum results to return (1-20).'
        }
      },
      required: ['query'],
      additionalProperties: false
    }
  },
  {
    name: 'get_statute_section',
    description:
      'Fetch one compliance summary entry by act ID and section number (for example DPDP-2023 + 8(5), IT-2000 + 79, MSMED-2006 + 15).',
    inputSchema: {
      type: 'object',
      properties: {
        act: {
          type: 'string',
          enum: ['DPDP-2023', 'IT-2000', 'MSMED-2006'],
          description: 'Act identifier.'
        },
        section: {
          type: 'string',
          description: 'Section identifier, for example "8(5)", "43A", "15".'
        }
      },
      required: ['act', 'section'],
      additionalProperties: false
    }
  },
  {
    name: 'list_statutes',
    description:
      'List all acts included in this reference starter, section counts, enforcement status notes, and disclaimer.',
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false
    }
  },
  {
    name: 'get_dpdp_penalty_schedule',
    description:
      'Return the structured DPDP Act 2023 Schedule maximum penalty ceilings linked to their statutory sections.',
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false
    }
  }
];

function jsonRpcResult(id, result) {
  return { jsonrpc: '2.0', id, result };
}

function jsonRpcError(id, code, message, data) {
  const err = { code, message };
  if (data !== undefined) {
    err.data = data;
  }
  return { jsonrpc: '2.0', id, error: err };
}

function textContent(payload, isError = false) {
  return {
    content: [
      {
        type: 'text',
        text: JSON.stringify(payload, null, 2)
      }
    ],
    ...(isError ? { isError: true } : {})
  };
}

export function handleRequest(message) {
  if (!message || typeof message !== 'object' || Array.isArray(message)) {
    return jsonRpcError(null, -32600, 'Invalid Request');
  }

  const hasId = Object.prototype.hasOwnProperty.call(message, 'id') && message.id !== undefined;
  const id = hasId ? message.id : null;

  if (message.jsonrpc !== '2.0' || typeof message.method !== 'string') {
    return jsonRpcError(id, -32600, 'Invalid Request');
  }

  const { method, params } = message;

  // Notifications carry no id and expect no response on stdout.
  if (!hasId) {
    return null;
  }

  switch (method) {
    case 'initialize': {
      return jsonRpcResult(id, {
        protocolVersion: SUPPORTED_PROTOCOL_VERSION,
        capabilities: {
          tools: {}
        },
        serverInfo: SERVER_INFO
      });
    }

    case 'ping':
      return jsonRpcResult(id, {});

    case 'tools/list':
      return jsonRpcResult(id, { tools: TOOLS });

    case 'tools/call': {
      if (!params || typeof params !== 'object' || typeof params.name !== 'string') {
        return jsonRpcError(id, -32602, 'Invalid params: tool name is required');
      }
      const args = params.arguments && typeof params.arguments === 'object' ? params.arguments : {};

      try {
        if (params.name === 'search_statutory_code') {
          return jsonRpcResult(id, textContent(searchStatutoryCode(args)));
        }
        if (params.name === 'get_statute_section') {
          const found = getStatuteSection(args);
          if (!found) {
            return jsonRpcResult(
              id,
              textContent({ error: 'Section not found in bundled starter table', act: args.act, section: args.section }, true)
            );
          }
          return jsonRpcResult(id, textContent(found));
        }
        if (params.name === 'list_statutes') {
          return jsonRpcResult(id, textContent(listStatutes()));
        }
        if (params.name === 'get_dpdp_penalty_schedule') {
          return jsonRpcResult(id, textContent(getDpdpPenaltySchedule()));
        }
        return jsonRpcError(id, -32602, `Unknown tool: ${params.name}`);
      } catch (err) {
        return jsonRpcResult(id, textContent({ error: err.message }, true));
      }
    }

    default:
      return jsonRpcError(id, -32601, `Method not found: ${method}`);
  }
}

export function startStdioServer(input = process.stdin, output = process.stdout) {
  const rl = readline.createInterface({
    input,
    crlfDelay: Infinity
  });

  rl.on('line', (line) => {
    const trimmed = line.trim();
    if (!trimmed) {
      return;
    }

    let parsed;
    try {
      parsed = JSON.parse(trimmed);
    } catch {
      output.write(JSON.stringify(jsonRpcError(null, -32700, 'Parse error')) + '\n');
      return;
    }

    const response = handleRequest(parsed);
    if (response !== null) {
      output.write(JSON.stringify(response) + '\n');
    }
  });

  return rl;
}
