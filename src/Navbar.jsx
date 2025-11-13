import { User, Lock, Github, Facebook } from 'lucide-react'
import React from 'react'

const Navbar = () => {
  return (
    <div>
      
      <div className='flex items-center bg-violet-400/10  justify-center min-w-full h-screen'>
        <div className='flex border-2 bg-violet-300/10 shadow-[0_0_10px_black] border-muted-primary w-1/3 rounded-lg p-10 flex-col'>
            <form>
         <h2 className='text-3xl text-center text-muted-primary'>Login</h2>
         <div className='flex flex-col mt-10'>
            <div className='flex items-center gap-2'>
            <User className='' /><label className='text-lg  text-violet-800 text-muted-primary'>  Username:</label>
          </div>
            <input type="text" className=' border-b border-muted-primary outline-none bg-transparent'/>
         </div>
         <div className='flex flex-col mt-6'>
            <div className='flex gap-2 items-center'>
            <Lock /><label className='text-lg text-violet-800 text-muted-primary'>  Password:</label>
          </div>
            <input type="password" className='border-b border-muted-primary outline-none bg-transparent'/>
         </div>
         <button className='mt-6 px-4 py-2 border bg-violet-500/10 hover:bg-violet-700/40 hover:shadow-[0_0_5px_black] hover:scale-105 duration-300 transition-all text-black rounded-full hover:bg-muted-secondary'>
            Submit</button>

            <div> 
                <div className='mt-4 text-center text-muted-primary'>Or Login with
                    </div>
                    <div className='flex justify-center gap-4 mt-2'>
                <div onClick={"#"}
                 className='flex justify-center border rounded-full bg-violet-500/10 hover:shadow-[0_0_4px_violet] p-1 hover:bg-violet-300 hover:scale-105 duration-300 cursor-pointer gap-4 mt-2'>
                    <Facebook className='text-violet-500'  />

                </div>
                 <div onClick={"#"} className='flex justify-center  bg-violet-500/10 hover:shadow-[0_0_4px_violet] border rounded-full p-1 hover:bg-violet-300  hover:scale-105 duration-300 cursor-pointer gap-4 mt-2'>
                    <Github className='text-violet-500' />

                </div>
                </div>
             
                
               
            </div>
            </form>
            </div>
      </div>
    </div>
  )
}

export default Navbar
