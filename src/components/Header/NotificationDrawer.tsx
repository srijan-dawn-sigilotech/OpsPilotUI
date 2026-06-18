import { Box, Drawer, Typography, IconButton, Tabs, Tab, Checkbox, Paper, Skeleton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ReactMarkdown from "react-markdown";
import rehypeSanitize from "rehype-sanitize";
import {
  useNotifications,
  useSyncNotifications,
} from "../../hooks/notifications/useNotifications";
import { useEffect, useRef, useState, type UIEvent } from "react";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import DeleteSweepIcon from "@mui/icons-material/DeleteSweep";
import {
  useDeleteAllNotifications,
  useReadAllNotifications,
  useReadOneNotification,
} from "../../hooks/notifications/useNotificationMutation";
import theme from "../../theme/Theme";

type NotificationDrawerType = {
  open: boolean;
  onClose: () => void;
};

type NotificationItem = {
  nr_id: string;
  message: string;
};

type NotificationResponse = {
  items?: NotificationItem[];
  nextCursor?: number | null;
  counts?: {
    unread?: number;
    read?: number;
  };
};

const NotificationDrawer = ({ open, onClose }: NotificationDrawerType) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [isRead, setIsRead] = useState<boolean>(false);
  const [cursor, setCursor] = useState<number | null>(null);
  const [nextCursor, setNextCursor] = useState<number | null>(null);
  const [totalCount, setTotalCount] = useState(0);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const loaderRef = useRef<HTMLDivElement | null>(null);
  const loadingMoreRef = useRef(false);
  const { mutateAsync: readAll } = useReadAllNotifications();
  const { mutateAsync: deleteAll } = useDeleteAllNotifications();
  const { mutateAsync: readOne } = useReadOneNotification();
  const { refetch: syncNotifications } = useSyncNotifications(false);
  const { data, isLoading, refetch: refetchNotifications } = useNotifications({ isRead, cursor }, open);
  const hasSelection = selectedIds.length > 0;

  useEffect(() => {
    if (!open) return;

    setCursor(null);
    setNextCursor(null);
    setTotalCount(0);
    setNotifications([]);
    setSelectedIds([]);
    setHasMore(true);
    loadingMoreRef.current = false;
    setLoadingMore(false);
  }, [open, isRead]);

  useEffect(() => {
    if (!open || !data) return;

    const notificationData = data as NotificationResponse;
    const items = notificationData.items ?? [];

    setNotifications((prev) => {
      if (cursor === null) return items;
      return [...prev, ...items];
    });

    setNextCursor(notificationData.nextCursor ?? null);
    setTotalCount(
      isRead
        ? (notificationData.counts?.read ?? items.length)
        : (notificationData.counts?.unread ?? items.length),
    );

    if (!notificationData.nextCursor || items.length === 0) {
      setHasMore(false);
    }

    loadingMoreRef.current = false;
    setLoadingMore(false);
  }, [open, data, cursor, isRead]);

  useEffect(() => {
    if (!open) return;

    const syncLatest = async () => {
      try {
        await refetchNotifications();
        await syncNotifications();
        await refetchNotifications();
      } catch (e) {
        console.error("Sync failed", e);
      }
    };

    syncLatest();

    const interval = setInterval(syncLatest, 10000);

    return () => clearInterval(interval);
  }, [open, refetchNotifications, syncNotifications]);

  const loadNextPage = () => {
    if (loadingMoreRef.current || !hasMore || nextCursor === null) return;

    loadingMoreRef.current = true;
    setLoadingMore(true);
    const cursorToLoad = nextCursor;
    setTimeout(() => {
      setCursor(cursorToLoad);
    }, 1000);
  };

  const handleScroll = (event: UIEvent<HTMLDivElement>) => {
    const target = event.currentTarget;
    const distanceFromBottom =
      target.scrollHeight - target.scrollTop - target.clientHeight;

    if (distanceFromBottom <= 120) loadNextPage();
  };

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    const loader = loaderRef.current;

    if (!open || !scrollContainer || !loader || !hasMore) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          loadNextPage();
        }
      },
      {
        root: scrollContainer,
        rootMargin: "100px",
        threshold: 0.1,
      },
    );

    observer.observe(loader);

    return () => observer.disconnect();
  }, [hasMore, notifications.length, open]);

  const handleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleSelectAll = () => {
    if (selectedIds.length === notifications.length) {
      setSelectedIds([]);
      return;
    }

    setSelectedIds(notifications.map((item) => item.nr_id));
  };

  const handleMarkedAllRead = async () => {
    try {
      await readAll(undefined);
      setSelectedIds([]);
      setIsRead(true);
      await syncNotifications();
      await refetchNotifications();
    } catch (error) {
      console.error("Mark all notifications read failed", error);
    }
  };

  const handleMarkedOneRead = async (id: number) => {
    try {
      await readOne(Number(id));

      setSelectedIds([]);

      if (!isRead) {
        const idText = String(id);
        setNotifications((prev) =>
          prev.filter((item) => String(item.nr_id) !== idText),
        );
        setTotalCount((prev) => Math.max(prev - 1, 0));
      }

      await syncNotifications();
      await refetchNotifications();
    } catch (e) {
      console.error("Mark notification read failed", e);
    }
  };

  const handleDeleteAll = async () => {
    try {
      await deleteAll(undefined);
      setSelectedIds([]);
      setIsRead(true);
      await Promise.all([
       syncNotifications(),
       refetchNotifications()
      ]);
    } catch (error) {
      console.error("Delete all notifications failed", error);
    }
  };

  const isAllSelected =
    notifications.length > 0 && selectedIds.length === notifications.length;

  return (
    <Box sx={{ paddingTop: "74px" }}>
      <Drawer
        anchor="right"
        open={open}
        onClose={onClose}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          "& .MuiDrawer-paper": {
            border: 0,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            height: "100vh",
            overflow: "hidden",
            width: { xs: 360, sm: 360, md: 460, lg: 460 },
            padding: 2,
            //paddingTop: { xs: "8%", md: "8%", lg: "5%" },
            backgroundColor: theme.palette.secondary.light,
          },
        }}
      >
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mt={2}
        >
          <Typography variant="h6">Notifications</Typography>

          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>

        <Box
          sx={{
            width: "100%",
            borderBottom: 1,
            borderColor: "divider",
            marginBottom: 2,
          }}
        >
          <Tabs
            value={isRead ? 0 : 1}
            onChange={(_, val) => setIsRead(val === 0)}
            aria-label="settings tabs"
            sx={{
              "& .MuiTab-root": {
                textTransform: "none",
                fontWeight: "bold",
                minHeight: 48,
              },
            }}
          >
            <Tab label="Seen" sx={{ width: "50%" }} />
            <Tab label="Unseen" sx={{ width: "50%" }} />
          </Tabs>
        </Box>

        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          {notifications.length > 0 ? (
            <Box sx={{ m: 1, border: 0 }}>
              <Checkbox checked={isAllSelected} onChange={handleSelectAll} />
              Select All ({totalCount})
            </Box>
          ) : null}

          <Box sx={{ display: "flex" }}>
            {hasSelection && (
              <Box
                sx={{
                  m: 1,
                  border: 0,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  transition: "color 0.2s",
                  fontSize: "15px",
                  // "&:hover": {
                  //   color: "black",
                  // },
                }}
                onClick={isRead ? handleDeleteAll : handleMarkedAllRead}
              >
                {isRead ? <DeleteSweepIcon /> : <DoneAllIcon />}
                &nbsp;
                {isRead ? "Delete All" : "Mark all as read"}
              </Box>
            )}
          </Box>
        </Box>

        <Box
          sx={{ flex: 1, minHeight: 0, overflowY: "auto" }}
          ref={scrollContainerRef}
          onScroll={handleScroll}
        >
          {isLoading && cursor === null ? (
            <Typography>Loading...</Typography>
          ) : notifications.length ? (
            <>
              {notifications.map((item, index) => (
                <Paper
                  key={`${item.nr_id}-${index}`}
                  sx={{
                    border: 2,
                    display: "flex",
                    m: 1,
                    p: 1,
                    borderRadius: 2,
                    borderColor: theme.palette.primary.contrastText,
                    backgroundColor: theme.palette.primary.contrastText,
                    "&:hover": {
                      backgroundColor: theme.palette.primary.contrastText,
                      border: 2,
                      borderColor: theme.palette.primary.contrastText,
                      cursor: "pointer",
                    },
                  }}
                  onClick={() => {
                    if (!isRead) handleMarkedOneRead(Number(item.nr_id));
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {isAllSelected ? (
                      <Checkbox
                        checked={selectedIds.includes(item.nr_id)}
                        onClick={(event) => event.stopPropagation()}
                        onChange={() => handleSelect(item.nr_id)}
                      />
                    ) : null}
                  </Box>

                  <Box sx={{ ml: 1 }}>
                    <Typography sx={{ color: theme.palette.secondary.dark }}>
                      <ReactMarkdown rehypePlugins={[rehypeSanitize]}>
                        {item.message}
                      </ReactMarkdown>
                    </Typography>
                  </Box>
                </Paper>
              ))}

              {hasMore && (
                <Box ref={loaderRef} textAlign="center" p={2}>
                  {loadingMore
                    ? [...Array(3)].map((_, index) => (
                      <Skeleton
                        key={index}
                        variant="rectangular"
                        height={60}
                        sx={{ m: 1, borderRadius: 2 }}
                      />
                    ))
                    : null}
                </Box>
              )}
            </>
          ) : (
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                height: "100%",
                justifyContent: "center",
              }}
            >
              <Typography sx={{ fontWeight: "bold" }}>
                You're all caught up!
              </Typography>
              <Typography color="text.secondary">
                You have no new notifications
              </Typography>
            </Box>
          )}
        </Box>
      </Drawer>
    </Box>
  );
};

export default NotificationDrawer;
