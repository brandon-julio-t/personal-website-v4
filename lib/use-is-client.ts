import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** True after hydration; false during server rendering and hydration. */
export function useIsClient() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
