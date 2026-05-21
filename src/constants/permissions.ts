import { ROLES, type Role } from "../constants/roles";
import { ROUTES } from "../routes/Routes";

export const ROLE_PERMISSIONS: Record<Role, string[]> = {
  [ROLES.ADMIN]: [
    ROUTES.home,
    ROUTES.myRunbook,
    ROUTES.myTasks,
    ROUTES.settingsGeneral,
    ROUTES.userOnBoarding
  ],
  [ROLES.COMMANDER]: [
    ROUTES.home,
    ROUTES.myRunbook,
    ROUTES.myTasks,
    ROUTES.settingsGeneral
  ],
  [ROLES.OPERATOR]: [
    ROUTES.myTasks,
    ROUTES.settingsGeneral
  ],
  [ROLES.MANAGER]: [
    ROUTES.home,
    ROUTES.myRunbook,
    ROUTES.settingsGeneral
  ],
};