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
            alignItems="flex-start"
            gap={1.5}
            sx={{
              color: "#1f2937",
              minWidth: { xs: 260, sm: 320 },
              pr: 0.5,
            }}
          >
            <Box
              sx={{
                mt: "2px",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 28,
                height: 28,
                borderRadius: "10px",
                background: "linear-gradient(180deg, #eff6ff 0%, #dbeafe 100%)",
                color: "#2563eb",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8)",
                flexShrink: 0,
              }}
            >
              <IconComponent fontSize="small" />
            </Box>
            <Box
              component="span"
              sx={{
                fontSize: "0.95rem",
                lineHeight: 1.45,
                fontWeight: 500,
                letterSpacing: 0.1,
                color: "#1f2937",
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
            sx: {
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
            },
          }
        }}
      />
    </>
  )
};
