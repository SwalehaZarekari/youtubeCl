import React, { useEffect, useState } from 'react'
import { BsMicFill } from "react-icons/bs";
import { useDispatch ,useSelector} from 'react-redux';
import { ToggleHamburger } from '../util/appSlice';

import { cacheSearch } from '../util/searchSlice';
import { Link } from 'react-router-dom';



const Header = () => {

    const dispatch=useDispatch()
    const handleToggle=()=>{
        dispatch(ToggleHamburger())
    }
    
    const [search,setsearch]=useState("");
    const [suggestion ,setsuggestion]=useState([])
    const [showSuggestion,setshowSuggestion]=useState(false)
    const searchCache = useSelector((store) => store.search)
  

    
    
    

    const hand=(e)=>{
     setsearch(e.target.value)
    }


    useEffect(()=>{
    const timer = setTimeout(() => {
      if (searchCache[search]) {
        setsuggestion(searchCache[search]);
      } else {
        getSearchsuggestion();
      }
    }, 200);

    return () => {
      clearTimeout(timer);
    };
  }, [search]);
    
    const getSearchsuggestion=async()=>{
      
          const deta = await fetch ("http://suggestqueries.google.com/complete/search?client=firefox&ds=yt&q=" +search)
          
          
          
              const json = await deta.json()
            
              setsuggestion(json[1])
              dispatch(
               cacheSearch({
        [search]: json[1],
      })
    );

    }

    

    
    





  return (
    <div className='flex'>
        <div className='flex my-2 w-2/12 ml-4 mr-28'>
            <img className="h-8 p-0.5 mr-3" alt="menu"
            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAARVBMVEX///8jHyAgHB0OBQgMAAWlpKQpJSaenZ309PUAAAAIAAD8/Pz5+fna2tqop6dvbW1oZmevrq4tKivFxMQYExRiYGC+vr7Dc4WrAAABB0lEQVR4nO3cS3LCMBAFQGIIIBPbhN/9jxqSyiIsTUnlydB9g1eSNV5MvdUKAAAAAAAAAAAAAAAAXtEwvscwDk3yHabSb2Loy/TRIOHUv8XRH+sHHMrSqR6U+hd1jHSE90P8lHC2/Lc0/0vzMy3WMdynxaFBwu+Jv4uh0cQHAAAAAAAAAIB59jG0ijdcT9sYTtcmK0PncumiuJRz/YD7bbf0ut4f3br+GvQt2PblrXrC3WbpUA/6sXrC/GeY/zvM/5aGmofHZiu0S//M/GoVDwAAAAAAAAAAZsjeuRerN1HL7hPy95fm76DNnzD/Lc3/0rxAJ3v+Xn0AAAAAAAAAAAAAAAD4T74AYhs1O+vt3ioAAAAASUVORK5CYII="
             onClick={handleToggle}/>
            <img className="h-8 p-0.5 "
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/YouTube_Logo_2017.svg/2560px-YouTube_Logo_2017.svg.png"/>
        </div>


         <div className='flex w-8/12 my-2'>
            <input name="Search" type="text" className='p-2 h-10 w-1/2 border border-gray-400   bg-gray-100 rounded-l-full'value={search}
            onChange={hand} onFocus={()=>setshowSuggestion(true)} onBlur={()=>setTimeout(()=>setshowSuggestion(false),1000)}/>
            <Link to={"results?search_query="+search}><button className='py-2 px-5 font-thin hover:bg-slate-200 text-lg bg-gray-100 h-10 border border-gray-400 rounded-r-full'>🔍︎</button></Link>
           <button className='py-2 px-3 ml-4 h-10 w-10 bg-gray-100 rounded-full' ><BsMicFill/></button>
        
        { 
         showSuggestion &&  <div className='fixed w-[32%] top-16 rounded-lg bg-white shadow-lg '>
            <ul className='my-2 mx-5'>
              {
                suggestion.map((name)=>(
                <li className='p-2 text-base font-semibold' key={name|| index}>
                  <Link to={"results?search_query="+name} >{name}
                  
                  </Link>
                    
                   
                   </li>
                ))
              }
            </ul>

           </div>}
           

           
           
           
            
            
        </div>

       
         <div className='flex justify-between w-1/12 my-2 mr-4'>
             <img className='h-8 ml-8 ' src="https://www.freeiconspng.com/uploads/church-bell-icon-5.png"/>
            <img className='h-8 '  alt="user"
          src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png"/>
           
        </div>
    </div>
  )
}

export default Header;