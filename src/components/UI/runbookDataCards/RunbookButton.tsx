import { Button } from "@mui/material"
import React from "react"

type ActionButtonProp = {
    title: string,
    starticon?: React.ReactNode,
    endicon?: React.ReactNode,
    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void
}
export const RunbookButton = ({ title, starticon, endicon, onClick }: ActionButtonProp) => {
    return (
        <Button variant="outlined"
            startIcon={starticon}
            endIcon={endicon}
            onClick={onClick}
            sx={{
                paddingLeft: 2, paddingRight: 2, textTransform: "none", fontSize: "13px", color: "black", borderColor: "grey.300", wordBreak: 'normal',
                "& .MuiButton-startIcon": {
                    color: "white",
                    backgroundColor: "green",
                    borderRadius: '20px'
                },
                "& .MuiButton-endIcon": {
                    color: "black",
                    border: 0,
                    paddingBottom: 0.2,
                    borderRadius: '20px'
                }
            }}>{title}</Button>
    )
}