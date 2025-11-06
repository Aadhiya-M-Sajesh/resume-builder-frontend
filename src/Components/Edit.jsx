import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { Stack, TextField } from '@mui/material';
import { useEffect } from 'react';
import { useState } from 'react';
import { getAResumeAPI, updateAResumeAPI } from '../services/allAPIs';
// import { overflow } from 'html2canvas/dist/types/css/property-descriptors/overflow';


const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 700,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  maxHeight: '90vh',
  overflow: 'auto',
  // scrollY: 'auto'
};


function Edit({ resumeId, onUpdate }) {
  console.log(resumeId);

  const [resumedata, setResumeData] = useState({
    id: '',
    personalDetails: {
      name: "",
      title: '',
      location: ''
    },
    contactDetails: {
      email: '',
      phoneNumber: '',
      github: '',
      linkedIn: '',
      portfolio: ''
    },
    education: {
      course: '',
      college: '',
      university: '',
      year: ''
    },
    professionalDetails: {
      jobtitle: '',
      company: '',
      location: '',
      duration: ''
    },
    skills: [],
    summary: ''

  })
  const [newSkill, setNewSkill] = useState('');

  //get a resume details by id and set those details in the form fields for editing
  const getResumeDetailsById = async (id) => {
    console.log('in edit' + id);
    const response = await getAResumeAPI(id);
    console.log(response);
    setResumeData(response.data)

  }
  console.log(resumedata);

  useEffect(() => {
    getResumeDetailsById(resumeId);

  }, [resumeId])

  const handleUpdate = async () => {
    console.log("update called");
    const response = await updateAResumeAPI(resumeId, resumedata);
    console.log(response);
    onUpdate(response.data)
    alert("resume update successfully")


  }

  const addSkill = (skill) => {
    console.log(skill); //react
    if (resumedata?.skills.includes(skill)) {
      alert("Skill Already Existing....")
    }
    else {
      setResumeData(data => ({ ...data, skills: [...data.skills, skill] }))
    }
  }



  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  return (
    <div>
      <Button variant='contained' onClick={handleOpen}>Edit</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Update Resume details
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            <Stack>
              <h3>Personal Details</h3>
              <TextField onChange={(e) => setResumeData({ ...resumedata, personalDetails: { ...resumedata.personalDetails, name: e.target.value } })} value={resumedata?.personalDetails?.name} id="standard-basic" label="Full-name" variant="standard" />
              <TextField onChange={(e) => setResumeData({ ...resumedata, personalDetails: { ...resumedata.personalDetails, title: e.target.value } })} value={resumedata?.personalDetails?.title} id="standard-basic" label="Job title" variant="standard" />
              <TextField onChange={(e) => setResumeData({ ...resumedata, personalDetails: { ...resumedata.personalDetails, location: e.target.value } })} value={resumedata?.personalDetails?.location} id="standard-basic" label="Location" variant="standard" />
              <h3>Contact Details</h3>
              <TextField onChange={(e) => setResumeData({ ...resumedata, contactDetails: { ...resumedata.contactDetails, email: e.target.value } })} value={resumedata?.contactDetails?.email} id="standard-basic" label="Email" variant="standard" />
              <TextField onChange={(e) => setResumeData({ ...resumedata, contactDetails: { ...resumedata.contactDetails, phoneNumber: e.target.value } })} value={resumedata?.contactDetails?.phoneNumber} id="standard-basic" label="Phone number" variant="standard" />
              <TextField onChange={(e) => setResumeData({ ...resumedata, contactDetails: { ...resumedata.contactDetails, github: e.target.value } })} value={resumedata?.contactDetails?.github} id="standard-basic" label="Github profile link" variant="standard" />
              <TextField onChange={(e) => setResumeData({ ...resumedata, contactDetails: { ...resumedata.contactDetails, linkedIn: e.target.value } })} value={resumedata?.contactDetails?.linkedIn} id="standard-basic" label="LinkedIn profile link" variant="standard" />
              <TextField onChange={(e) => setResumeData({ ...resumedata, contactDetails: { ...resumedata.contactDetails, portfolio: e.target.value } })} value={resumedata?.contactDetails?.portfolio} id="standard-basic" label="Portfolio" variant="standard" />
              <h3>Educational Details</h3>
              <TextField onChange={(e) => setResumeData({ ...resumedata, education: { ...resumedata.education, course: e.target.value } })} value={resumedata?.education?.course} id="standard-basic" label="Course Name" variant="standard" />
              <TextField onChange={(e) => setResumeData({ ...resumedata, education: { ...resumedata.education, college: e.target.value } })} value={resumedata?.education?.college} id="standard-basic" label="Collage Name" variant="standard" />
              <TextField onChange={(e) => setResumeData({ ...resumedata, education: { ...resumedata.education, university: e.target.value } })} value={resumedata?.education?.university} id="standard-basic" label="University" variant="standard" />
              <TextField onChange={(e) => setResumeData({ ...resumedata, education: { ...resumedata.education, year: e.target.value } })} value={resumedata?.education?.year} id="standard-basic" label="Year of passout" variant="standard" />
              <h3>Proffessional Details</h3>
              <TextField onChange={(e) => setResumeData({ ...resumedata, professionalDetails: { ...resumedata.professionalDetails, jobtitle: e.target.value } })} value={resumedata?.professionalDetails?.jobtitle} id="standard-basic" label="Job or Internship" variant="standard" />
              <TextField onChange={(e) => setResumeData({ ...resumedata, professionalDetails: { ...resumedata.professionalDetails, company: e.target.value } })} value={resumedata?.professionalDetails?.company} id="standard-basic" label="Company Name" variant="standard" />
              <TextField onChange={(e) => setResumeData({ ...resumedata, professionalDetails: { ...resumedata.professionalDetails, location: e.target.value } })} value={resumedata?.professionalDetails?.location} id="standard-basic" label="Location" variant="standard" />
              <TextField value={resumedata?.professionalDetails?.duration} id="standard-basic" label="Duration" variant="standard" />
              <h3>Skills</h3>
              <TextField value={newSkill} onChange={(e) => setNewSkill(e.target.value)} id="standard-basic" label="Add Skill" variant="standard" />
              <Button onClick={() => addSkill(newSkill)}>add</Button>

              <h3>Added skills</h3>
              {
                resumedata?.skills?.map(item => (
                  <Stack justifyContent={'space-evenly'} marginTop={'5px'}>

                    <Button variant='contained'>{item}</Button>
                  </Stack>

                ))
              }
              <h3>Professional summary</h3>
              <TextField
                value={resumedata?.summary}
                onChange={(e) => setResumeData({ ...resumedata, summary: e.target.value })}

                id="standard-multiline-static"
                label="Multiline"
                multiline
                rows={4}
                defaultValue="Enthusiastic and detail-oriented MERN Stack Developer with a strong foundation in MongoDB, Express.js, React.js, and Node.js. Passionate about building responsive web applications and learning modern technologies. Eager to contribute to a dynamic development team and grow as a full-stack developer."
                variant="standard"
              />
              <Button onClick={handleUpdate}>update</Button>
            </Stack>
          </Typography>
        </Box>
      </Modal>
    </div>
  )
}

export default Edit