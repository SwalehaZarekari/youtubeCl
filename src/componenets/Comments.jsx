import React, { useEffect, useState } from 'react'
import { API_KEY } from '../util/constant'
const Comments = ({idd}) => {

    const [comment,setcomment]=useState();
    

   
    const getComments = async ()=>{
        const data = await fetch("https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet%2Creplies&videoId="+ idd+"&key="+API_KEY)
        const json=await data.json()
        setcomment(json.items)
    
    }

    useEffect(()=>{
          getComments()
        },[idd])
    

  return (
    <div className='mt-10 w-7/12 overflow-y-scroll h-screen'>
        <h1 className='text-lg font-semibold border-b py-2'>Comments</h1>
       {  

       comment?.length > 0 ? (

       comment.map((eachcomment)=>(
        <div className="flex my-10"key={eachcomment.id}>
            <img className=" rounded-full h-10" alt="logo" 
            src={eachcomment?.snippet?.topLevelComment?.snippet?.authorProfileImageUrl || "https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png"}/> 
            <div className='ml-3'>
            <p className='text-sm font-semibold'>{eachcomment.snippet.topLevelComment.snippet.authorDisplayName}</p>
            <p className='text-base'>{eachcomment.snippet.topLevelComment.snippet.textOriginal}</p>
            </div>
        </div>

       ))
    ):(
       <h1> eroor</h1>

      )
      
    
       }
    </div>
  )
}

export default Comments