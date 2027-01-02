import {BrowserRouter , Routes , Route} from 'react-router-dom'
import './App.css'
import IndexPage from './IndexPage'
import Indexrooms from './components/Indexrooms'
import About from './About'
import Gallerypage from './Gallerypage'
import AboutPage from './AboutPage'
import Testimonies from './Testimonies'
import Gallery from './Gallery'
import Faqs from './components/Faqs'
import Contact from './Contact'
import Contactpage from './Contactpage'
import Footer from './Footer'

import Notfound from './components/Notfound'

import Login from './Tenants/Login'
import Register from './Tenants/Registration'
import PasswordChange from './Tenants/PasswordChange'
import Dashboard from './Tenants/Dashboard'
import Rent from './Tenants/Rent'
import Rooms from './Tenants/Rooms'
import Reviews from './Reviews'

function Home() {

  return (
    <>
      <IndexPage/>
      <Indexrooms/>
      <br /><br /><br />
      <About/>
      <Testimonies/>
      <Gallery/>
      <Faqs/>
      <Contact/>
      <Footer/>
    </>
  )
}


function App(){
  return(
    <>
    
    <BrowserRouter>
      <Routes>

        <Route path='*'element={

          <>
            <Notfound/>
            
          </>
        }
        />

        <Route path='/'element={

          <>
            <Home/>
            
          </>
        }
        />
        <Route path='/About' element={

          <>
            
            
            <AboutPage/>
            <Footer/>
          </>
        }/>

        <Route path='/Gallery' element={

          <>
            
            <Gallerypage/>
            <Footer/>
          </>
        }/>

        <Route path='/Testimonials' element={

          <>
            
            <Reviews/>
            <Footer/>
          </>
        }/>
        
        <Route path='/Contact' element={

          <>
            
            <Contactpage/>
            <Footer/>
          </>
        }/>

        <Route path='/Login' element={

          <>
            <Login/>
            
          </>
        }/>

        <Route path='/Register' element={

          <>
            <Register/>
            
          </>
        }/>

        <Route path='/PasswordReset' element={

          <>
            <PasswordChange/>
            
          </>
        }/>

        <Route path='/Dashboard' element={

          <>
            <Dashboard/>
           
           
          </>
        }/>

        <Route path='/Rent' element={

          <>
            <Rent/>
           
           
          </>
        }/>

        <Route path='/Rooms' element={

          <>
            <Rooms/>
           
           
          </>
        }/>
      </Routes>
    </BrowserRouter>
    </>
  )
}
export default App
