import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux';
import { closemenu } from '../util/appSlice';
import { useSearchParams } from 'react-router-dom';
import { API_KEY } from '../util/constant';
import { formatNumber } from '../util/constant';
import Comments from './Comments';
import SuggestedVideos from './Livechat';
import Livechat from './Livechat';


const Watch = () => {
    const dispatch=useDispatch()
    dispatch(closemenu())
    const [searchParams]=useSearchParams();
    const idd=searchParams.get("v")

    const [viddetail,setviddetail]=useState()

    const getviddetails= async() =>{
      const data =await fetch( "https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id="+idd+"&key="+API_KEY);
      const json=await data.json()
    
      setviddetail(json.items[0])
      
    
      

    }

    useEffect(()=>{
      getviddetails()
    },[])
    
  
    if(!viddetail) return 
    
  

    
  return (
    <div className=' mx-20 mt-4 h-screen w-full overflow-y-scroll '>
        <div>
        <iframe  className="rounded-lg"width="1370" height="660" src={`https://www.youtube.com/embed/${idd}?si=xgzJq6mfjETnZgjd&autoplay=1`}
        title="YouTube video player" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
        allowFullScreen></iframe>
        </div>
        <div className='w-11/12 mt-2 '>
          <h1 className='text-lg font-bold'>{viddetail.snippet.title}</h1>
          <div className='flex mt-2'>
          <img className='h-12 '  alt="user"
          src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png"/>
        <div className='py-0.5 px-3'>
          <p className=' p-0 m-0 text-base font-semibold'>{viddetail.snippet.channelTitle}</p>
          <p className='p-0 m-0 text-xs text-gray-500 font-medium '>{formatNumber(viddetail.statistics.viewCount)} subscribers</p>
          
          </div>
        
        </div>
       <div className=' bg-gray-100 mt-4 rounded-lg'>
         <p className='p-3 text-lg text-black font-medium '>{viddetail.statistics.viewCount} views</p>
        <p className='p-3'>{viddetail.snippet.description}</p>
        </div>
        </div>
         <div className='flex'>
          <Comments idd={idd}/>
          <Livechat/>
          </div>
          

        </div>
  )
}

export default Watch;