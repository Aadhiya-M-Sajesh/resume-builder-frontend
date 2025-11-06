import React from 'react'
import Button from '@mui/material/Button'

import { styled } from '@mui/material/styles';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import { CiViewList } from "react-icons/ci";
import { BsEnvelopePaper } from "react-icons/bs";
import { IoBagRemoveOutline } from "react-icons/io5";
import { MdComputer } from "react-icons/md";
import { Link } from 'react-router-dom';

import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
// import Button from '@mui/material/Button';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';

import { FaStar } from "react-icons/fa6";
import { FaRegStarHalfStroke } from "react-icons/fa6";




const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(3),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));



function LandingPage() {
  return (
    <div>
        <section className='banner'>
   <div className="row pt-5">
          <div className="col-6 col-md-4"></div>
          <div className="col-12 col-md-4 box py-5  mt-5 text-center">
            <h1 className='text-light'>Designed to get Hired</h1>
            <p className='text-light'>Your skills showcase what you can do, and your story reveals how you got there.
              Together, they shape the path to your next job and future success.</p>
            <Link to={'/resume'}>
              <Button sx={{ backgroundColor: 'rgba(18, 66, 186, 1)' }}
                variant="contained">Make Your Resume</Button>
            </Link>
          </div>
          <div className="col-6 col-md-4"></div>
        </div>

        </section>
        
     
       <section >
        <h1 style={{textAlign:'center', color:'rgba(18, 66, 186, 1)'}}>Tools</h1>
        <Box sx={{ width: '80%', marginLeft:'150px' }}>
      <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
        
        <Grid size={6} sx={{boxShadow:'2px 2px 2px rgba(18, 66, 186, 1)'}}>
          
          <Item>
            <CiViewList  style={{fontSize:'40px' }}/>
            <h4 style={{color:'rgba(18, 66, 186, 1)'}}>Resume</h4>
            <p style={{color:'rgba(18, 66, 186, 1)'}}>Create unlimited new resumes and easily edit them afterwards.</p>
          </Item>
        </Grid>
        <Grid size={6} sx={{boxShadow:'2px 2px 2px rgba(18, 66, 186, 1)'}}>
          <Item>
          <BsEnvelopePaper  style={{fontSize:'40px'}}/>

            <h4 style={{color:'rgba(18, 66, 186, 1)'}}>Cover Letters</h4>
              <p style={{color:'rgba(18, 66, 186, 1)'}}>Easily write professional cober letters</p>
          </Item>
        </Grid>
        <Grid size={6} sx={{boxShadow:'2px 2px 2px rgba(18, 66, 186, 1)'}}>
          <Item>
          <IoBagRemoveOutline  style={{fontSize:'40px'}}/>

      <h4 style={{color:'rgba(18, 66, 186, 1)'}}>Jobs</h4>
              <p style={{color:'rgba(18, 66, 186, 1)'}}>Automatically receive new and relevent job pasting.</p>
          </Item>
        </Grid>
        <Grid size={6} sx={{boxShadow:'2px 2px 2px  rgba(18, 66, 186, 1)'}}>
          <Item>
        <MdComputer  style={{fontSize:'40px'}}/>

            <h4 style={{color:'rgba(18, 66, 186, 1)'}}>Applications</h4>
              <p style={{color:'rgba(18, 66, 186, 1)'}}>Effortlessly manage and track your job applications.</p>
          </Item>
        </Grid>
      </Grid>
    </Box>
    <br />
       </section>
       <br />
     <section>
              <h1 style={{textAlign:'center', color:'rgba(18, 66, 186, 1)'}}>Testimony</h1>

 <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2} columns={24}>
        <Grid size={8}>
          <Item>
                <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="300"
          width="100"
        
          image="https://tse1.mm.bing.net/th/id/OIP.YeMsfRs4oYQBPeBHKjjStgHaHa?w=1500&h=1500&rs=1&pid=ImgDetMain&o=7&rm=3"
          alt="green iguana" 
        />
        {/* <h1>Testimony</h1> */}
        <CardContent>
          <Typography gutterBottom variant="h5" component="div" sx={{color: 'rgba(18, 66, 186, 1)'}}>
            IVAN JOHN
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            “The resume building experience was fine, but you shouldn’t advertise yourself as a free service … just to force a charge at the end.”
          </Typography>
        </CardContent>
      </CardActionArea>
      <CardContent>
        <p >
          <FaStar style={{ color: 'rgba(18, 66, 186, 1)', fontSize:'20px'}}/><FaStar style={{ color: 'rgba(18, 66, 186, 1)', fontSize:'20px'}}/><FaStar style={{ color: 'rgba(18, 66, 186, 1)', fontSize:'20px'}}/><FaStar style={{ color: 'rgba(18, 66, 186, 1)', fontSize:'20px'}} />
        </p>
      </CardContent>
    </Card>

          </Item>
        </Grid>
        <Grid container size={16}>
          <Grid size={12}>
            <Item>
              <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="300"
          width="100"
        
          image="https://d1uuxsymbea74i.cloudfront.net/images/cms/1_1_passport_photo_male_8c7a5fc2fd.jpg"
          alt="green iguana" 
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div" sx={{color: 'rgba(18, 66, 186, 1)'}}>
            ALEX KURIAN
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            “Great templates. Made my resume look modern and visually appealing. The guide to build my resume from scratch also helped me well.”
          </Typography>
        </CardContent>
      </CardActionArea>
      <CardContent>
        <p >
          <FaStar style={{ color: 'rgba(18, 66, 186, 1)', fontSize:'20px'}}/><FaStar style={{ color: 'rgba(18, 66, 186, 1)', fontSize:'20px'}}/><FaStar style={{ color: 'rgba(18, 66, 186, 1)', fontSize:'20px'}}/><FaStar style={{ color: 'rgba(18, 66, 186, 1)', fontSize:'20px'}} /><FaRegStarHalfStroke style={{ color: 'rgba(18, 66, 186, 1)', fontSize:'20px'}}/>
        </p>
      </CardContent>
    </Card></Item>
          </Grid>
          <Grid size={12}>
            <Item>
              <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="300"
          width="100"
        
          image="https://tse4.mm.bing.net/th/id/OIP.5ZvUXsnKGRG9W672zvz9ngHaHa?w=1500&h=1500&rs=1&pid=ImgDetMain&o=7&rm=3"
          alt="green iguana" 
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div" sx={{color: 'rgba(18, 66, 186, 1)'}}>
            RAHUL MENON
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
“This app is an intuitive and user-friendly resume-building app … It provides customizable templates, various formatting options.          </Typography>
        </CardContent>
      </CardActionArea>
      <CardContent>
        <p >
          <FaStar style={{ color: 'rgba(18, 66, 186, 1)', fontSize:'20px'}}/><FaStar style={{ color: 'rgba(18, 66, 186, 1)', fontSize:'20px'}}/><FaStar style={{ color: 'rgba(18, 66, 186, 1)', fontSize:'20px'}}/><FaStar style={{ color: 'rgba(18, 66, 186, 1)', fontSize:'20px'}} />
        </p>
      </CardContent>
    </Card></Item>
          </Grid>
        </Grid>
        <Grid size={8}>
          <Item>
            <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="300"
          width="100"
        
          image="https://d1uuxsymbea74i.cloudfront.net/images/cms/1_16_passport_photo_young_male_91ea8d6c52.jpg"
          alt="green iguana" 
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div" sx={{color: 'rgba(18, 66, 186, 1)'}}>
            ADITYA SHARMA
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
“This app has easy to use … Quick and simple to create resume. Customizable templates, professional-looking results.”           </Typography>
        </CardContent>
      </CardActionArea>
      <CardContent>
        <p >
          <FaStar style={{ color: 'rgba(18, 66, 186, 1)', fontSize:'20px'}}/><FaStar style={{ color: 'rgba(18, 66, 186, 1)', fontSize:'20px'}}/><FaStar style={{ color: 'rgba(18, 66, 186, 1)', fontSize:'20px'}}/><FaStar style={{ color: 'rgba(18, 66, 186, 1)', fontSize:'20px'}} />
        </p>
      </CardContent>
    </Card></Item>
        </Grid>
        <Grid container columns={12} size={16}>
          <Grid size={6}>
            <Item>
              <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="300"
          width="100"
        
          image="https://d1uuxsymbea74i.cloudfront.net/images/cms/1_3_passport_photo_young_male_18e4b31cab.jpg"
          alt="green iguana" 
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div" sx={{color: 'rgba(18, 66, 186, 1)'}}>
           NEEL JOSHI
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
“Super easy to create. Great feedback and assistance from the program. Great way to help set you up for success.”          </Typography>
        </CardContent>
      </CardActionArea>
      <CardContent>
        <p >
          <FaStar style={{ color: 'rgba(18, 66, 186, 1)', fontSize:'20px'}}/><FaStar style={{ color: 'rgba(18, 66, 186, 1)', fontSize:'20px'}}/><FaStar style={{ color: 'rgba(18, 66, 186, 1)', fontSize:'20px'}}/><FaStar style={{ color: 'rgba(18, 66, 186, 1)', fontSize:'20px'}} />
        </p>
      </CardContent>
    </Card></Item>
          </Grid>
          <Grid size={6}>
            <Item>
              <Card sx={{ maxWidth: 345 }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="300"
          width="100"
        
          image="https://d1uuxsymbea74i.cloudfront.net/images/cms/1_5_passport_photo_young_male_0467fd51e9.jpg"
          alt="green iguana" 
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div" sx={{color: 'rgba(18, 66, 186, 1)'}}>
            KARAN PATEL
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
“Great tool that allows you to choose the format after plugging in your information. The option where the app suggests what to write about job based on your experience.”          </Typography>
        </CardContent>
      </CardActionArea>
      <CardContent>
        <p >
          <FaStar style={{ color: 'rgba(18, 66, 186, 1)', fontSize:'20px'}}/><FaStar style={{ color: 'rgba(18, 66, 186, 1)', fontSize:'20px'}}/><FaStar style={{ color: 'rgba(18, 66, 186, 1)', fontSize:'20px'}}/><FaStar style={{ color: 'rgba(18, 66, 186, 1)', fontSize:'20px'}} />
        </p>
      </CardContent>
    </Card>
              </Item>
          </Grid>
        </Grid>
      </Grid>
    </Box>
     </section>
    </div>
  )
}

export default LandingPage