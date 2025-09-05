import type { thing } from "./types.ts";

export type Goodype = Omit<thing, "b">;
export type Goodype2 = { a: string };

export class Good {}

export default Good;