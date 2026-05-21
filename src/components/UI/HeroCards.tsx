import { Box, Card, CardContent, Typography } from "@mui/material";
import React from "react";

interface HeroCardsProp {
  icon?: React.ElementType;
  title: string;
  colorIcon: string;
  bgColorIcon: string;
  iconPosition?: string;
  count?: number;
  description?: string;
  iconSize?: string;
  height?: string;
}

const HeroCards = ({
  icon: IconComponent,
  title,
  bgColorIcon,
  colorIcon,
  iconPosition,
  count,
  description,
  iconSize,
  height,
}: HeroCardsProp) => {
  const isTop = iconPosition === "top";

  return (
    <Card
      sx={{
        borderRadius: 3,
        boxShadow: 2,
        p: 1,
        transition: "0.2s",
        height: height || "150px",
        width: { xs: "100%", md: isTop ? "100%" : "100%" },
      }}
    >
      <CardContent>
        {/* <Box className="grid grid-rows-2 gap-4">
          
          <Box className="flex justify-between items-center">
            <Typography>{title}</Typography>

            <Box className="rounded-full h-8 w-8 flex justify-center items-center " sx={{backgroundColor:bgColorIcon}}>
              <IconComponent sx={{ fontSize: 18, color:colorIcon }} />
            </Box>
          </Box>

          <Box className="text-2xl font-bold">0</Box>

        </Box> */}
        <Box
          sx={{
            border: 0,
            borderColor: "divider",
            borderRadius: 2,
            p: 0,
            display: "flex",
            // Switch between horizontal row and vertical column
            flexDirection: isTop ? "column" : "row",
            justifyContent: isTop ? "center" : "space-between",
            alignItems: isTop ? "center" : "flex-start",
            textAlign: isTop ? "center" : "left",
            gap: 2,
          }}
        >
          {/* TEXT SECTION */}

          <Box sx={{ order: isTop ? 2 : 1 }}>
            <Typography sx={{ fontSize: isTop?{xs:"13px",sm:"18px",md:'18px'}:"18px" }} color="text.secondary">
              <Box > {title}</Box>
            </Typography>
            {description !== null ? (
              <Box
                sx={{
                  fontSize: "13px",
                  paddingRight: 2,
                  paddingLeft: 1,
                  paddingTop: 2,
                  maxHeight: "100px",
                  overflowY: "auto",
                  textAlign: "justify",
                  display: "-webkit-box",
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                  "&::-webkit-scrollbar": { width: "4px" },
                  "&::-webkit-scrollbar-thumb": {
                    backgroundColor: "#ccc",
                    borderRadius: "10px",
                  },
                }}
              >
                {description}
              </Box>
            ) : // <Typography
            //   variant="body1" color="text.secondary"
            //   sx={{ fontWeight: "", paddingTop: 2 }}
            // >
            //   {description}
            // </Typography>
            null}
            {count === null ? null : (
              <Typography
                variant="h4"
                sx={{ fontWeight: "bold", paddingTop: 2 }}
              >
                {count}
              </Typography>
            )}
          </Box>

          {/* ICON / IMAGE SECTION */}
          {IconComponent && (
            <Box
              sx={{
                border: 0,
                order: isTop ? 1 : 2,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: bgColorIcon,
                borderRadius: "20px",
                height: 35,
                width: 35,
              }}
            >
              <IconComponent
                sx={{
                  fontSize: iconSize,
                  color: colorIcon,
                  backgroundColor: { bgColorIcon },
                }}
              />
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default HeroCards;
