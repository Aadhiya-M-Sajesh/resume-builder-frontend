import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography'
import { addResumeAPI } from '../services/allAPIs';
import Swal from 'sweetalert2';
const steps = ['Basic information', 'Contact details', 'Education deatils','Work experiance','Skills','Review'];



// import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { Stack } from '@mui/material';
function FormSteps({formData,setFormData,isFinished,setIsFinished}) {
console.log(formData);

const {personalDetails,contactDetails,education,professionalDetails,skills,summary}=formData
//to hold skills from userside

const [inputSkill,setInputSkill]=useState('')
console.log(inputSkill);

const Suggestions = ['React','Angular','NodeJS','Express','MongoDB']


     const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());

  const isStepOptional = (step) => {
    return step === 1;
  };

  const isStepSkipped = (step) => {
    return skipped.has(step);
  };

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  const renderStepContent = (step)=>{
    switch(step){
        case 0: return (
            <Box>
                <h3>Personal Details</h3>
                <Stack>
                    <TextField onChange={(e)=>setFormData({...formData,personalDetails:{...formData.personalDetails,name:e.target.value}})} value={personalDetails.name} id="standard-basic" label="Full-name" variant="standard" />
                    <TextField onChange={(e)=>setFormData({...formData,personalDetails:{...formData.personalDetails,title:e.target.value}})} value={personalDetails.title} id="standard-basic" label="Job title" variant="standard" />
                    <TextField onChange={(e)=>setFormData({...formData,personalDetails:{...formData.personalDetails,location:e.target.value}})} value={personalDetails.location} id="standard-basic" label="Location" variant="standard" />
                </Stack>
            </Box>

        )
        case 1:return (
            <Box>
                <h3>Contact Details</h3>
                <Stack>
                    <TextField onChange={(e)=>setFormData({...formData,contactDetails:{...formData.contactDetails,email:e.target.value}})} value={contactDetails.email} id="standard-basic" label="Email" variant="standard" />
                    <TextField onChange={(e)=>setFormData({...formData,contactDetails:{...formData.contactDetails,phoneNumber:e.target.value}})} value={contactDetails.phoneNumber} id="standard-basic" label="Phone number" variant="standard" />
                    <TextField onChange={(e)=>setFormData({...formData,contactDetails:{...formData.contactDetails,github:e.target.value}})} value={contactDetails.github} id="standard-basic" label="Github profile link" variant="standard" />
                    <TextField onChange={(e)=>setFormData({...formData,contactDetails:{...formData.contactDetails,linkedIn:e.target.value}})} value={contactDetails.linkedIn} id="standard-basic" label="LinkedIn profile link" variant="standard" />
                    <TextField onChange={(e)=>setFormData({...formData,contactDetails:{...formData.contactDetails,portfolio:e.target.value}})} value={contactDetails.portfolio} id="standard-basic" label="Portfolio" variant="standard" />

                </Stack>
            </Box>
        )
        case 2:return (
            <Box>
                <h3>Educational Details</h3>
                <Stack>
                    <TextField onChange={(e)=>setFormData({...formData,education:{...formData.education,course:e.target.value}})} value={education.course} id="standard-basic" label="Course Name" variant="standard" />
                    <TextField onChange={(e)=>setFormData({...formData,education:{...formData.education,college:e.target.value}})} value={education.college} id="standard-basic" label="Collage Name" variant="standard" />
                    <TextField onChange={(e)=>setFormData({...formData,education:{...formData.education,university:e.target.value}})} value={education.university} id="standard-basic" label="University" variant="standard" />
                    <TextField onChange={(e)=>setFormData({...formData,education:{...formData.education,year:e.target.value}})} value={education.year} id="standard-basic" label="Year of passout" variant="standard" />

                </Stack>
            </Box>
        )
        case 3:return (
            <Box>
                <h3>Proffessional Details</h3>
                <Stack>
                    <TextField onChange={(e)=>setFormData({...formData,professionalDetails:{...formData.professionalDetails,jobtitle:e.target.value}})} value={professionalDetails.jobtitle} id="standard-basic" label="Job or Internship" variant="standard" />
                    <TextField onChange={(e)=>setFormData({...formData,professionalDetails:{...formData.professionalDetails,company:e.target.value}})} value={professionalDetails.company} id="standard-basic" label="Company Name" variant="standard" />
                    <TextField onChange={(e)=>setFormData({...formData,professionalDetails:{...formData.professionalDetails,location:e.target.value}})} value={professionalDetails.location} id="standard-basic" label="Location" variant="standard" />
                    <TextField onChange={(e)=>setFormData({...formData,professionalDetails:{...formData.professionalDetails,duration:e.target.value}})} value={professionalDetails.duration} id="standard-basic" label="Duration" variant="standard" />

                </Stack>
            </Box>
        )
        case 4:return (
            <Box>
                <h3>Skills</h3>
                <Stack >
                    <TextField onChange={(e)=>setInputSkill(e.target.value)} id="standard-basic" label="Add Skill" variant="standard" />
                  <Button onClick={()=>addSkill(inputSkill)}>add</Button>

                </Stack>
                 
                <h3>Suggestions</h3>
                <br />
                <Stack direction='row' justifyContent={'space-evenly'} flexWrap={'wrap'}>
                    {
                      Suggestions.map(item=>(
                        <Button onClick={()=>addSkill(item)} variant='outlined'>{item}</Button>
                      ))
                    }
                    

                </Stack>
                <h3>Added Skills</h3>
                
                <Stack direction='row' justifyContent={'space-evenly'} flexWrap={'wrap'}>
                    {
                      skills.map(item=>(
                        <Button variant='contained'>{item}
                        <span onClick={()=>removeSkill(item)} className='text-danger  fw-bolder ms-2'>x</span>
                        </Button>
                      ))
                    }
                    
                    </Stack>
            </Box>
        )
        case 5:return(
            <Box>
                <h3>Professional summary</h3>
                <Stack>
                     <TextField
                     onChange={(e)=>setFormData({...formData,summary:e.target.value})}
          id="standard-multiline-static"
          label="Multiline"
          multiline
          rows={4}
          defaultValue="Enthusiastic and detail-oriented MERN Stack Developer with a strong foundation in MongoDB, Express.js, React.js, and Node.js. Passionate about building responsive web applications and learning modern technologies. Eager to contribute to a dynamic development team and grow as a full-stack developer."
          variant="standard"
        />
                </Stack>
            </Box>
        )

        default:
            return(
                "null"
            )
    }
  }
   
