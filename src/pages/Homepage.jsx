import Hero from '../Components/Hero';
import Homecard from '../Components/Homecard';
import Joblist from "../Components/Joblist";
import Navbar from '../Components/Navbar';
import ViewAll from "../Components/ViewAll";

function Homepage() {
  return (
    <>
    <Navbar/>
    <Hero titel="Become a React Dev" subtitel="Find the React job that fits your skills and needs"/>
    <Homecard/>
    <Joblist limit={true}/>
    <ViewAll/>
    </>
  )
}

export default Homepage