// import {
//   Box,
//   Card,
//   CardActionArea,
//   CardContent,
//   Typography,
//   Select,
//   MenuItem,
//   FormControl,
// } from "@mui/material";
// import { useTheme } from "@mui/material/styles";
// import useMediaQuery from "@mui/material/useMediaQuery";

// import PlayArrowOutlined from "@mui/icons-material/PlayArrowOutlined";
// import DoneAllOutlined from "@mui/icons-material/DoneAllOutlined";
// import EditOutlined from "@mui/icons-material/EditOutlined";
// import CheckCircleOutline from "@mui/icons-material/CheckCircleOutline";
// import CalendarMonth from "@mui/icons-material/CalendarMonth";

// import { useEffect, useState } from "react";
// import { countRunbooksByStatus } from "../../services/runbook";
// import { RUNBOOK_STATUS } from "../../constants/constants";
// import { KeyboardArrowDown } from "@mui/icons-material";
// import { useRunbookStore } from "../../store/runbookStore";

// type Props = {
//   selectedStatus: string;
//   onStatusChange: (status: string) => void;
//   refreshToken: number;
// };
// type RunbookCounts = {
//   ACTIVE?: number;
//   COMPLETED?: number;
//   DRAFT?: number;
//   READY?: number;
//   UPCOMING?: number;
// };

// const statusOptions = [
//   { key: RUNBOOK_STATUS.ACTIVE, label: "Active", icon: PlayArrowOutlined, bgColorIcon: "#DBFCE7", colorIcon: "#00A152" },
//   { key: RUNBOOK_STATUS.UPCOMING, label: "Upcoming", icon: CalendarMonth, bgColorIcon: "#FFF0E6", colorIcon: "#C2561A" },
//   { key: RUNBOOK_STATUS.DRAFT, label: "Draft", icon: EditOutlined, bgColorIcon: "#FEF9C2", colorIcon: "#954535" },
//   { key: RUNBOOK_STATUS.READY, label: "Ready", icon: CheckCircleOutline, bgColorIcon: "#E8F0FF", colorIcon: "#2F5CCB" },
//   { key: RUNBOOK_STATUS.COMPLETED, label: "Completed", icon: DoneAllOutlined, bgColorIcon: "#F2F4F7", colorIcon: "#808080" },
// ];
// //const {fetchCounts,runbookCounts}= useRunbookStore()
// const RunbookStatusFilter = ({ selectedStatus, onStatusChange, refreshToken }: Props) => {
//   const [statusCounts, setStatusCounts] = useState<Record<string, number>>({});
//   const isMobile = useMediaQuery(useTheme().breakpoints.down("sm"));

//   const fetchRunbookCounts = async () => {
//     try {
//       //const res = await fetchCounts();
//       const res = await countRunbooksByStatus();
 
//       setStatusCounts(res?.data || {});
//     } catch (error) {
//       console.error("Failed to fetch runbook counts:", error);
//     }
//   };

//   useEffect(() => {
//     fetchRunbookCounts();
//   }, [refreshToken]);

//   const renderStatusRow = (statusKey: string) => {
//     const status = statusOptions.find((s) => s.key === statusKey);
//     if (!status) return null;
//     const IconComponent = status.icon;
//     const count = statusCounts[status.key] ?? 0;
//     return (
//       <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
//         <Box
//           sx={{
//             borderRadius: "50%",
//             height: 28,
//             width: 28,
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//             backgroundColor: status.bgColorIcon,
//           }}
//         >
//           <IconComponent sx={{ fontSize: 16, color: status.colorIcon }} />
//         </Box>
//         <Typography sx={{ fontWeight: 600 }}>{status.label}</Typography>
//         <Typography sx={{ fontWeight: 700, ml: "auto" }}>{count}</Typography>
//       </Box>
//     );
//   };

