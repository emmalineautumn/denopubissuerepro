# Reproduction of [deno#28293](https://github.com/denoland/deno/issues/28293)

## Reproduction steps

1. Clone the repo
2. Set name in `deno.json` to something valid
3. Run `deno task breakme`
4. Check the output

## Reproduction results

### `deno publish --allow-dirty --dry-run` or `deno task breakme`

```
error: Failed ensuring public API type output is valid.

TS2613 [ERROR]: Module '"file:///home/emma/repos/denopubissuerepro/class-bad.ts"' has no default export. Did you mean to use 'import { Bad } from "file:///home/emma/repos/denopubissuerepro/class-bad.ts"' instead?
import Bad from "./class-bad.ts";
       ~~~
    at file:///home/emma/repos/denopubissuerepro/mod.ts:3:8
```
Note: the presence of --allow-dirty and --dry-run have no bearing on the result

## Workarounds

I've included a workaround in the `mod.ts` file at the bottom, commented out. The issue seems to be tied to using `*` to re-export a module that has a default export. I noticed that the devtools suggest that using `*` doesn't re-export the default export, so it seems like whatever logic is in place to exclude the default with `*` causes the default import above to fail.
