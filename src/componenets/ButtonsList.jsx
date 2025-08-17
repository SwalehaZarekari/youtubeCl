import React from 'react'
import Bttons from './Bttons';

const ButtonsList = () => {

    const ButtonName=["All", "IndainSoap","Musics","Live","Data Structure","News","Neural Network","Sports", "Vlogs","New to you","Gaming","Match","Knowledge","Cartoons","Movies","Series","T-Series","Wildlife"]

  return (
    
    <div className='mt-3 mx-5 overflow-x-scroll scrollbar-hide whitespace-nowrap '>
        <div className='flex space-x-2'>
        {
            ButtonName.map((eachButton,index)=>(
                <Bttons key={eachButton || index} name={eachButton}/>

            ))
        }
    </div>
    
    </div>
  )
}

export default ButtonsList;