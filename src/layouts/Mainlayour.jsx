import {Outlet} from 'react-router';
import Navbar from '../Components/Navbar';

function Mainlayour() {
  return (
    <>
     <Navbar/> 
     <Outlet/>
    </>
  )
}

export default Mainlayour