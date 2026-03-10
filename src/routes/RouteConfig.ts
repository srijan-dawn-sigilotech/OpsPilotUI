import { ROLES } from "../constants/roles";
import { ROUTES } from "./Routes";

export const RouteConfig=[
    {
        path:ROUTES.home,
        roles:[ROLES.COMMANDER]
    },
     {
        path:ROUTES.tasks,
        roles:[ROLES.OPERATOR]
    },
    {
        path:ROUTES.myRunbook,
        roles:[ROLES.COMMANDER]
    },
     {
        path:ROUTES.settings,
        roles:[ROLES.COMMANDER,ROLES.OPERATOR,ROLES.MANAGER]
    }
]