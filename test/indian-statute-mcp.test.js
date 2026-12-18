import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import readline from 'node:readline';

const BIN_PATH = new URL('../bin/indian-statute-mcp.js', import.meta.url).pathname;

function spawnMcp() {
  const child = spawn(process.execPath, [BIN_PATH], {
    stdio: ['pipe', 'pipe', 'pipe']
  });
  const rl = readline.createInterface({ input: child.stdout, crlfDelay: Infinity });
  const queue = [];
  const waiters = [];
  let stderr = '';

  child.stderr.on('data', (chunk) => { stderr += chunk.toString('utf8'); });

  rl.on('line', (line) => {
    const parsed = JSON.parse(line);
    if (waiters.length > 0) {
      waiters.shift()(parsed);
    } else {
      queue.push(parsed);
    }
  });

  function send(msg) {
    child.stdin.write(typeof msg === 'string' ? msg + '\n' : JSON.stringify(msg) + '\n');
  }

  function nextResponse(timeoutMs = 3000) {
    if (queue.length > 0) {
      return Promise.resolve(queue.shift());
    }
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('Timed out waiting for MCP response')), timeoutMs);
      waiters.push((msg) => {
        clearTimeout(timer);
        resolve(msg);
      });
    });
  }

  async function request(msg) {
    send(msg);
    return nextResponse();
  }

  async function close() {
    rl.close();
    child.stdin.end();
    await new Promise((resolve) => child.once('close', resolve));
    return stderr;
  }

  return { send, request, nextResponse, close };
}

test('glama.json and server.json declare valid schemas and kinverylong-ai identity', () => {
  const glama = JSON.parse(fs.readFileSync(new URL('../glama.json', import.meta.url), 'utf8'));
  assert.equal(glama.$schema, 'https://glama.ai/mcp/schemas/server.json');
  assert.deepEqual(glama.maintainers, ['kinverylong-ai']);

  const pkg = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
  const server = JSON.parse(fs.readFileSync(new URL('../server.json', import.meta.url), 'utf8'));
  const manifest = JSON.parse(fs.readFileSync(new URL('../manifest.json', import.meta.url), 'utf8'));
  assert.equal(pkg.mcpName, 'io.github.kinverylong-ai/indian-statute-mcp');
  assert.equal(server.name, pkg.mcpName);
  assert.equal(server.version, pkg.version);
  assert.ok(server.description.length <= 100);
  assert.equal(server.packages[0].registryType, 'mcpb');
  assert.match(server.packages[0].fileSha256, /^[a-f0-9]{64}$/);
  assert.equal(server.packages[0].transport.type, 'stdio');
  assert.equal(manifest.manifest_version, '0.3');
  assert.equal(manifest.version, pkg.version);
  assert.equal(manifest.server.entry_point, 'bin/indian-statute-mcp.js');
});

