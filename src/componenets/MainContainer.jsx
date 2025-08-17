import React from 'react'
import ButtonsList from './ButtonsList';
import VideoContainer from './VideoContainer';

const MainContainer = () => {
  return (
    <div className=''>
        <ButtonsList/>
        <div className=' h-screen w-screen'>  
        <VideoContainer/>
        </div>
    </div>
  )
}

export default MainContainer;