export const ROLES = {
  ADMIN:'ADMIN',
  COMMANDER: "COMMANDER",
  OPERATOR: "OPERATOR",
  MANAGER: "MANAGER"
} as const;

export type Role=(typeof ROLES)[keyof typeof ROLES]
