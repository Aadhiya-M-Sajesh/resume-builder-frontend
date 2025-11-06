import React, { useEffect, useState } from 'react'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { Button, Divider, Stack, Typography } from '@mui/material';
// import Link from '@mui/material';
import { FaGithub } from "react-icons/fa";
import Edit from './Edit';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf'
import Swal from 'sweetalert2';
import { addHistoryAPI } from '../services/allAPIs';
import { Link } from 'react-router-dom';



function Preview({formData}) {
  console.log(formData);
  
const [buttonStatus,setButtonStatus]=useState(false)

const {personalDetails,contactDetails,education,professionalDetails,skills,summary}=formData
//state for hold id
const[resumeId,setResumeId]=useState('')

const handlePdfDownload =async () =>{
  console.log("Download PDF clicked");
  //to get div content as pdf
  console.log(document.getElementById("result"));
  //to create canvas from the div
  //html2 canvas library to take a "screenshot" of a specific html element and convert it into an canvas element
  const canvas = await html2canvas(document.getElementById("result"),{scale:3})
  console.log(canvas);//it returns a promise
  //convert canvas to image using toDataURL
  const imgData = canvas.toDataURL('image/png');
  console.log(imgData);
  //pdf generation using jsPDF
  const pdf = new jsPDF ('p','mm','a4');
  //define width and heigt
  
  const pdfWidth=pdf.internal.pageSize.getWidth()
  const pdfHeight = (canvas.height * pdfWidth)/canvas.width
  //add image to pdf
  pdf.addImage(imgData,'PNG',0,0,pdfWidth,pdfHeight);
  //save the pdf
  pdf.save('resume.pdf')

const timezone = new Date()
console.log(timezone);

const formatedData = `${timezone.toLocaleDateString()} , ${timezone.toLocaleTimeString()}`
console.log(formatedData);







try{
  const response = await addHistoryAPI({...formData,formatedData,imgData})
  console.log(response);
  setResumeId(response.data.id)
  // console.log(setResumeId);
  
  if(response.status ===201){
    setButtonStatus(true)
    Swal.fire({
      title: "success",
      text : "Resume submitted",
      icon: "success",
      draggable: true
      })
  }
  else{
       console.log("Error"+err);
      Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "Something went wrong!",
      footer: '<a href="#">Why do I have this issue?</a>'
    })
    }
   }
   catch(err){
    console.log("Error"+err);
    Swal.fire({
    icon: "error",
    title: "Oops...",
    text: "Something went wrong!",
    footer: '<a href="#">Why do I have this issue?</a>'
  });
   }
  
}
const [updatedData,setUpdatedData]=useState({})
 
