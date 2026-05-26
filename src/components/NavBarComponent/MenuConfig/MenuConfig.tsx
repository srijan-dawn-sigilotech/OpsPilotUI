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
  
}




export const menuConfig:MenuItem[] = [
  {
    index:1,
    label: "Home",
    icon: HomeOutlined,
    path: ROUTES.home, 
  },
  {
    index:2,
    label: "My Runbooks",
    icon: ImportContactsOutlined,
    path: ROUTES.myRunbook,
  },

  {
    index:3,
    label: "My Tasks",
    icon: ListOutlined,
    path: ROUTES.myTasks,
  },
  {
    index:4,
    label: "Settings",
    icon: SettingsOutlined,
    path: ROUTES.settingsGeneral,
    activePaths: [ROUTES.settingsGeneral, ROUTES.settingsPassword],
    
  },
  {
    index:5,
    label: "User Onboarding",
    icon: SupervisedUserCircleIcon,
    path: ROUTES.userOnBoarding,
  }
];


