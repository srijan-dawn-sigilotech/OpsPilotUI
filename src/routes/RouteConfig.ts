import { ROLES } from "../constants/roles";
import { ROUTES } from "./Routes";



export const RouteConfig=[
    {
        path:ROUTES.home,
        roles:[ROLES.COMMANDER,ROLES.OPERATOR,ROLES.ADMIN]
    },
     {
        path:ROUTES.tasks,
        roles:[ROLES.COMMANDER,ROLES.OPERATOR]
    },
    {
        path:ROUTES.myRunbook,
        roles:[ROLES.COMMANDER,ROLES.ADMIN]
    },
     {
        path:ROUTES.settings,
        roles:[ROLES.COMMANDER,ROLES.OPERATOR,ROLES.MANAGER,ROLES.ADMIN]
    },
    {
        path: ROUTES.setPassword,
        roles: [ROLES.ADMIN]
    }, 
    {
        path: ROUTES.onBoarding,
        roles: [ROLES.ADMIN]
    },
     {
        path: ROUTES.userOnBoarding,
        roles: [ROLES.ADMIN]
    }

]
