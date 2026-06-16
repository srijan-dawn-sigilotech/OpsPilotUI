import { Box, IconButton, Divider, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ReactMarkdown from "react-markdown";
import rehypeSanitize from "rehype-sanitize";
import theme from "../../../../theme/Theme";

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
    <Box sx={{ p: 0 }}><Box
      sx={{
        position: "sticky",
        top: 0,
        zIndex: 10,
        bgcolor: "background.paper",
        pt: 2,
      }}
    >
      <Box
        sx={{
          px: 3,
          pb: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography sx={{ fontWeight: "bold" }}>
          Activity Log
        </Typography>

        <IconButton onClick={onClose} size="small">
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>
      <Divider />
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
                border: `1px solid ${theme.palette.secondary.contrastText}` ,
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
            </Box>
          ))
        )}
      </Box>
    </Box>
  );
}

