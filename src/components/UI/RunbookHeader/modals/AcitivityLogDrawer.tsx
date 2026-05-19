import { Box, Divider, IconButton, Typography } from "@mui/material";
import ReactMarkdown from 'react-markdown';
import rehypeSanitize from 'rehype-sanitize';
import CloseIcon from "@mui/icons-material/Close";

type Props = {
  data: any[];
  onClose: () => void;
};
  const formatLogDate = (isoString:any) => {
    if (!isoString) return "Unknown";
    const dateObj = new Date(isoString);
    // Returns format: "2026-05-18 11:37 AM"
    return `${dateObj.toLocaleDateString('en-CA')} ${dateObj.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`;
  };

export default function ActivitylogDrawer({ data, onClose }: Props) {
  return (
    <Box sx={{p:0}}>

<Box
  sx={{
    p: 1,
    pt: 2,
    pl: 3,
    position: "sticky",
    top: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "white",
    zIndex: 1,
  }}
>
  <Typography sx={{ fontWeight: "bold" }}>
    Activity Log
  </Typography>

  <IconButton onClick={onClose} size="small" sx={{ mr: 1 }}>
    <CloseIcon fontSize="small" />
  </IconButton>
</Box>
     <Divider sx={{ my: 2 }} />
    <Box sx={{p:2}}>
      {data.length === 0 ? (
        <Typography>No activity found</Typography>
      ):( data.map((item, index) => (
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

    {/* User + Time */}
    <Box display="flex" justifyContent="space-between">
      <Typography variant="caption" color="text.secondary">
       Performed By: {item?.performedBy || "Unknown"}
      </Typography>
    </Box>
    <Box display="flex" justifyContent="space-between">
      <Typography variant="caption" color="text.secondary">
       Performed At: {formatLogDate(item?.performedAt) || "Unknown"}
      </Typography>
    </Box>
  </Box>
)))}
      </Box>
    </Box>
  );
}