import {  Card } from "@mui/material"

type DataCardContainerProps={
    children:React.ReactNode
}


const DataCardContainer:React.FC<DataCardContainerProps>=({children})=>{
    return(
        <Card sx={{backgroundColor:'', border:0,width:'100%',padding:2,marginBottom:1.5,wordBreak:'break-word'}}>
            {children}   
        </Card>
    )
}



export default DataCardContainer