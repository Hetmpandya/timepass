// import React from 'react'
// import { Bookmark } from 'lucide-react';


// const Contact = (props) => {

//     console.log(props);
//   return (
//     <>
    
        
//         <div>
            
//                 <div className='border rounded-3xl bg-gray-300 w-100 h-100 items-center mt-10 p-5'>
//                     <div className='h-50 w-90 flex justify-center'><img src={props.img}/></div>
//                     <div className='text-3xl mb-1'><h2>{props.title}</h2></div>
//                     <p>{props.description}</p>
//                     <div className='flex flex-row mt-3 gap-2 items-center'>
//                     <h3 className='text-xl mt-1 mr-7'>{props.price}</h3>
//                     <button className='border flex h-10 w-30 items-center justify-center rounded-lg bg-red-200 transition'>Bookmark <Bookmark size={18}/> </button>
//                     </div>
//         </div>
//     </div>

    
//     </>
   
//   )
// }

// export default Contact

import React from 'react'
import { Bookmark } from 'lucide-react'

const Contact = (props) => {
  return (
    <div className="border rounded-3xl bg-gray-300 w-80 p-5 flex flex-col">

      {/* Image */}
      <div className="h-40 flex justify-center items-center mb-3">
        <img
          src={props.img}
          alt={props.title}
          className="h-full object-contain"
        />
      </div>

      {/* Title */}
      <h2 className="text-2xl mb-2 text-center">
        {props.title}
      </h2>

      {/* Description */}
      <p className="text-sm text-gray-700 mb-4 text-center">
        {props.description}
      </p>

      {/* Bottom Section (Fixed Position) */}
      <div className="flex justify-between items-center mt-auto">
        <h3 className="text-xl font-semibold">
          {props.price}
        </h3>

        <button className="border flex items-center gap-2 px-4 py-2 rounded-lg bg-red-200 hover:bg-red-300 transition">
          Bookmark <Bookmark size={18} />
        </button>
      </div>

    </div>
  )
}

export default Contact