const addSkill=(skill)=>{
  console.log(skill); //react

   if(skills.includes(skill)){
    alert("Skill Already Exist")
   }
  else{
    setFormData(data=>({...data,skills:[...data.skills,skill]}))
  }
}

const removeSkill=(skill)=>{
  setFormData(data=>({...data,skills:skills.filter(item=>item!=skill)}))
}

const handleAddResume=async()=>{
  try{
     const response=await addResumeAPI(formData)
  console.log(response);
  if(response.status==201){
Swal.fire({
  title: "success",
  text : "resume submitted",
  icon: "success",
  draggable: true
  });
  setIsFinished(true)
  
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

  return (
    <div>
         <Box sx={{ width: '100%' }}>
      <Stepper activeStep={activeStep}>
        {steps.map((label, index) => {
          const stepProps = {};
          const labelProps = {};
          if (isStepOptional(index)) {
            labelProps.optional = (
              <Typography variant="caption">Optional</Typography>
            );
          }
          if (isStepSkipped(index)) {
            stepProps.completed = false;
          }
          return (
            <Step key={label} {...stepProps}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {activeStep === steps.length ? (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>
            All steps completed - you&apos;re finished
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Box sx={{ flex: '1 1 auto' }} />
            <Button onClick={handleReset}>Reset</Button>
          </Box>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
          <Box>
            {
                renderStepContent(activeStep)
            }
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Back
            </Button>
            <Box sx={{ flex: '1 1 auto' }} />
            {isStepOptional(activeStep) && (
              <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                Skip
              </Button>
            )}
            <>
              {activeStep === steps.length - 1 ?
              (
                <Button onClick={handleAddResume}>Finish</Button>
              )
              :(
                <Button onClick={handleNext}>Next</Button>
              )
            }
            </>
          </Box>
        </React.Fragment>
      )}
    </Box>
    </div>
  )
}

export default FormSteps