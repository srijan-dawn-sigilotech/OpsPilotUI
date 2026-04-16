import { ROLES, type Role } from "../constants/roles";
import { ROUTES } from "../routes/Routes";

export const ROLE_PERMISSIONS: Record<Role, string[]> = {
  [ROLES.ADMIN]: [
    ROUTES.home,
    ROUTES.myRunbook,
    ROUTES.myTasks,
    ROUTES.settings,
    ROUTES.userOnBoarding
  ],
  [ROLES.COMMANDER]: [
    ROUTES.home,
    ROUTES.myRunbook,
    ROUTES.myTasks,
    ROUTES.settings
  ],
  [ROLES.OPERATOR]: [
    ROUTES.myTasks,
    ROUTES.settings
  ],
  [ROLES.MANAGER]: [
    ROUTES.home,
    ROUTES.myRunbook,
    ROUTES.settings
  ],
};