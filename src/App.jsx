import './App.css'
import Home from './Pages/Home/Home'
import { BrowserRouter } from "react-router-dom";
import Path from './Pages/Routes/Path';
import './index.css'

function App() {
  
  return (
    <>
      <BrowserRouter>
        {/* <Home/> */}
        <Path/>
      </BrowserRouter>
    </>
  )
}

export default App
