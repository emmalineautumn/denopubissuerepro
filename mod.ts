// Obviously only one defualt at a time, so change them to see the different cases

// Fails
import Bad from "./class-bad.ts";
export * from "./class-bad.ts"; // This works until you also export the default
export default Bad; // Re-exporting the default class as default fails

// Works
import Good from "./class-good.ts";
export {Good, type Goodype, type Goodype2} from "./class-good.ts"; // Re-exporting like this works, even when exporting the default
// export default Good; // Re-exporting the default class as default works