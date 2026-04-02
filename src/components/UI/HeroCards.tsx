import { Box, Card, CardContent, Typography } from '@mui/material'
import React from 'react'

interface HeroCardsProp{
    icon: React.ElementType
    title: string
    colorIcon: string
    bgColorIcon:string
}

const HeroCards = ({ icon: IconComponent, title,bgColorIcon, colorIcon }: HeroCardsProp) => {
  return (
    <Card
      sx={{
        borderRadius: 3,
        boxShadow: 2,
        p: 1,
        transition: "0.2s",
        height: 120,
        width: {xs: "100%", md: "33%"}
      }}
    >
      <CardContent>
        <Box className="grid grid-rows-2 gap-4">
          
          <Box className="flex justify-between items-center">
            <Typography>{title}</Typography>

            <Box className="rounded-full h-8 w-8 flex justify-center items-center " sx={{backgroundColor:bgColorIcon}}>
              <IconComponent sx={{ fontSize: 18, color:colorIcon }} />
            </Box>
          </Box>

          <Box className="text-2xl font-bold">0</Box>

        </Box>
      </CardContent>
    </Card>
  )
}

export default HeroCards