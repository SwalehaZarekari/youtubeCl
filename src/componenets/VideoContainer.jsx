import React, { useEffect, useState } from 'react'
import { YOUTUBE_VIDEO_API, yt_suggestion } from '../util/constant'
import VideoCard from './VideoCard'
import { Link } from 'react-router-dom'

const VideoContainer = () => {
    const [videos,setvideos]=useState([])



    useEffect(()=>{
        getYTVideo()

    },[])

    const getYTVideo =async()=>{
        const data = await fetch (YOUTUBE_VIDEO_API);
        const json=await data.json()
        const vid=json.items
    
        setvideos(vid)

    }
    if(!videos) return null
    

  return (
    
    <div className='flex flex-wrap  mx-5'>
        { videos.map((eachVido)=>(
            <Link key={eachVido.id}to={"/watch?v="+eachVido.id}>
            <VideoCard card={eachVido} /></Link>
        ))
    
}
    
    </div>
  )
}

export default VideoContainer;