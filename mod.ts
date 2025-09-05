// Fails
import Bad from "./class-bad.ts";
export * from "./class-bad.ts"; // This works until you also export the default
export default Bad; // Re-exporting the default class as default fails
export { Bad }; // Re-exporting the default class as named export fails

// Works
// import Bad from "./class-bad.ts";
// export { Bad } from "./class-bad.ts"; // Re-exporting like this works, even when exporting the default
// export default Bad; // Re-exporting the default class as default works
// export { Bad as Good }; // Re-exporting the default class as named export would work as well, if it wasn't already exported above
