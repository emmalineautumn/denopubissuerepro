import type { thing } from "./types.ts";

export type BadType = Omit<thing, "b">;
export type BadType2 = { a: string };

export class Bad {}

export default Bad;