//   if (isMobile) {
//     return (
//       <Box sx={{ display: "flex", justifyContent: "flex-end", pb: 2 }}>
//         <FormControl size="small" sx={{ minWidth: '100%' }}>
//           <Select
//             value={selectedStatus}
//             onChange={(e) => onStatusChange(String(e.target.value))}
//             IconComponent={KeyboardArrowDown}
//             renderValue={(value) => renderStatusRow(String(value))}
//             sx={{
//               borderRadius: 3,
//               boxShadow: 2,
//               backgroundColor: "#FFFFFF",
//               "& .MuiSelect-select": { py: 1.25 },
//             }}
//           >
//             {statusOptions.map((status) => (
//               <MenuItem key={status.key} value={status.key}>
//                 {renderStatusRow(status.key)}
//               </MenuItem>
//             ))}
//           </Select>
//         </FormControl>
//       </Box>
//     );
//   }

//   return (
//     <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap", pb: 2, justifyContent: "center" }}>
//       {statusOptions.map((status) => {
//         const isSelected = selectedStatus === status.key;
//         const IconComponent = status.icon;
        
//         return (
//           <Card
//             key={status.key}
//             sx={{
//               borderRadius: 3,
//               boxShadow: 2,
//               minWidth: 160,
//               border: isSelected ? "2px solid #111827" : "2px solid transparent",
//               backgroundColor: isSelected ? "#F9FAFB" : "#FFFFFF",
//             }}
//           >
//             <CardActionArea onClick={() => onStatusChange(status.key)} disableRipple>
//               <CardContent>
//                 <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 2 }}>
//                   <Typography sx={{ fontWeight: 600 }}>{status.label}</Typography>

//                   <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
//                     <Box
//                       sx={{
//                         borderRadius: "50%",
//                         height: 32,
//                         width: 32,
//                         display: "flex",
//                         justifyContent: "center",
//                         alignItems: "center",
//                         backgroundColor: status.bgColorIcon,
//                       }}
//                     >
//                       <IconComponent sx={{ fontSize: 18, color: status.colorIcon }} />
//                     </Box>

//                     <Typography sx={{ fontWeight: 700 }}>
//                       {statusCounts[status.key] ?? 0}
//                     </Typography>
//                   </Box>
//                 </Box>
//               </CardContent>
//             </CardActionArea>
//           </Card>
//         );
//       })}
//     </Box>
//   );
// };

// export default RunbookStatusFilter;




import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  Typography,
  Select,
  MenuItem,
  FormControl,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

import PlayArrowOutlined from "@mui/icons-material/PlayArrowOutlined";
import DoneAllOutlined from "@mui/icons-material/DoneAllOutlined";
import EditOutlined from "@mui/icons-material/EditOutlined";
import CheckCircleOutline from "@mui/icons-material/CheckCircleOutline";
import CalendarMonth from "@mui/icons-material/CalendarMonth";
import { KeyboardArrowDown } from "@mui/icons-material";

import { useEffect } from "react";
import { RUNBOOK_STATUS } from "../../constants/constants";
import { useRunbookStore } from "../../store/runbookStore";

/* ---------------- TYPES ---------------- */

type RunbookCounts = {
  ACTIVE?: number;
  COMPLETED?: number;
  DRAFT?: number;
  READY?: number;
  UPCOMING?: number;
};

type RunbookStatusKey = keyof RunbookCounts;

type Props = {
  selectedStatus: RunbookStatusKey;
  onStatusChange: (status: RunbookStatusKey) => void;
  refreshToken: number;
};

/* ---------------- STATUS OPTIONS ---------------- */

export const statusOptions: {
  key: RunbookStatusKey;
  label: string;
  icon: React.ElementType;
  bgColorIcon: string;
  colorIcon: string;
}[] = [
  {
    key: RUNBOOK_STATUS.ACTIVE,
    label: "Active",
    icon: PlayArrowOutlined,
    bgColorIcon: "#DBFCE7",
    colorIcon: "#00A152",
  },
  {
    key: RUNBOOK_STATUS.UPCOMING,
    label: "Upcoming",
    icon: CalendarMonth,
    bgColorIcon: "#FFF0E6",
    colorIcon: "#C2561A",
  },
  {
    key: RUNBOOK_STATUS.DRAFT,
    label: "Draft",
    icon: EditOutlined,
    bgColorIcon: "#FEF9C2",
    colorIcon: "#954535",
  },
  {
    key: RUNBOOK_STATUS.READY,
    label: "Ready",
    icon: CheckCircleOutline,
    bgColorIcon: "#E8F0FF",
    colorIcon: "#2F5CCB",
  },
  {
    key: RUNBOOK_STATUS.COMPLETED,
    label: "Completed",
    icon: DoneAllOutlined,
    bgColorIcon: "#F2F4F7",
    colorIcon: "#808080",
  },
];

