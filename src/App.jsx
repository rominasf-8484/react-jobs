import {Route,Routes} from 'react-router';
import Mainlayour from './layouts/Mainlayour'
import Navbar from './Components/Navbar';
import Homepages from './pages/Homepage';
import Jobspage from './pages/Jobspage';

const App = () => {
  return (
    <>
    <Routes>
    {/* <Route path='/' element={}/> */}
    <Route index element={<Homepages/>}/>
    <Route path='/jobs' element={<Jobspage/>}/>
    </Routes>
    </>
    )
}

export default App

