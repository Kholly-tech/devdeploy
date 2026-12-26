import assert from "node:assert/strict";
import { createServer } from "node:http";
import test from "node:test";
import { createApp } from "../app.js";

async function withServer(run) {
  const pool = {
    async query() {
      return {
        rows: [{ id: 1, title: "First note", body: "Remember this" }],
      };
    },
  };
  const server = createServer(createApp(pool));

  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });

  const address = server.address();
  const baseUrl = `http://127.0.0.1:${address.port}`;

  try {
    await run(baseUrl, pool);
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  }
}

test("GET /health returns an OK status", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/health`);

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { status: "Ok" });
  });
});

test("POST /notes creates a note", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/notes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "First note", body: "Remember this" }),
    });

    assert.equal(response.status, 201);
    assert.deepEqual(await response.json(), {
      data: { id: 1, title: "First note", body: "Remember this" },
    });
  });
});

test("POST /notes rejects an empty note without querying the database", async () => {
  await withServer(async (baseUrl, pool) => {
    let queried = false;
    pool.query = async () => {
      queried = true;
      return { rows: [] };
    };

    const response = await fetch(`${baseUrl}/notes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "  ", body: "" }),
    });

    assert.equal(response.status, 400);
    assert.deepEqual(await response.json(), {
      error: "title and body are required",
    });
    assert.equal(queried, false);
  });
});

test("POST /notes rejects missing fields", async () => {
  await withServer(async (baseUrl) => {
    const response = await fetch(`${baseUrl}/notes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "Missing body" }),
    });

    assert.equal(response.status, 400);
    assert.deepEqual(await response.json(), {
      error: "title and body are required",
    });
  });
});

test("CI failure demo", () => {
  assert.equal(1, 2);
});
