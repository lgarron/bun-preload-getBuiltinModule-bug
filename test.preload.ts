// Note: we do not import from the library implementation here, because we need
// our setup to occur before the code loads.

import { mock } from "bun:test";
import nodeOS from "node:os";

const nodeOSMocked = {
	...nodeOS,
	homedir: () => "/mock/home/dir",
};

// biome-ignore lint/suspicious/noExplicitAny: This isn't worth wrangling types for.
(nodeOSMocked as any).default = nodeOSMocked; // Needed for code that imports the default.

mock.module("node:os", () => {
	return nodeOSMocked;
});

mock.module("os", () => {
	return nodeOSMocked;
});
