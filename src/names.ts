/** The maintained vocabulary, independent of the React artwork. */
export const sigilNames = [
  "bonsai",
  "computer",
  "prints",
  "inkcap",
  "vishnu",
  "generateText",
  "generateMedia",
  "buyApps",
  "browseBazaar",
  "agent",
  "list",
  "chat",
  "read",
  "readConversations",
  "listAgents",
  "createAgents",
  "sendPrompts",
  "write",
  "run",
  "stop",
  "connected",
  "working",
  "complete",
  "installApps",
  "restricted",
  "error",
  "trellis",
  "games",
  "oyster",
  "tourtois",
  "allApps",
  "settings",
  "search",
  "browser",
  "internet",
  "members",
  "sell",
  "schedule",
  "loop",
  "fungi",
] as const;

/** An approved illustrated identity. */
export type SigilName = (typeof sigilNames)[number];

/** Check a name without loading artwork. */
export function isSigilName(name: string): name is SigilName {
  return sigilNames.some((candidate) => candidate === name);
}
