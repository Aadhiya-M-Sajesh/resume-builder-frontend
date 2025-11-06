
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Footer from './Components/Footer'
import Header from './Components/Header'
import LandingPage from './Pages/LandingPage'
import ResumeGenaratorPage from './Pages/ResumeGenaratorPage'
import History from './Pages/History'
import PageNotFound from './Pages/PageNotFound'
// import Step from './Components/Step'
import Form from './Components/Form'

function App() {
 

  return (
    <>
      <Header/>
      <Routes>
        <Route path='/' element={<LandingPage/>}/>
        <Route path='/Resume' element={<ResumeGenaratorPage/>}/>
        <Route path='/history' element={<History/>}/>
         {/* <Route path='/step' element={<Step/>}/> */}
         <Route path='/form' element={<Form/>}/>
        
        <Route path='*' element={<PageNotFound/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
