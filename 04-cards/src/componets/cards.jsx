import React from 'react'
import { Bookmark } from 'lucide-react'
const Cards = (props) => {
  return (
 <div className='cards'>
         <div>
           <div className='top'>
           <img src={props.brandLogo} alt={props.companyName} />
           <button> Save <Bookmark size={12} /></button>
          </div>
          <div className='center'>
           <h3>{props.companyName}  <span>{props.postedDate}</span></h3>
           <h2>{props.jobTitle}</h2>
           <div className='tags'>
             <h4>{props.postTags[0]}</h4>          
             <h4>{props.postTags[1]}</h4>
           </div>
           </div>
          </div>
           <div className='bottom'>
             
               <div>
                 <h3>{props.pay}</h3>
                 <p>{props.location}</p>
                 </div>
                 <div>
                 <button> Apply Now </button>
               </div>
           </div>
   
       </div>
  )
}

export default Cards
