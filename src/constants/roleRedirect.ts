import { ROUTES } from "../routes/Routes";
import { ROLES, type Role } from "./roles";


export const ROLE_REDIRECT:Record<Role,string>={
    [ROLES.ADMIN]:ROUTES.home,
    [ROLES.COMMANDER]:ROUTES.home,
    [ROLES.OPERATOR]:ROUTES.tasks,
    [ROLES.MANAGER]:ROUTES.home,
}