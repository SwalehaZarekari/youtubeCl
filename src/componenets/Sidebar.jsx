import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

const Sidebar = () => {
    const app=useSelector((store)=>store.app.toggle)
    if(!app) return null
  return (
         
            app && 
            <div className='w-2/12 h-screen overflow-y-scroll text-base font-medium'>
        
        <div className='m-3 mt-2 p-2 border-b border-gray-300
'>
            <ul>
                <Link to={"/"}><li className='my-2 p-1 hover:bg-slate-200 rounded-lg'>Home</li></Link>
            <li className='my-2 p-1 hover:bg-slate-200 rounded-lg'>Shorts</li>

            <li className='my-2 p-1 hover:bg-slate-200 rounded-lg'>Subscription</li></ul>
        </div>

        <div className='m-3 p-2'>
            <h1 className='font-bold text-lg'>You</h1>
            <ul className='border-b border-gray-300
'>
                <li className='my-2'>History</li>
                 <li className='my-2'> Yours videos</li>
                  <li className='my-2'>PlayLists</li>
                   <li className='my-2'>Watched later</li>
                    <li className='my-2'>Liked videos</li>
                      </ul>
        
            <h1 className='my-2 font-bold text-lg'>Explore</h1>
            <ul className='border-b border-gray-300
'>
                <li className='my-2'>Music</li>
            <li className='my-2'>Movies</li>
            <li className='my-2'>Live</li>
            <li className='my-2'>Gaming</li>
            <li className='my-2'>News</li>
            <li className='my-2'>Sports</li>
            <li className='my-2'>Courses</li>
            <li className='my-2'>Fashion & Beauty</li>
            <li className='my-2'>Podcasts</li>
            </ul>


    
        <h1 className='my-2 font-bold text-lg'>More from YouTube</h1>
        <ul className='border-b border-gray-300
'>
            <li className='my-2'>YouTube Premium</li>
            <li className='my-2'>YouTube Studio</li>
            <li className='my-2'>YouTube Music</li>
            <li className='my-2'>YouTube Kids</li>
        </ul>


    

    
        <ul className='border-b border-gray-300
'>
           <li className='my-2'>Settings</li>
            <li className='my-2'>Report history</li>
            <li className='my-2'>Help</li>
            <li className='my-2'>Send feedback</li>
        </ul>
    


<p className='my-2 text-sm'>
AboutPressCopyrightContact usCreatorsAdvertiseDevelopers
TermsPrivacyPolicy & SafetyHow YouTube worksTest new features
© 2025 Google LLC</p>
</div>
</div>










        









  )
}

export default Sidebar