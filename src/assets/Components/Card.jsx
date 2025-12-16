import React from 'react'

const Card = () => {
  return (
    <div>
      
      <div>
        <div className=" text-4xl flex justify-evenly mt-10">Contact us</div>
      
    <div className="flex justify-center">

        <div className="border-2 rounded-4xl shadow-black/10 gap-4 mt-10 p-15 bg-yellow-300">
          
          <div className="text-2xl bold flex justify-center gap-10  items-center">First name
          <input className="border p-2" type="text" placeholder="First name"></input>
          </div>

          <div className="text-2xl bold flex justify-center gap-10 mt-8 items-center">Last name
          <input className="border p-2" type="text" placeholder="Last name"></input>
          </div>

          <div className="text-2xl bold flex justify-center gap-10 mt-8 items-center">E-mail
          <input className="border p-2" type="mail" placeholder="name"></input>
          </div>

          <div className="text-2xl bold flex justify-center gap-10 mt-8 items-center">Message
          <input className="border p-2" type="text" placeholder="Message"></input>
          </div>

          <div className="flex justify-center mt-8 ">
            <button className="border-black radious p-2 h-10 w-20 bg-blue-900 text-white">Submit</button>
          </div>

      </div>
        
          
          
        </div>
      </div>
    </div>
  )
}

export default Card

