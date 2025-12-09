import { Button, Input, Textarea, Typography } from '@material-tailwind/react';
import { motion } from 'framer-motion';
import { FiX } from "react-icons/fi";

const ContactMe = ({closeContactForm}) => {
  return (
    <>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed inset-0 bg-black/60 backdrop-filter backdrop-blur-2xl z-50 flex 
        items-center justify-center p-4 min-h-screen" 
      >
        <motion.div 
          initial={{ y: -350, opacity: 0, scale: 0.9 }}
          animate={{
            y: 0,
            opacity: 1,
            scale: 1,
            transition: {
              type: "spring",
              stiffness: 120,
              damping: 12,
              mass: 0.8,
            },
          }}
          exit={{
            y: -250,
            opacity: 0,
            scale: 0.9,
            transition: { duration: 0.5 },
          }}
          className="bg-black/60 backdrop-filter backdrop-blur-3xl border border-[#89CFF0]/50
          shadow-[0_8px_32px_0_rgba(0,0,0,0.25)]
          rounded-2xl w-full max-w-md p-6 lg:py-9"> 
          <div className='flex justify-between items-center mb-7'>
            <Typography className='text-2xl font-bold text-gary-300'>Get In Touch</Typography>
            <Button onClick={closeContactForm} className=' bg-gray-900 shadow-none hover:shadow-none border border-[#89CFF0]/50'>
              <FiX className='h-4 w-4 text-gray-300'/>
            </Button>
          </div>
          <form
            action="https://formspree.io/f/xanrdkja"
            method="post"
            className='space-y-6'>
            <div>
             <Input
                name='username'
                variant="outlined"
                label="Name"
                color="light-blue"
                autoComplete="off"
                id="name"
                required
                className="!rounded-lg !bg-white/10 !backdrop-blur-lg text-white py-1"
                labelProps={{
                 className: "!text-gray-500 ",
                }}
              />
            </div>
            <div>
               <Input
                 name='email'
                 variant='outlined'
                 label="Email"
                 id='email'
                 autoComplete="off"
                 color="light-blue"
                 required
                 className="!rounded-lg !bg-white/10 !backdrop-blur-lg text-white py-1"
                 labelProps={{
                   className: "!text-gray-500",
                 }}
                />
            </div>
            <div>
               <Textarea name='message' label="Message" autoComplete="off" className='!text-white !rounded-lg !bg-white/10 !backdrop-blur-lg' color='light-blue'
                 labelProps={{
                   className: "!text-gray-500",
                 }}/>
            </div>
            <motion.button 
              type='submit'
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className='w-full bg-gradient-to-r from-[#0000ff] to-[#89CFF0] hover:from-[#1616ff] px-4 py-1
              hover:to-[#0000d4] transition-all duration-300 rounded-lg shadow-md font-medium
                hover:shadow-lg hover:shadow-[#1616ff]/50'>
               Send Message
            </motion.button>
          </form>
        </motion.div>
      </motion.div>
    </>
  )
}

export default ContactMe;
