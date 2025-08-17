import React from 'react'
import { formatNumber } from '../util/constant';

const VideoCard = ({card}) => {
    
    const {snippet,statistics}=card;
    const {channelTitle,title,thumbnails}=snippet


   
   


const date = snippet.publishedAt


    

    if(!card) return null
  return (
    <div  className='mx-3 my-5 w-96 '>
        <img className="rounded-lg "src={thumbnails.high.url }/>
        <h2 className='text-lg font-semibold'>{title}</h2>
        <p className='text-sm text-gray-500'>{channelTitle}</p>
        <p className='inline-block mr-2 text-sm text-gray-500'> {formatNumber(statistics.viewCount)}views</p>
        <p className='inline-block text-sm text-gray-500'> .{date.split('T')[0]}</p>
    </div>
  )
}

export default VideoCard;

