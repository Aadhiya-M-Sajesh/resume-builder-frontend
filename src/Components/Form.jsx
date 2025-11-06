import React, { useState } from 'react'
import FormSteps from './FormSteps'
import Preview from './Preview'
import { Stack } from '@mui/material'




function Form() {
  const[formData,setFormData]=useState({
    personalDetails:{
      name:"",
      title:'',
      location:''
    },
    contactDetails:{
      email:'',
      phoneNumber:'',
      github:'',
      linkedIn:'',
      portfolio:''
    },
    education:{
      course:'',
      college:'',
      university:'',
      year:''
    },
    professionalDetails:{
      jobtitle:'',
      company:'',
      location:'',
      duration:''
    },
    skills:[],
    summary:''
  })

  const [isFinished,setIsFinished]=useState(false)
  return (
    <div>
<Stack direction="row" spacing={2} sx={{justifyContent:'center',alignItems:'center',padding:'20px'}}>
  {isFinished?
  <Stack direction="row" spacing={2} sx={{justifyContent:'center',alignItems:'center',padding:'20px'}}>
    <Preview formData={formData}/></Stack>
    :
    <Stack direction="row" spacing={2} sx={{justifyContent:'center',alignItems:'center',padding:'20px'}}>
    <div><FormSteps formData={formData} setFormData={setFormData} isFinished={isFinished} setIsFinished={setIsFinished}/></div>
        <div><Preview formData={formData}/></div>
        </Stack>
    }
      </Stack>
    </div>
  )
}



export default Form