import { useEffect, useState } from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import Button from "@mui/material/Button";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import CancelIcon from "@mui/icons-material/Cancel";

import NotificationAppSnackbar from "../UI/NotificationAppSnackbar";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/AuthStore";
import { ROUTES } from "../../routes/Routes";

type ToastType = "success" | "warning" | "error";
type ToastPayload = { type: ToastType; message: string };

type Listener = (payload: ToastPayload) => void;
const snackbarListeners = new Set<Listener>();

export const showAuthSnackbar = (type: ToastType, message: string) => {
  snackbarListeners.forEach((listener) => listener({ type, message }));
};

const toastConfig = {
  success: {
    icon: CheckCircleOutlineIcon,
    backgroundcolor: "rgba(46, 125, 50, 0.95)",
  },
  warning: {
    icon: WarningAmberIcon,
    backgroundcolor: "rgba(245, 124, 0, 0.95)",
  },
  error: {
    icon: CancelIcon,
    backgroundcolor: "rgba(211, 47, 47, 0.95)",
  },
} as const;

export default function AuthFeedback() {
  const token = useAuthStore((state) => state.token);
  const tokenExpiresAt = useAuthStore((state) => state.tokenExpiresAt);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const [toastOpen, setToastOpen] = useState(false);
  const [toastType, setToastType] = useState<ToastType>("success");
  const [toastMessage, setToastMessage] = useState("");
  const [sessionExpiredOpen, setSessionExpiredOpen] = useState(false);

  const handleSnackbar = (payload: ToastPayload) => {
    setToastType(payload.type);
    setToastMessage(payload.message);
    setToastOpen(true);
  };

  const scheduleSessionExpiry = () => {
    if (!token || !tokenExpiresAt) return undefined;
    const now = Date.now();
    if (tokenExpiresAt <= now) {
      setSessionExpiredOpen(true);
      return undefined;
    }

    const timeoutMs = tokenExpiresAt - now;
    const timeoutId = window.setTimeout(() => {
      setSessionExpiredOpen(true);
    }, timeoutMs);

    return () => window.clearTimeout(timeoutId);
  };

  useEffect(() => {
    snackbarListeners.add(handleSnackbar);
    return () => {
      snackbarListeners.delete(handleSnackbar);
    };
  }, []);

  useEffect(() => {
    const cleanup = scheduleSessionExpiry();
    return cleanup;
  }, [token, tokenExpiresAt]);

  const handleSessionExpiredOk = () => {
    setSessionExpiredOpen(false);
    logout();
    showAuthSnackbar("warning", "Session expired. Please log in again.");
    navigate(ROUTES.login, { replace: true });
  };

  const config = toastConfig[toastType];

  return (
    <>
      <NotificationAppSnackbar
        openSnackbar={toastOpen}
        onClose={() => setToastOpen(false)}
        messageSnackBar={toastMessage}
        backgroundcolor={config.backgroundcolor}
        icon={config.icon}
      />
      <Dialog
        open={sessionExpiredOpen}
        onClose={handleSessionExpiredOk}
        aria-labelledby="session-expired-title"
      >
        <DialogTitle id="session-expired-title">Session Expired</DialogTitle>
        <DialogContent>Your session has expired. Please log in again to continue.</DialogContent>
        <DialogActions>
          <Button onClick={handleSessionExpiredOk} variant="contained">
            OK
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
