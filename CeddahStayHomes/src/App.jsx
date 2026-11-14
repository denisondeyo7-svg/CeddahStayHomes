import {BrowserRouter , Routes , Route} from 'react-router-dom'
import './App.css'
import IndexPage from './IndexPage'
import About from './About'
import Testimonies from './Testimonies'
import Contact from './Contact'
import Contactpage from './Contactpage'
import Footer from './Footer'

import Login from './Tenants/Login'

function Home() {

  return (
    <>
      <IndexPage/>
      <About/>
      <Testimonies/>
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
        <Route path='/'element={

          <>
            <Home/>
            
          </>
        }
        />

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
      </Routes>
    </BrowserRouter>
    </>
  )
}
export default App
