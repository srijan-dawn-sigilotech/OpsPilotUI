import {
  Dialog,
  DialogContent,
  DialogActions,
  IconButton,
  Typography,
  Box,
  Button,
  Divider,
  type BoxProps,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import React from "react";
import theme from "../../theme/Theme";

type CommonFormModalProps = {
  open: boolean;
  title: string;
  onClose: () => void;
  onSubmit?: () => void;
  children: React.ReactNode;

  // optional
  isLoading?: boolean;
  width?: BoxProps['width']
  hideFooter?: boolean;

  // form behavior
  isDisabled?: boolean;
  isEdit?: boolean;

  okText?: string;
  cancelText?: string;
};

const CommonFormModal: React.FC<CommonFormModalProps> = ({
  open,
  title,
  onClose,
  onSubmit,
  children,
  isLoading = false,
  width = 600,
  hideFooter = false,
  isDisabled = false,
  isEdit = false,
  okText = "Save",
  cancelText = "Cancel",
}) => {
  const isButtonDisabled = isLoading || isDisabled;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={false}
      PaperProps={{
        sx: {
          width: width,
          borderRadius: "12px",
          overflow: "hidden",
        },
      }}
    >
      <Box
        sx={{
          background: theme.palette.primary.main,
          color: theme.palette.primary.contrastText,
          px: 2,
          py: 1.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography variant="subtitle1" fontWeight={600}>
          {title}
        </Typography>

        <IconButton size="small" onClick={onClose} sx={{ color:  theme.palette.primary.contrastText }}>
          <CloseIcon />
        </IconButton>
      </Box>

      {/* 🔥 Content */}
      <DialogContent
        dividers
        sx={{
          p: 2,
          maxHeight: "65vh",
          overflowY: "auto",
        }}
      >
        {children}
      </DialogContent>

      {!hideFooter && (
        <>
          <Divider />
          <DialogActions sx={{ px: 2, py: 1.5 }}>
            {cancelText && <Button
              onClick={onClose}
              disabled={isLoading}
              variant="outlined"
            >
              {cancelText}
            </Button>}

            {onSubmit && (
              <Button
                variant="contained"
                onClick={onSubmit}
                disabled={isButtonDisabled}
                loading={isLoading}
                loadingPosition="start"
              >
                {isLoading ? (
                  `${okText}`
                ) : isEdit ? (
                  "Update"
                ) : (
                  okText
                )}
              </Button>
            )}
          </DialogActions>
        </>
      )}
    </Dialog>
  );
};

export default CommonFormModal;