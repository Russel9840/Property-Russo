

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { formSchema } from '../../configs/schema'
import { toast } from 'sonner'
import { useNavigate } from 'react-router-dom'

const Form = () => {
  

  // const navigate = useNavigate()

 const form = useForm({
  resolver: zodResolver(formSchema),
  defaultValues: {
    username: "",
    email: "",
    password: ""
  }
 })

 const {errors} = form.formState

 const onSubmit = (data) => {
console.log('data', data)
// navigate('/')
toast.success('Form submitted successfully')
form.reset()
 }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className='m-4 flex flex-col items-start gap-8'  >
      <div className=' flex flex-col space-y-1'>
        <label>Username</label>
         <input
          type="text"
         {...form.register('username')}
           className='outline-none px-4 py-1 border-black/70 border-2 rounded-md w-fit'
            placeholder='Your Username' 
            />
            {
              errors.username && <p className='text-red-500'>{errors.username.message}</p>
            }
      </div>
     
    <div className=' flex flex-col space-y-1'>
        <label>Email</label>
         <input
          type="email"   
          {...form.register('email')}      
          className='outline-none px-4 py-1 border-black/70 border-2 rounded-md w-fit' 
          placeholder='russel@mail.com' 
          />

           {
              errors.email && <p className='text-red-500'>{errors.email.message}</p>
            }
      </div>

      <div className=' flex flex-col space-y-1'>
        <label>Password</label>
         <input
          type="password"
         {...form.register('password')}
           className='outline-none px-4 py-1 border-black/70 border-2 rounded-md w-fit'
            placeholder='Your Password' 
            />
            {
              errors.password && <p className='text-red-500'>{errors.password.message}</p>
            }
      </div>

      <div className=' flex flex-col space-y-1'>
        <label>Date of Birth</label>
         <input
          type="Date"
         {...form.register('Date of Birth')}
           className='outline-none px-4 py-1 border-black/70 border-2 rounded-md w-fit'
            placeholder='Your Date of Birth' 
            />
            {
              errors.date && <p className='text-red-500'>{errors.date.message}</p>
            }
      </div>



    

    <button type="submit" className='bg-blue-500 text-white px-3 py-2 rounded cursor-pointer'>Submit</button>
    </form>
  )
}

export default Form