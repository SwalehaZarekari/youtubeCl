import React, { useEffect } from 'react'
import { API_KEY } from '../util/constant'
import { useSearchParams } from 'react-router-dom'
import { Link } from 'react-router-dom'

import { useDispatch, useSelector } from 'react-redux'
import { addResult } from '../util/searchSlice'
import ButtonsList from './ButtonsList'


const SearchResult = () => {
    const[searchName]=useSearchParams()
    const name=searchName.get("search_query")
    

    
    const dispatch=useDispatch()

    const searchresult=useSelector((store)=>store.search.searchResult)
        
    
    
     
    
  


    

    const getSearchresults= async ()=>{
       try {
      const res = await fetch(
        `https://youtube.googleapis.com/youtube/v3/search?part=snippet&maxResults=25&q=${name}&key=${API_KEY}`
      )
      const data = await res.json()
      
      dispatch(addResult(data.items))
    } catch (err) {
      
    }
    }


     useEffect(()=>{
      if(name){
        getSearchresults()
      }
    },[name])
     

    


  return (
    <div className='h-screen'>
      <ButtonsList/>
      <div>
    { 
    searchresult?.length > 0 ?
      (searchresult.map((eachResult,index)=>(
        <Link to={"/watch?v="+eachResult.id.videoId}><div className='flex mx-6 p-4 border-b' key={index} >
      
          <img className='rounded-lg w-[35%]' src={eachResult.snippet.thumbnails.medium.url}/>

          <div className='flex flex-col mx-3 '>
          <h2 className='text-lg '>{eachResult.snippet.title}</h2>
          <p className='text-sm text-gray-500 mt-1 mb-3'> .{eachResult.snippet.publishedAt.split("T")[0]}</p>
           <div className='flex '>
            <img className='h-7 '  alt="user"
          src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png"/>
            <p className='text-sm text-gray-500 pt-0.5 pl-2'>{eachResult.snippet.channelTitle}</p></div>

           <p className='text-xs text-gray-500 mt-4'>{eachResult.snippet.description}</p>
           </div>
          
        </div> </Link>)
      )):(
        <div>No result found</div>
      )
    }
    </div>
    </div>
  )
}

export default SearchResult;











