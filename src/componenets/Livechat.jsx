import React, { useEffect, useState } from 'react'
import { randomessage,name } from './randommessgae';
import { useDispatch, useSelector } from 'react-redux';
import { addMessage } from '../util/chatSlice';


const Livechat = () => {
    const dispatch=useDispatch()
    const chat=useSelector((store)=>store.chat?.startchat)
    const [usermessage,setusermessage]=useState("");

    useEffect(()=>{

        const timer=setInterval(() => {
              dispatch(addMessage({
            name:name(),
            message:randomessage(10)
        }))
            
        }, 2000);

        return ()=>{
            clearInterval(timer)
        }
      
    },[])
       
     const handlemessage=()=>{
        dispatch(addMessage({
             logo:"❤︎",
            name:"Viha",
            message:usermessage,
        }));
     }



  return (
    <div className='mt-10  mx-20 w-3/12 bg-black max-h-[600px] '>
        <div className='bg-white mx-4 mt-8 w-3/3 h-5/6  overflow-y-scroll flex flex-col-reverse'>
            {
                chat.map((namea)=>(
                <div className='m-3 flex'>
                        <div className=''>
                            {namea.logo ? <p className='text-2xl'>{namea.logo}</p> :
                            <img className='h-8 'alt="user" src="https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png"/>
                            }
                            
                        </div>
                        <div className='ml-2'>
                            <p className='text-sm font-semibold'>{namea.name}</p>
                          <p className='text-base font-medium text-gray-400'> {namea.message}</p>
                        </div>
                    </div>

                    
                ))
            }
        </div>
        <form  onSubmit={(e)=>{e.preventDefault() ; setusermessage("")}} className='my-4 mx-4 w-full'>
            <input placeholder='message' type="text" className=' w-72 p-2 h-7' value={usermessage} onChange={(e)=>setusermessage(e.target.value)}/>
            <button className='text-white bg-green-800 mx-1 rounded-lg p-1 px-2 ' onClick={handlemessage}>send</button>

        
        </form>

        </div>

       
  )
}

export default Livechat;