/* ---------------- COMPONENT ---------------- */

const RunbookStatusFilter = ({
  selectedStatus,
  onStatusChange,
  refreshToken,
}: Props) => {
  const { fetchCounts, runbookCounts } = useRunbookStore();
  const isMobile = useMediaQuery(useTheme().breakpoints.down("sm"));

  useEffect(() => {
    fetchCounts();
  }, [refreshToken]);

  const renderStatusRow = (statusKey: RunbookStatusKey) => {
    const status = statusOptions.find((s) => s.key === statusKey);
    if (!status) return null;

    const IconComponent = status.icon;
    const count = runbookCounts[status.key] ?? 0;

    return (
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
        <Box
          sx={{
            borderRadius: "50%",
            height: 28,
            width: 28,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: status.bgColorIcon,
          }}
        >
          <IconComponent sx={{ fontSize: 16, color: status.colorIcon }} />
        </Box>

        <Typography sx={{ fontWeight: 600 }}>
          {status.label}
        </Typography>

        <Typography sx={{ fontWeight: 700, ml: "auto" }}>
          {count}
        </Typography>
      </Box>
    );
  };

  /* ---------------- MOBILE VIEW ---------------- */

  if (isMobile) {
    return (
      <Box sx={{ display: "flex", justifyContent: "flex-end", pb: 2 }}>
        <FormControl size="small" sx={{ minWidth: "100%" }}>
          <Select
            value={selectedStatus}
            onChange={(e) =>
              onStatusChange(e.target.value as RunbookStatusKey)
            }
            IconComponent={KeyboardArrowDown}
            renderValue={(value) =>
              renderStatusRow(value as RunbookStatusKey)
            }
            sx={{
              borderRadius: 3,
              boxShadow: 2,
              backgroundColor: "#FFFFFF",
              "& .MuiSelect-select": { py: 1.25 },
            }}
          >
            {statusOptions.map((status) => (
              <MenuItem key={status.key} value={status.key}>
                {renderStatusRow(status.key)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
    );
  }

  /* ---------------- DESKTOP VIEW ---------------- */

  return (
    <Box
      sx={{
        display: "flex",
        gap: 2,
        flexWrap: "wrap",
        pb: 2,
        justifyContent: "center",
      }}
    >
      {statusOptions.map((status) => {
        const isSelected = selectedStatus === status.key;
        const IconComponent = status.icon;
        const count = runbookCounts[status.key] ?? 0;

        return (
          <Card
            key={status.key}
            sx={{
              borderRadius: 3,
              boxShadow: 2,
              minWidth: 160,
              border: isSelected
                ? "2px solid #111827"
                : "2px solid transparent",
              backgroundColor: isSelected ? "#F9FAFB" : "#FFFFFF",
            }}
          >
            <CardActionArea
              onClick={() => onStatusChange(status.key)}
              disableRipple
            >
              <CardContent>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 2,
                  }}
                >
                  <Typography sx={{ fontWeight: 600 }}>
                    {status.label}
                  </Typography>

                  <Box
                    sx={{ display: "flex", alignItems: "center", gap: 1 }}
                  >
                    <Box
                      sx={{
                        borderRadius: "50%",
                        height: 32,
                        width: 32,
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        backgroundColor: status.bgColorIcon,
                      }}
                    >
                      <IconComponent
                        sx={{
                          fontSize: 18,
                          color: status.colorIcon,
                        }}
                      />
                    </Box>

                    <Typography sx={{ fontWeight: 700 }}>
                      {count}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </CardActionArea>
          </Card>
        );
      })}
    </Box>
  );
};

export default RunbookStatusFilter;
