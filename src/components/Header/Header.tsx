
import {
  Box,
  IconButton,
  Typography,
  Avatar,
} from "@mui/material";
import { NotificationsOutlined, Person } from "@mui/icons-material";
// import { useUserStore } from "../../store/user.Store";
import { useAuthStore } from "../../store/AuthStore";

const Header = () => {
   const userDetails =  useAuthStore((state)=>state.user);
    
  return (
    <Box
      display="flex"
      justifyContent="space-between"
      alignItems="center"
      borderBottom="1px solid #E4E4E4"
      width="100%"
      px={4}
      sx={{
      height:'74px',
      position: "sticky",
      top: 0,
      left: 0,
      zIndex: 100,
      backgroundColor: "white", 
      // pt:1.5,
      // pb:1.5,
      // px:4
      }}
      
    >
      {/* Search */}
      {/* <Box width="370px">
        <TextField
          fullWidth
          placeholder="Search"
          variant="outlined"
          size="small"
        />
      </Box> */}
      <Box>
        
      </Box>

      {/* Right Section */}
      <Box display="flex" alignItems="center" gap={2}>
        
        {/* Notification */}
        <IconButton
          sx={{
            backgroundColor: "#F2F4F7",
            width: 44,
            height: 44,
            borderRadius: "12px",
          }}
        >
          <NotificationsOutlined sx={{ color: "gray" }} />
        </IconButton>

        {/* Profile */}
        <Box display="flex" alignItems="center" gap={1} sx={{}}>
          <Avatar sx={{ bgcolor: "#F2F4F7", color: "#708090", height:45, width:45 }}>
            <Person />
          </Avatar>

          <Box>
            <Typography fontSize="18px" fontWeight={500} textTransform="capitalize">
              {userDetails?.username|| "Guest"}
            </Typography>

            <Typography color="gray" textTransform="capitalize">
              {userDetails?.role}
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Header;