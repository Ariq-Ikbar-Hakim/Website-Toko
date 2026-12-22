import { useSyncExternalStore } from "react";

let cached: boolean | null = null;
function detect() {
  if (cached === null) {
    try {
      const gl = document.createElement("canvas").getContext("webgl2");
      cached = !!gl;
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      cached = false;
    }
  }
  return cached;
}
const never = () => () => {};

/** null saat render di server, lalu true/false setelah dicek di browser. */
export const useWebGL = () => useSyncExternalStore<boolean | null>(never, detect, () => null);
