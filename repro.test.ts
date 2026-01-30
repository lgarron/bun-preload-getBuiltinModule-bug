import { expect, test } from "bun:test";
import { homedir } from "node:os";

test("Static import", () => {
	expect(homedir()).toBe("/mock/home/dir");
});

test("Dynamic import(…)", async () => {
	const { homedir } = await import("node:os");
	expect(homedir()).toBe("/mock/home/dir");
});

test("globalThis.process.getBuiltinModule(…)", async () => {
	const { homedir } = globalThis.process.getBuiltinModule("node:os");
	expect(homedir()).toBe("/mock/home/dir");
});