const handleUpdateData =async (data)=>{
  setUpdatedData(data)
}
useEffect(()=>{
  if(updatedData){
    setUpdatedData(updatedData)
  }
},[updatedData])




  return (
    <div>
      <Stack direction='row' justifyContent={'space-between'} flexWrap={'wrap'}>
        <Button variant='contained' onClick={handlePdfDownload}>Download</Button>
        {
          buttonStatus && <Stack direction='row' justifyContent={'space-between'} flexWrap={'wrap'}> 
            <Edit resumeId={resumeId} onUpdate={handleUpdateData}/>
        <Link to={'/history'}>
        <Button variant='contained' className='ms-4'>History</Button>
        </Link>
          </Stack>
        }
      </Stack>
       <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        '& > :not(style)': {
          m: 1,
          width: 650,
          height: 700,
        },
      }}
    >
      <Paper id="result" elevation={4} >
        <Typography variant='h4' align='center' marginTop={'20px'} component='h2'>
          {updatedData && updatedData?.personalDetails?.name ?updatedData.personalDetails.name:personalDetails.name?personalDetails.name:"FullName"}
          {/* {personalDetails.name!=""? personalDetails.name:"Full Name"} */}
        </Typography>
         <Typography variant='body1' align='center' marginTop={'20px'} component='h2'>
          {updatedData && updatedData?.personalDetails?.title ?updatedData.personalDetails.title:personalDetails.title?personalDetails.name:"Designation"}

          {/* {personalDetails.title!=""? personalDetails.title:"Designation"} */}

        </Typography>
        <Typography variant='body1' align='center' marginTop={'20px'} component='h2'>
        {updatedData && updatedData?.contactDetails?.phoneNumber ?updatedData.contactDetails.phoneNumber:contactDetails.phoneNumber?contactDetails.phoneNumber:"Contact Number"} 
    | {updatedData && updatedData?.contactDetails?.email ?updatedData.contactDetails.email:contactDetails.email?contactDetails.name:"Email"} |{updatedData && updatedData?.personalDetails?.location ?updatedData.personalDetails.location:personalDetails.location?personalDetails.location:"Location"}
        </Typography>
         <Typography variant='body1' align='center' marginTop={'20px'} component='h2'>
             <a href="">{contactDetails.github!=""? contactDetails.github:"Github"}</a>
           | <a href="">{contactDetails.linkedIn!=""? contactDetails.linkedIn:"LinkedIn"}</a> 
           | <a href="">{contactDetails.portfolio!=""? contactDetails.portfolio:"Portfolio"}</a>
        </Typography>
        <Divider>Summary</Divider>
        {formData.summary}
        <Divider>Education</Divider>
        <Typography variant='h5' align='center' marginTop={'20px'} component='h2'>
          {updatedData && updatedData?.education?.course ?updatedData.education.course:education.course?education.course:"Course"} 
          {/* {education.course!=""? education.course:"Course"} */}
        </Typography>
        <Typography variant='body1' align='center' marginTop={'20px'} component='h2'>
          {updatedData && updatedData?.education?.college ?updatedData.education.college:education.college?education.college:"College"} 
          {/* {education.college!=""? education.college:"College"} */}
         | {updatedData && updatedData?.education?.university?updatedData.education.university:education.university?education.university:"University"} 
 |{/*|           {education.university!=""? education.university:"University"} */}
 {updatedData && updatedData?.education?.year ?updatedData.education.year:education.year?education.year:"Year of passout"} 
 {/* |           {education.year!=""? education.year:"Year of passout"} */}

        </Typography>
         <Divider>Proffesional Experiance</Divider>
         <Typography variant='h5' align='center' marginTop={'20px'} component='h2'>
          {updatedData && updatedData?.professionalDetails?.jobtitle ?updatedData.professionalDetails.jobtitle:professionalDetails.jobtitle?professionalDetails.jobtitle:"Job Title"}

                    {/* {professionalDetails.jobtitle!=""? professionalDetails.jobtitle:"Job Title"} */}

          </Typography>
           <Typography variant='body1' align='center' marginTop={'20px'} component='h2'>
            {updatedData && updatedData?.professionalDetails?.company ?updatedData.professionalDetails.company:professionalDetails.company?professionalDetails.company:"Company"}
                              {/* {professionalDetails.company!=""? professionalDetails.company:"Company"} */}
             {updatedData && updatedData?.professionalDetails?.location ?updatedData.professionalDetails.location:professionalDetails.location?professionalDetails.location:"Location"}                  
{/* |                    {professionalDetails.location!=""? professionalDetails.location:"Location"} */}
 {updatedData && updatedData?.professionalDetails?.duration ?updatedData.professionalDetails.duration:professionalDetails.duration?professionalDetails.duration:"Duration"}
 {/* |                     {professionalDetails.duration!=""? professionalDetails.duration:"Duration"} */}

        </Typography>
         <Divider sx={{marginTop:'20px'}}>Skills</Divider>
         <Stack direction='row' justifyContent={'space-evenly'} flexWrap={'wrap'}>
{
                      skills.length>0?skills.map((skill,index)=>(
                        <Button variant='contained' key={index}>{skill}</Button>
                      )):"No Skills Added"
                    }
                    </Stack>
      </Paper>

    </Box>
    </div>
  )
}

export default Preview