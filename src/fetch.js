import { useEffect,useState } from "react"

const setfetch=(url)=>{
const [data,setData]=useState(null);
const [time,setTime]=useState(true);
const [error,setError]=useState(null);
useEffect=()=>{
    const fetchjobs= async()=>{
        try{
       const res= await fetch(url);
        if(!res.ok){
            throw Error("Error!!!");
        }
        const data=res.json();
        setData(data);
        setTime(false);
        setError(false);
    }catch (err){
        setError(err.message);
        setData(false);
        setTime(false);
    }}
    fetchjobs();
    },[url];
return{data,setData,time,error}
}
export default fetch