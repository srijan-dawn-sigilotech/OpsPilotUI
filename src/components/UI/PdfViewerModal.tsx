import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
  Box,
  CircularProgress,
  Stack,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import DownloadIcon from "@mui/icons-material/Download";
import { useEffect, useState, useRef, useCallback } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  fileUrl?: string;
  token?: string;
};

export const PdfViewerModal = ({
  open,
  onClose,
  fileUrl,
  token,
}: Props) => {
  const [blobUrl, setBlobUrl] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState<string>("");
  const [fileName, setFileName] = useState<string>("file");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Image zoom state
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const start = useRef({ x: 0, y: 0 });

  // Fetch file
  const fetchFile = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch(fileUrl!, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error("Failed to load file");

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);

      const contentType = res.headers.get("content-type") || "";
      setMimeType(contentType);

      const disposition = res.headers.get("content-disposition");
      if (disposition) {
        const match = disposition.match(/filename="?(.+)"?/);
        if (match) setFileName(match[1]);
      }

      setBlobUrl(url);
    } catch (err) {
      console.error(err);
      setError("Failed to load file");
    } finally {
      setLoading(false);
    }
  };

  // Compute scale
  const computeScale = useCallback(() => {
    if (!containerRef.current || !imgRef.current) return null;

    const container = containerRef.current.getBoundingClientRect();
    const img = imgRef.current;

    const widthRatio = container.width / img.naturalWidth;
    const heightRatio = container.height / img.naturalHeight;

    return {
      contain: Math.min(widthRatio, heightRatio),
      fitWidth: widthRatio,
      fitHeight: heightRatio,
    };
  }, []);

  // Clamp drag
  // const clampPosition = useCallback(
  //   (x: number, y: number) => {
  //     if (!containerRef.current || !imgRef.current) return { x, y };

  //     const container = containerRef.current.getBoundingClientRect();
  //     const img = imgRef.current;

  //     const scaledWidth = img.naturalWidth * scale;
  //     const scaledHeight = img.naturalHeight * scale;

  //     const maxX = Math.max(0, (scaledWidth - container.width) / 2);
  //     const maxY = Math.max(0, (scaledHeight - container.height) / 2);

  //     return {
  //       x: Math.min(maxX, Math.max(-maxX, x)),
  //       y: Math.min(maxY, Math.max(-maxY, y)),
  //     };
  //   },
  //   [scale]
  // );

  // Initial fit
  useEffect(() => {
    if (!blobUrl) return;

    const timeout = setTimeout(() => {
      const scales = computeScale();
      if (!scales) return;

      setPosition({ x: 0, y: 0 });
      setZoomed(false);
    }, 50);

    return () => clearTimeout(timeout);
  }, [blobUrl, computeScale]);

  // Fetch trigger
  useEffect(() => {
    if (open && fileUrl) fetchFile();

    return () => {
      if (blobUrl) URL.revokeObjectURL(blobUrl);
    };
  }, [open, fileUrl]);

  // Toggle zoom
  const handleToggleZoom = () => {
    if (zoomed) {
      setScale(1);
      setPosition({ x: 0, y: 0 });
      setZoomed(false);
    } else {
      setScale(2.5); // natural zoom level
      setZoomed(true);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!zoomed) return;
    setIsDragging(true);
    start.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;

    setPosition({
      x: e.clientX - start.current.x,
      y: e.clientY - start.current.y,
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  // Download
  const handleDownload = () => {
    if (!blobUrl) return;
    const a = document.createElement("a");
    a.href = blobUrl;
    a.download = fileName;
    a.click();
  };

  const isImage = mimeType.startsWith("image/");
  const isPdf = mimeType.includes("pdf");
  const isVideo = mimeType.startsWith("video/");

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="lg">
      <DialogTitle>
        {fileName}

        <Stack direction="row" spacing={1} sx={{ float: "right" }}>
          <IconButton onClick={handleDownload}>
            <DownloadIcon />
          </IconButton>

          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Stack>
      </DialogTitle>

      <DialogContent
        sx={{
          height: "80vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "black",
        }}
      >
        {loading && <CircularProgress />}
        {error && <Typography color="error">{error}</Typography>}

        {blobUrl && isImage && (
          <Box
            onClick={handleToggleZoom}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            sx={{
              width: "100%",
              height: "100%",
              overflow: "hidden",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              cursor: zoomed ? (isDragging ? "grabbing" : "grab") : "zoom-in",
              backgroundColor: "black",
            }}
          >
            <Box
              component="img"
              src={blobUrl}
              draggable={false}
              sx={{
                maxWidth: "100%",
                maxHeight: "100%",
                objectFit: "contain",

                transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
                transformOrigin: "center center",

                transition: isDragging ? "none" : "transform 0.3s ease",

                userSelect: "none",
                pointerEvents: "none",
              }}
            />
          </Box>
        )}

        {blobUrl && isPdf && (
          <iframe
            src={blobUrl}
            style={{ width: "100%", height: "100%", border: "none" }}
          />
        )}

        {blobUrl && isVideo && (
          <video
            src={blobUrl}
            controls
            autoPlay
            style={{ width: "100%", height: "100%" }}
          />
        )}
      </DialogContent>
    </Dialog>
  );
};