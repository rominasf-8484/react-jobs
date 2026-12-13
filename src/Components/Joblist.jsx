import {useState } from 'react'
import Jobliting from './Jobliting'
import { useParams } from 'react-router';

function Joblist(limit=false) {
  const [jobs, setjobs]=useState([]);
  const [loading, setloading]= useState(true);
  const slicejob=jobs.slice(0,3);
  const {id}= useParams();
  // const {titel}
  return (
    <section className="bg-blue-50 px-4 py-10">
      <div className="container-xl lg:container m-auto">
        <h2 className="text-3xl font-bold text-indigo-500 mb-6 text-center">
          {limit?"Recent Jobs":"Browse Job"}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
       {slicejob.map((job)=>(
        <Jobliting key={job.id} job={job}/>
       ))}
        </div>
      </div>
    </section>
  )
}

export default Joblist