test('STDIO JSON-RPC 2.0 initialize, tools/list, tools/call, and error handling', async () => {
  const client = spawnMcp();
  try {
    // 1. initialize
    const init = await client.request({
      jsonrpc: '2.0',
      id: 1,
      method: 'initialize',
      params: {
        protocolVersion: '2024-11-05',
        capabilities: {},
        clientInfo: { name: 'node-test', version: '1.0.0' }
      }
    });
    assert.equal(init.jsonrpc, '2.0');
    assert.equal(init.id, 1);
    assert.equal(init.result.protocolVersion, '2024-11-05');
    assert.equal(init.result.serverInfo.name, 'indian-statute-mcp');

    // 2. notification emits no stdout response
    client.send({ jsonrpc: '2.0', method: 'notifications/initialized' });

    // 3. ping confirms server stayed clean and responsive
    const ping = await client.request({ jsonrpc: '2.0', id: 2, method: 'ping' });
    assert.deepEqual(ping, { jsonrpc: '2.0', id: 2, result: {} });

    // 4. tools/list returns all 4 tools
    const list = await client.request({ jsonrpc: '2.0', id: 3, method: 'tools/list' });
    const toolNames = list.result.tools.map((t) => t.name).sort();
    assert.deepEqual(toolNames, [
      'get_dpdp_penalty_schedule',
      'get_statute_section',
      'list_statutes',
      'search_statutory_code'
    ]);

    // 5. search_statutory_code with act filter
    const searchRes = await client.request({
      jsonrpc: '2.0',
      id: 4,
      method: 'tools/call',
      params: {
        name: 'search_statutory_code',
        arguments: { query: '45 days compound interest', act: 'MSMED-2006', limit: 3 }
      }
    });
    const searchData = JSON.parse(searchRes.result.content[0].text);
    assert.ok(searchData.totalMatches >= 2);
    assert.ok(searchData.results.every((r) => r.act === 'MSMED-2006'));
    assert.match(searchData.disclaimer, /not legal advice/i);

    // 6. search with no matches returns empty list cleanly
    const noMatchRes = await client.request({
      jsonrpc: '2.0',
      id: 5,
      method: 'tools/call',
      params: {
        name: 'search_statutory_code',
        arguments: { query: 'xyznonexistenttoken' }
      }
    });
    const noMatchData = JSON.parse(noMatchRes.result.content[0].text);
    assert.equal(noMatchData.totalMatches, 0);
    assert.deepEqual(noMatchData.results, []);

    // 7. get_statute_section found & not found
    const secOk = await client.request({
      jsonrpc: '2.0',
      id: 6,
      method: 'tools/call',
      params: {
        name: 'get_statute_section',
        arguments: { act: 'DPDP-2023', section: '8(5)' }
      }
    });
    const secData = JSON.parse(secOk.result.content[0].text);
    assert.equal(secData.penaltyCeiling, 'Up to INR 250 crore');

    const secMiss = await client.request({
      jsonrpc: '2.0',
      id: 7,
      method: 'tools/call',
      params: {
        name: 'get_statute_section',
        arguments: { act: 'IT-2000', section: '999' }
      }
    });
    assert.equal(secMiss.result.isError, true);

    // 8. list_statutes
    const actsRes = await client.request({
      jsonrpc: '2.0',
      id: 8,
      method: 'tools/call',
      params: { name: 'list_statutes', arguments: {} }
    });
    const actsData = JSON.parse(actsRes.result.content[0].text);
    assert.equal(actsData.acts.length, 3);
    assert.equal(actsData.totalSections, 32);

    // 9. get_dpdp_penalty_schedule
    const schedRes = await client.request({
      jsonrpc: '2.0',
      id: 9,
      method: 'tools/call',
      params: { name: 'get_dpdp_penalty_schedule', arguments: {} }
    });
    const schedData = JSON.parse(schedRes.result.content[0].text);
    assert.equal(schedData.entries.length, 7);
    assert.equal(schedData.entries[0].maxPenaltyInr, 'Up to INR 250 crore');

    // 10. unknown method -> -32601
    const badMethod = await client.request({ jsonrpc: '2.0', id: 10, method: 'resources/list' });
    assert.equal(badMethod.error.code, -32601);

    // 11. unknown tool -> -32602
    const badTool = await client.request({
      jsonrpc: '2.0',
      id: 11,
      method: 'tools/call',
      params: { name: 'does_not_exist', arguments: {} }
    });
    assert.equal(badTool.error.code, -32602);

    // 12. malformed JSON line -> -32700, process keeps running
    const parseErr = await client.request('{not valid json');
    assert.equal(parseErr.error.code, -32700);
    assert.equal(parseErr.id, null);

    const alive = await client.request({ jsonrpc: '2.0', id: 12, method: 'ping' });
    assert.equal(alive.id, 12);

    const stderr = await client.close();
    assert.equal(stderr, '');
  } catch (err) {
    await client.close();
    throw err;
  }
});
