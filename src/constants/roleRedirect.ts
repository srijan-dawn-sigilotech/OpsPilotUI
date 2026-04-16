import { ROUTES } from "../routes/Routes";
import { ROLES, type Role } from "./roles";


export const ROLE_REDIRECT:Record<Role,string>={
    [ROLES.ADMIN]:ROUTES.home,
    [ROLES.COMMANDER]:ROUTES.home,
    [ROLES.OPERATOR]:ROUTES.myTasks,
    [ROLES.MANAGER]:ROUTES.home,
}