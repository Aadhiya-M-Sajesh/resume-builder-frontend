import React, { useEffect, useState } from 'react'
import { getHistoryAPI } from '../services/allAPIs'
import { Box, Stack } from '@mui/material'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import { AiFillDelete } from "react-icons/ai";
import { deleteHistoryAPI } from '../services/allAPIs';

function History() {
 const[historyData,setHistoryData]=useState([]) 
const getHistory = async ()=>
{
  try{
    const response = await getHistoryAPI()
    console.log(response);
    setHistoryData(response.data)
    
  }
  catch(err){
    console.log(err);
    
  }
}

const deleteHistory = async (id) =>{
  try{
    const response = await deleteHistoryAPI(id)
    console.log(response);
    getHistory()
    alert("resume deleted successfully")
    
  }
  catch(err){
    console.log(err);
    
  }
}





console.log(historyData);


 useEffect(()=>{
  getHistory()
 },[])

  return (
    <div>
      
      <Stack direction='row' justifyContent={'space-evenly'} flexWrap={'wrap'}>
       
          {
            historyData.length>0?
            historyData.map((item,index)=>(
              <Box sx={{margin:5}}>
                <Stack direction='row' justifyContent={'space-between'} flexWrap={'wrap'}>
                  <Box>
                <p>Download at : {item.formatedData}</p>
                  </Box>
                  <Box>
                    <AiFillDelete onClick={()=>deleteHistory(item.id)} className='text-danger fs-4' />
                  </Box>
                </Stack>
             
              <Card sx={{ Width: 600,height:900,margin:10 }} key={index}>
      <CardActionArea>
        <CardMedia
          component="img"
          padding="30px"
          height="640"
          image={item.imgData}
          alt="green iguana"
        />
        
      </CardActionArea>
    </Card>
     </Box>

            )):"No history available"
          }
        
      </Stack>
    </div>
  )
}

export default History
