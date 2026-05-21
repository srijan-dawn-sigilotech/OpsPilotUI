import {
  HomeOutlined,
  ImportContactsOutlined,
  ListOutlined,
  SettingsOutlined

} from "@mui/icons-material";
import SupervisedUserCircleIcon from '@mui/icons-material/SupervisedUserCircle';

import { ROUTES } from "../../../routes/Routes";




export type MenuItem={
  index:number;
  label:string;
  icon:React.ElementType;
  path:string;
  activePaths?: string[];
  // roles:string[];
}




export const menuConfig:MenuItem[] = [
  {
    index:1,
    label: "Home",
    icon: HomeOutlined,
    path: ROUTES.home,
    // roles: [ROLES.COMMANDER],
    
  },
  {
    index:2,
    label: "My Runbooks",
    icon: ImportContactsOutlined,
    path: ROUTES.myRunbook,
    // roles: [ROLES.COMMANDER],
  },
  // {
  //   label: "My Runbooks",
  //   icon: ImportContactsOutlined,
  //   roles:  [ROLES.COMMANDER],
  //   children: [
  //     { label: "Active", path: "/runbooks/active", icon:PlayArrowOutlined },
  //     { label: "Upcoming", path: "/runbooks/upcoming", icon:CalendarMonth},
  //     { label: "Draft", path: "/runbooks/draft", icon:EditOutlined },
  //     { label: "Ready", path: "/runbooks/ready", icon:CheckCircleOutline },
  //     { label: "Completed", path: "/runbooks/completed", icon:DoneAllOutlined },
  //   ],
  // },
  {
    index:3,
    label: "My Tasks",
    icon: ListOutlined,
    path: ROUTES.myTasks,
    // roles: [ROLES.COMMANDER,ROLES.OPERATOR,ROLES.MANAGER],
  },
  {
    index:4,
    label: "Settings",
    icon: SettingsOutlined,
    path: ROUTES.settingsGeneral,
    activePaths: [ROUTES.settingsGeneral, ROUTES.settingsPassword],
    // roles: [ROLES.COMMANDER,ROLES.OPERATOR,ROLES.MANAGER],
    
  },
  {
    index:5,
    label: "User Onboarding",
    icon: SupervisedUserCircleIcon,
    path: ROUTES.userOnBoarding,
    // roles: [ROLES.ADMIN],
    
  }
];


