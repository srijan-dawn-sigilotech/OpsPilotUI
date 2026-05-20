// import { Box, Dialog, DialogContent, DialogTitle, IconButton, Typography } from "@mui/material";
// import { useEffect, useState } from "react";
// import { Document as ReactPdfDocument, Page, pdfjs } from "react-pdf";

// export const PdfViewerModal = ({ open, onClose, fileUrl, token }: Props) => {
//   const [fileData, setFileData] = useState<ArrayBuffer | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [numPages, setNumPages] = useState(0);
//   const [error, setError] = useState<string | null>(null); // 👈 1. Add error state

//   // ✅ Fetch with proper response validation
//   useEffect(() => {
//     if (!fileUrl || !open) return;

//     const fetchPdf = async () => {
//       try {
//         setLoading(true);
//         setError(null); // Clear previous errors
//         setFileData(null);

//         const res = await fetch(fileUrl, {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         // 👈 2. Crucial Check: If server returns 401, 404, or 500, throw an error
//         if (!res.ok) {
//           throw new Error(`HTTP error! status: ${res.status}`);
//         }

//         const buffer = await res.arrayBuffer();
//         setFileData(buffer);
//       } catch (err) {
//         console.error("PDF load error", err);
//         setError("Failed to fetch or authenticate the PDF file.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchPdf();
//   }, [fileUrl, token, open]);

//   return (
//     <Dialog open={open} onClose={onClose} fullWidth maxWidth="lg">
//       <DialogTitle sx={{ display: "flex", justifyContent: "space-between" }}>
//         PDF Preview
//         <IconButton onClick={onClose}>
//           {/* <CloseIcon /> */}
//         </IconButton>
//       </DialogTitle>

//       <DialogContent dividers sx={{ height: "80vh", overflow: "auto" }}>
//         {loading && (
//           <Box display="flex" justifyContent="center" mt={5}>
//             {/* <CircularProgress /> */}
//           </Box>
//         )}

//         {/* 👈 3. Display customized clean error state if download fails */}
//         {!loading && error && (
//           <Typography align="center" color="error" mt={5}>
//             {error} (Check if your token is valid or expired)
//           </Typography>
//         )}

//         {!loading && !fileData && !error && (
//           <Typography align="center" mt={5}>No PDF available</Typography>
//         )}

//        {!loading && fileData && !error && (
//   <ReactPdfDocument
//     file={{ data: fileData }}
//     onLoadSuccess={({ numPages }) => setNumPages(numPages)}
//     onLoadError={(err) => console.error("React-pdf parse error:", err)}
//   >
//     {Array.from(new Array(numPages), (_, index) => (
//       <Page key={index} pageNumber={index + 1} width={800} />
//     ))}
//   </ReactPdfDocument>
// )}
//       </DialogContent>
//     </Dialog>
//   );
// };
import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";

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
  const [pdfBlobUrl, setPdfBlobUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPdf = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch(fileUrl!, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/pdf",
        },
      });

      if (!res.ok) throw new Error("Failed to load PDF");

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);

      setPdfBlobUrl(url);
    } catch (err) {
      console.error(err);
      setError("Failed to load PDF");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open && fileUrl) {
      fetchPdf();
    }

    return () => {
      if (pdfBlobUrl) URL.revokeObjectURL(pdfBlobUrl);
    };
  }, [open, fileUrl]);

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="lg" sx={{ '& .MuiDialog-paper': { overflowY: 'hidden' } }}>
      <DialogTitle height={60}>
        Attachment File
        <IconButton onClick={onClose} sx={{ float: "right", height:30 }}>
          ✕
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ height:'80vh', display:'flex', justifyContent:'center', alignItems:'center'}}>
        {loading && <Typography>Loading...</Typography>}
        {error && <Typography color="error">{error}</Typography>}

        {pdfBlobUrl && (
          <iframe 
            src={`${pdfBlobUrl}#zoom=page-width`}
            style={{
              display:'flex',
              justifyContent:'center',
              alignItems:'center',
              width: "100%",
              height: "100%",
              border: "none",
            }}
          />
        )}
      </DialogContent>
    </Dialog>
  );
};
