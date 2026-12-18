/**
 * A small, reusable branching engine. It is pure and deterministic: the next
 * step depends only on the flow's curated graph, the depth the visitor chose
 * and the options they explicitly picked. It never reads skips, timing or
 * anything else the visitor did not choose.
 */

export type Depth = "short" | "medium" | "longer";
export const DEPTH_TIER: Record<Depth, 1 | 2 | 3> = { short: 1, medium: 2, longer: 3 };

export type Effect = { kind: "decideTheme"; theme: string; decision: "accepted" | "declined" };

export type Option = {
  id: string;
  label: string;
  /** Next node id, or null to finish. Omit to use the node's `next`. */
  next?: string | null;
};

export type Node = {
  id: string;
  /** "choice" asks one question. "summary" shows results. "visual" shows an image with a text description. */
  kind?: "choice" | "summary" | "visual";
  prompt: string;
  help?: string;
  /** Multi-select: options toggle, and the visitor continues with `next`. */
  multi?: boolean;
  /** Minimum depth tier at which this node appears. */
  tier: 1 | 2 | 3;
  /** Used when this node is hidden at the chosen depth. */
  fallback?: string;
  /** Where Skip and multi-select Continue go. */
  next: string | null;
  options: Option[];
};

export type Flow = {
  id: string;
  start: string;
  nodes: Record<string, Node>;
};

/** Returns the node to show at this depth, following fallbacks past deeper nodes. */
export function resolve(flow: Flow, id: string | null, depth: Depth): string | null {
  let current = id;
  let guard = 0;
  while (current && guard < 50) {
    const node = flow.nodes[current];
    if (!node) return null;
    if (node.tier <= DEPTH_TIER[depth]) return current;
    current = node.fallback ?? null;
    guard += 1;
  }
  return null;
}

/** Where the visitor goes after choosing `optionId` on `nodeId`, or null to finish. */
export function targetFor(flow: Flow, nodeId: string, optionId: string | null, depth: Depth): string | null {
  const node = flow.nodes[nodeId];
  if (!node) return null;
  const option = optionId ? node.options.find((o) => o.id === optionId) : undefined;
  const raw = option && option.next !== undefined ? option.next : node.next;
  return resolve(flow, raw, depth);
}

export function startOf(flow: Flow, depth: Depth): string | null {
  return resolve(flow, flow.start, depth);
}

/** Node ids that a visitor at this depth can reach, in order, for a rough step count. */
export function reachableCount(flow: Flow, depth: Depth): number {
  const seen = new Set<string>();
  const queue: (string | null)[] = [startOf(flow, depth)];
  while (queue.length) {
    const id = queue.shift() ?? null;
    if (!id || seen.has(id)) continue;
    seen.add(id);
    const node = flow.nodes[id];
    for (const option of node.options) queue.push(resolve(flow, option.next !== undefined ? option.next : node.next, depth));
    queue.push(resolve(flow, node.next, depth));
  }
  return seen.size;
}
