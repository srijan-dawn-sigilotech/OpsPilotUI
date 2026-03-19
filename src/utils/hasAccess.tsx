import { ROLE_PERMISSIONS } from "../constants/permissions";
import type{ Role} from "../constants/roles";

export const hasAccess=(
    role_name:Role |undefined,
    route:string
)=>{
    if(role_name===undefined) return false
     return ROLE_PERMISSIONS[role_name]?.includes(route)
}