import { NavLink } from "react-router"
const Navbar = () => {

  const classlink=({isActive})=> isActive ? "text-white bg-black hover:bg-gray-900 hover:text-white rounded-md px-3 py-1":
                  "text-white hover:bg-gray-900 hover:text-white rounded-md px-3 py-1";

  return (
    <nav className="bg-indigo-700 border-b border-indigo-500">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8 md:py-1.5">
        <div className="flex h-9 justify-between">
          <div
            className="flex flex-1 items-center justify-center md:items-stretch md:justify-start">
            <NavLink className="flex shrink-0 items-center mr-4" to="/">
              <img className="h-9" src="Images\logo.png" alt="React Jobs"/>
              <span className="hidden md:block text-white text-2xl font-bold ml-2">React Jobs</span>
            </NavLink>
            <div className="md:ml-auto">
              <div className="flex space-x-2">
                <NavLink
                  to="/"
                  className={classlink}>Home</NavLink>
                <NavLink
                  to="/jobs"
                  className={classlink}>Jobs</NavLink>
                <NavLink
                  to="/add-job"
                  className={classlink}>Add Job</NavLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar