import { useState } from "react";

export function useForceRerender() {
  const [, setT] = useState(0);
  return () => setT((t) => t + 1);
}
