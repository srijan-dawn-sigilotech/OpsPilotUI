import { Box, Snackbar } from "@mui/material";
import React from "react";
import ReactMarkdown from "react-markdown";
import rehypeSanitize from "rehype-sanitize";

interface NotificationAppSnackbarProps {
  openSnackbar: boolean,
  onClose: () => void;
  icon: React.ElementType,
  backgroundcolor: string,
  messageSnackBar: string,
  autoHideDuration?: number,
  anchorOrigin?: {
    vertical: "top" | "bottom";
    horizontal: "left" | "center" | "right";
  },
  topOffset?: number,
}


export default function NotificationAppSnackbar({
  openSnackbar,
  icon: IconComponent,
  onClose,
  backgroundcolor,
  messageSnackBar,
  autoHideDuration = 5000,
  anchorOrigin = { vertical: "bottom", horizontal: "left" },
  topOffset = 24,
}: NotificationAppSnackbarProps) {
  const isTopRightNotification =
    anchorOrigin.vertical === "top" && anchorOrigin.horizontal === "right";

  return (
    <>
      <Snackbar
        open={openSnackbar}
        autoHideDuration={autoHideDuration}
        onClose={onClose}
        anchorOrigin={anchorOrigin}
        sx={{
          color: "white",
          ...(anchorOrigin.vertical === "top"
            ? {
              top: `${topOffset}px !important`,
            } : {}),
        }}
        message={
          <Box
            display="flex"
            alignItems="center"
            gap={1.5}
            sx={{
              color: isTopRightNotification ? "#1f2937" : "#ffffff",
              minWidth: { xs: 260, sm: 320 },
              pr: 0.5,
            }}
          >
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 28,
                height: 28,
                borderRadius: "10px",
                background: isTopRightNotification
                  ? "linear-gradient(180deg, #eff6ff 0%, #dbeafe 100%)"
                  : "rgba(255,255,255,0.18)",
                color: isTopRightNotification ? "#2563eb" : "#ffffff",
                boxShadow: isTopRightNotification
                  ? "inset 0 1px 0 rgba(255,255,255,0.8)"
                  : "inset 0 1px 0 rgba(255,255,255,0.18)",
                flexShrink: 0,
              }}
            >
              <IconComponent fontSize="small" />
            </Box>
            <Box
              component="span"
              sx={{
                display: "flex",
                alignItems: "center",
                fontSize: "0.95rem",
                lineHeight: 1.45,
                fontWeight: 500,
                letterSpacing: 0.1,
                color: isTopRightNotification ? "#1f2937" : "#ffffff",
              }}
            >
              <ReactMarkdown
                rehypePlugins={[rehypeSanitize]}
              >
                {messageSnackBar}
              </ReactMarkdown>
            </Box>
          </Box>
        }
        slotProps={{
          content: {
            sx: isTopRightNotification
              ? {
                backgroundColor: backgroundcolor,
                color: "#1f2937",
                border: "1px solid #60a5fa",
                borderRadius: "16px",
                boxShadow:
                  "0 18px 40px rgba(15, 23, 42, 0.18), 0 2px 6px rgba(37, 99, 235, 0.10)",
                backgroundImage:
                  "linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(248,250,252,0.98) 100%)",
                backdropFilter: "blur(6px)",
                padding: "10px 14px",
                borderLeftWidth: "4px",
                borderLeftStyle: "solid",
                borderLeftColor: "#2563eb",
                position: "relative",
                transform: "translateY(-1px)",
                "&::after": {
                  content: '""',
                  position: "absolute",
                  inset: "auto 14px 10px 14px",
                  height: "1px",
                  background:
                    "linear-gradient(90deg, rgba(37,99,235,0.25), rgba(37,99,235,0))",
                  pointerEvents: "none",
                },
              } : {
                backgroundColor: backgroundcolor,
                color: "#ffffff",
                border: "1px solid rgba(255,255,255,0.18)",
                borderRadius: "12px",
                boxShadow:
                  "0 10px 24px rgba(0, 0, 0, 0.18), 0 2px 6px rgba(0, 0, 0, 0.12)",
                padding: "10px 14px",
                borderLeftWidth: "6px",
                borderLeftStyle: "solid",
                borderLeftColor: backgroundcolor,
                "& .MuiSnackbarContent-message": {
                  padding: 0,
                  width: "100%",
                },
              },
          }
        }}
      />
    </>
  )
};
