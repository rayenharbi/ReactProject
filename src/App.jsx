
  import { BrowserRouter } from "react-router-dom";
  import  {Navbar,Hero,Features,Footer} from "./components";



  const App =()=> {
  

    return (
    <BrowserRouter>
    <div className="relative z-0 bg-primary">
      <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">

      <Navbar/>
     
      </div>

    </div>
        
     <Hero/>
    <Features/>
    <Footer/>
    </BrowserRouter>
    )
  }

  export default App

