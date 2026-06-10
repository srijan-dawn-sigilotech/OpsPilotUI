import { Avatar, Backdrop, Box, Chip, Fab, IconButton, Paper, Slide, TextField, Typography } from "@mui/material";
import { useEffect, useRef, useState } from "react";
import SmartToyOutlinedIcon from "@mui/icons-material/SmartToyOutlined";
import CloseIcon from "@mui/icons-material/Close";
import SendIcon from "@mui/icons-material/Send";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import { getAIResponse } from "../../services/AI-chatbot";
import { useChatStore } from "../../store/RunbookChatbotStore";

export const RunbookAIChat = ({ runbookId }: { runbookId: number }) => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [isThinking, setIsThinking] = useState(false);

  const initializeChat = useChatStore(
    (state) => state.initializeChat,
  );
  const messages = useChatStore(
    (state) => state.runbookChats[runbookId] || [],
  );
  const addMessage = useChatStore(
    (state) => state.addMessage,
  );
  useEffect(() => {
    initializeChat(runbookId);
  }, [runbookId, initializeChat]);

  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    scrollRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isThinking]);

  const suggestions = [
    "Review this runbook",
    "Summarize this runbook",
    "List blocked tasks",
    "Show task dependencies",
    "Explain current status",
  ];

  const sendMessage = async (text: string) => {
    const trimmedMessage = text.trim();
    if (!trimmedMessage || isThinking) return;

    addMessage(runbookId, {
      role: 'user',
      content: trimmedMessage,
    });

    setMessage("");
    setIsThinking(true);

    try {
      const response = await getAIResponse(
        trimmedMessage,
        runbookId
      );

      const aiResponse =
        response?.data?.message ??
        response?.data?.response ??
        response?.data?.data ??
        "No response received.";

      addMessage(runbookId, {
        role: 'assistant',
        content: aiResponse,
      });
    } catch (error: any) {
      console.error(
        "Failed to get AI response:",
        error
      );

      addMessage(runbookId, {
        role: "assistant",
        content: "Sorry, I couldn't process your request right now. Please try again.",
      });
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <>
      {!open && (
        <Fab
          onClick={() => setOpen(true)}
          sx={{
            position: "fixed",
            bottom: {
              xs: 16,
              md: 24,
            },
            right: {
              xs: 16,
              md: 24,
            },

            width: 68,
            height: 68,

            zIndex: 2000,

            background:
              "linear-gradient(135deg,#4F46E5,#7C3AED)",

            boxShadow:
              "0 15px 40px rgba(79,70,229,.35)",

            "&:hover": {
              transform: "translateY(-3px)",
            },

            transition: ".25s",
          }}
        >
          <SmartToyOutlinedIcon
            sx={{
              color: "#fff",
              fontSize: 32,
            }}
          />
        </Fab>
      )}

      {open && (
        <Backdrop
          open={open}
          invisible
          sx={{ zIndex: 1999 }}
          onClick={() => setOpen(false)}
        />
      )}

      <Slide
        direction="up"
        in={open}
        mountOnEnter
        unmountOnExit
        timeout={400}
      >
        <Paper
          elevation={20}
          sx={{
            position: "fixed",

            right: {
              xs: 0,
              sm: 24,
            },

            bottom: {
              xs: 0,
              sm: 24,
            },

            width: {
              xs: "100%",
              sm: 420,
              md: 450,
            },

            height: {
              xs: "100%",
              sm: 700,
            },

            zIndex: 2000,

            borderRadius: {
              xs: 0,
              sm: 4,
            },

            overflow: "hidden",

            display: "flex",
            flexDirection: "column",
          }}
        >
          <Box
            sx={{
              p: 2,
              color: "#fff",

              background:
                "linear-gradient(135deg,#4F46E5,#7C3AED)",

              display: "flex",
              justifyContent:
                "space-between",

              alignItems: "center",
            }}
          >
            <Box
              display="flex"
              alignItems="center"
              gap={1.5}
            >
              <Avatar
                sx={{
                  bgcolor:
                    "rgba(255,255,255,.2)",
                }}
              >
                <AutoAwesomeIcon />
              </Avatar>

              <Box>
                <Typography
                  fontWeight={700}
                >
                  Riyaso AI
                </Typography>

                <Typography
                  variant="caption"
                >
                  Runbook Assistant
                </Typography>
              </Box>
            </Box>

            <IconButton
              onClick={() =>
                setOpen(false)
              }
              sx={{
                color: "#fff",
              }}
            >
              <CloseIcon />
            </IconButton>
          </Box>

          <Box
            sx={{
              p: 1.5,
              borderBottom:
                "1px solid #eee",

              display: "flex",
              flexWrap: "wrap",
              gap: 1,
            }}
          >
            {suggestions.map(
              (suggestion) => (
                <Chip
                  key={suggestion}
                  label={suggestion}
                  clickable
                  onClick={() =>
                    sendMessage(
                      suggestion
                    )
                  }
                  size="small"
                />
              )
            )}
          </Box>

          <Box
            sx={{
              flex: 1,
              overflowY: "auto",

              background:
                "#F8FAFC",

              p: 2,

              display: "flex",
              flexDirection: "column",

              gap: 2,
            }}
          >
            {messages.map(
              (msg, index) => (
                <Box
                  key={index}
                  sx={{
                    display: "flex",

                    justifyContent:
                      msg.role ===
                        "user"
                        ? "flex-end"
                        : "flex-start",
                  }}
                >
                  <Box
                    sx={{
                      maxWidth: "80%",

                      px: 2,
                      py: 1.5,

                      borderRadius: 3,

                      background:
                        msg.role ===
                          "user"
                          ? "#4F46E5"
                          : "#fff",

                      color:
                        msg.role ===
                          "user"
                          ? "#fff"
                          : "#111",

                      border:
                        msg.role ===
                          "assistant"
                          ? "1px solid #E5E7EB"
                          : undefined,
                    }}
                  >
                    {msg.content}
                  </Box>
                </Box>
              )
            )}

            {isThinking && (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 1.5,
                }}
              >
                <Avatar
                  sx={{
                    width: 32,
                    height: 32,
                    bgcolor: "#EEF2FF",
                    color: "#4F46E5",
                  }}
                >
                  <SmartToyOutlinedIcon fontSize="small" />
                </Avatar>

                <Box
                  sx={{
                    px: 2,
                    py: 1.5,
                    bgcolor: "#fff",
                    border: "1px solid #E5E7EB",
                    borderRadius: 3,
                    boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                    display: "flex",
                    alignItems: "center",
                    gap: 0.5,
                    minWidth: 70,
                  }}
                >
                  {[0, 1, 2].map((dot) => (
                    <Box
                      key={dot}
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        bgcolor: "#6366F1",
                        animation: "typingDots 1.4s infinite ease-in-out",
                        animationDelay: `${dot * 0.2}s`,
                      }}
                    />
                  ))}

                  <Box
                    sx={{
                      "@keyframes typingDots": {
                        "0%, 80%, 100%": {
                          transform: "scale(0.5)",
                          opacity: 0.4,
                        },
                        "40%": {
                          transform: "scale(1)",
                          opacity: 1,
                        },
                      },
                    }}
                  />
                </Box>
              </Box>
            )}

            <div ref={scrollRef} />
          </Box>

          <Box
            sx={{
              p: 2,

              borderTop:
                "1px solid #E5E7EB",

              display: "flex",

              gap: 1,
            }}
          >
            <TextField
              fullWidth
              size="small"
              disabled={isThinking}
              placeholder="Ask about this runbook..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (
                  e.key === "Enter" &&
                  !e.shiftKey
                ) {
                  e.preventDefault();
                  sendMessage(message);
                }
              }}
            />

            <IconButton
              color="primary"
              disabled={
                isThinking ||
                !message.trim()
              }
              onClick={() =>
                sendMessage(message)
              }
            >
              <SendIcon />
            </IconButton>
          </Box>
        </Paper>
      </Slide>
    </>
  );
};
