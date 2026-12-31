import { test } from "node:test";
import assert from "node:assert/strict";

const BASE = "http://localhost:5000/api";

async function call(method, path, token, body) {
    const headers = { "Content-Type": "application/json" };
    if (token) headers.Authorization = `Bearer ${token}`;
    const res = await fetch(BASE + path, { method, headers, body: body && JSON.stringify(body) });
    return { status: res.status, data: await res.json() };
}

async function signup(name) {
    const email = `${name}-${Date.now()}@example.com`;
    const res = await call("POST", "/auth/signup", null, { name, email, password: "test12345" });
    assert.equal(res.status, 201);
    return res.data.token;
}

test("only the owner can change a post", async () => {
    const userA = await signup("usera");
    const userB = await signup("userb");

    const created = await call("POST", "/posts", userA, { title: "Test post", content: "Hello" });
    assert.equal(created.status, 201);
    const path = `/posts/${created.data.post._id}`;

    assert.equal((await call("PUT", path, userB, { title: "Hacked" })).status, 403);
    assert.equal((await call("DELETE", path, userB)).status, 403);
    assert.equal((await call("DELETE", path)).status, 401);
    assert.equal((await call("DELETE", path, userA)).status, 200);
});