import { execFileSync, spawn, type ChildProcess } from "node:child_process";
import path from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

const PORT = 3100;
const BASE_URL = `http://localhost:${PORT}`;
const NEXT_BIN = path.join(process.cwd(), "node_modules", ".bin", "next");

let server: ChildProcess;

async function waitForServer(url: string, timeoutMs = 30_000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 300));
    }
  }
  throw new Error(`Servidor não respondeu em ${url} após ${timeoutMs}ms`);
}

beforeAll(async () => {
  execFileSync(NEXT_BIN, ["build"], { stdio: "inherit" });

  server = spawn(NEXT_BIN, ["start", "-p", String(PORT)], {
    detached: true,
    stdio: "inherit",
  });

  await waitForServer(BASE_URL);
});

afterAll(() => {
  if (server.pid) {
    process.kill(-server.pid, "SIGTERM");
  }
});

describe("smoke test da aplicação", () => {
  it("retorna 200 e exibe 'Em construção' na home", async () => {
    const response = await fetch(BASE_URL);
    const body = await response.text();

    expect(response.status).toBe(200);
    expect(body).toContain("Em construção");
  });

  it("retorna 404 para um endereço que não existe", async () => {
    const response = await fetch(`${BASE_URL}/endereco-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});
