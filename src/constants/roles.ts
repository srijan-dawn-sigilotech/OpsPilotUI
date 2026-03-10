export const ROLES = {
  COMMANDER: "commander",
  OPERATOR: "operator",
  MANAGER: "manager"
} as const;

export type Role=(typeof ROLES)[keyof typeof ROLES]
