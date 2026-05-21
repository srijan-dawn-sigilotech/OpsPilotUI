import { ROLES } from "../constants/roles";
import { ROUTES } from "./Routes";



export const RouteConfig=[
    {
        path:ROUTES.home,
        roles:[ROLES.COMMANDER,ROLES.OPERATOR,ROLES.ADMIN]
    },
     {
        path:ROUTES.myTasks,
        roles:[ROLES.COMMANDER,ROLES.OPERATOR, ROLES.ADMIN]
    },
    {
        path:ROUTES.myRunbook,
        roles:[ROLES.COMMANDER,ROLES.ADMIN]
    },
     {
        path:ROUTES.settingsGeneral,
        roles:[ROLES.COMMANDER,ROLES.OPERATOR,ROLES.MANAGER,ROLES.ADMIN]
    },
    {
        path: ROUTES.setPassword,
        roles: [ROLES.ADMIN, ROLES.COMMANDER, ROLES.OPERATOR]
    },
    {
        path: ROUTES.userOnBoarding,
        roles: [ROLES.ADMIN]
    }
]
