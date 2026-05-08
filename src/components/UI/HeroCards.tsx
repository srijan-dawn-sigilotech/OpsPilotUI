import { Box, Card, CardContent, Icon, Stack, Typography } from "@mui/material";
import React from "react";

interface HeroCardsProp {
  icon: React.ElementType;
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
        width: { xs: "100%", md: isTop ? "100%" : "33%" },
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
            <Typography sx={{fontSize:'18px'}} color="text.secondary">
              <Box> {title}</Box>
            </Typography>
            {description!==null?
              <Typography
                variant="body1" color="text.secondary"
                sx={{ fontWeight: "", paddingTop: 2 }}
              >
                {description}
              </Typography>:null
            }
            {count === null ? (
              null
            ) : (
              <Typography
                variant="h4"
                sx={{ fontWeight: "bold", paddingTop: 2 }}
              >
                {count}
              </Typography>
            )}
          </Box>

          {/* ICON / IMAGE SECTION */}
          <Box
            sx={{
              border: 0,
              order: isTop ? 1 : 2, // Moves to top if isTop is true
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              backgroundColor:bgColorIcon,
              borderRadius:"20px",
              height:35,
              width:35
            }}
          >
            <IconComponent sx={{ fontSize: iconSize, color: colorIcon,backgroundColor:{bgColorIcon} }} />
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default HeroCards;
