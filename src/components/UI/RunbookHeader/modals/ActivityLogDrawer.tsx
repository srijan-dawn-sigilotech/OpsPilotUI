import { Box, Button, Divider, Typography } from "@mui/material";
import HeroCards from "../../HeroCards";
import ReactMarkdown from "react-markdown";
import rehypeSanitize from "rehype-sanitize";
type Props = {
  data: any[];
  onClose: () => void;
};
const formatLogDate = (isoString: any) => {
  if (!isoString) return "Unknown";
  const dateObj = new Date(isoString);
  // Returns format: "2026-05-18 11:37 AM"
  return `${dateObj.toLocaleDateString("en-CA")} ${dateObj.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}`;
};

export default function ActivitylogDrawer({ data, onClose }: Props) {
  return (
    <Box sx={{ p: 0 }}>
      <Box
        sx={{
          position: "sticky",
          top: 0,
          zIndex: 10,
          bgcolor: "background.paper",
          pt: 2, // Moved padding here to prevent scrolling gaps
        }}
      >
        <Box sx={{ p: 0 }}>
          <Typography sx={{ fontWeight: "bold", px: 3, pb: 1 }}>
            Activity log
          </Typography>
          <Divider sx={{ mb: 2 }} />
        </Box>
        {/* Sticky Divider with no top margin */}
        
      </Box>
      <Box sx={{ p: 2 }}>
        {data.length === 0 ? (
          <Typography>No activity found</Typography>
        ) : (
          data.map((item, index) => (
            <Box
              key={index}
              sx={{
                mb: 2,
                p: 2,
                borderRadius: 2,
                border: "1px solid #E5E7EB",
                display: "flex",
                flexDirection: "column",
                gap: 0.5,
              }}
            >
              {/* Message */}
              <Typography fontWeight={500} fontSize={14} component="div">
                <ReactMarkdown rehypePlugins={[rehypeSanitize]}>
                  {item?.message || "No message"}
                </ReactMarkdown>
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Performed By: {item?.performedBy || "Unknown"}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Performed At: {formatLogDate(item?.performedAt) || "Unknown"}
              </Typography>
              {/* User + Time */}
              {/* <Box display="flex" justifyContent="space-between">
      <Typography variant="caption" color="text.secondary">
       Performed By: {item?.performedBy || "Unknown"}
      </Typography>
      <Typography variant="caption" color="text.secondary">
       Performed At: {formatLogDate(item?.performedAt) || "Unknown"}
      </Typography>

      <Typography variant="caption" color="text.secondary">
        {item?.createdAt
          ? new Date(item.createdAt).toLocaleString()
          : ""}
      </Typography>
    </Box> */}
            </Box>
          ))
        )}
      </Box>

      <Box>
        <Box
          sx={{
            position: "fixed",
            bottom: 0,
            borderTop: 0,
            boxShadow: "inset 0px 10px 15px -10px rgba(0,0,0,0.1)",
            height: "10%",
            width: {
              xs: "100vw",
              sm: 400,
            },

            p: 2,
            //  p: IsEdit?2:3,
            //  pl:IsEdit?8:0,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            bgcolor: "white", // Ensures content doesn't show behind it
          }}
        >
          <Button disabled></Button>

          <Box sx={{ display: "flex", gap: 1 }}>
            <Button
              onClick={(e) => {
                //to prevent the console warning(focus warning)
                (e.currentTarget as HTMLButtonElement).blur();
                onClose();
              }}
              sx={{ textTransform: "none", color: "black", p: 0.5 }}
            >
              Cancel
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

