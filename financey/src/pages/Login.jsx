import React from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
const Login = () => {
const {register , handleSubmit , formState:{errors}} = useForm();
// Yup Schema
const loginSchema = { 
email: {
  required: "email is required" , 
  pattern :{ 
    value:/^\S+@\S+$/i , 
    message: "Enter a valid email"
  }
}  ,
password : {
  required:"password is required",
  minLength:{
    value:6,
    message:"Password must be atleast 6 characters"
  }
}
}
const onSubmit = (data)=>{
console.log(data)
}
return (
<div>
<form onSubmit={handleSubmit(onSubmit)}>
<input name="name" type="email" placeholder='enter your email' {...register("email" , loginSchema.email)}/>
<input name="" type='password' placeholder='enter your password' {...register("password" , loginSchema.password )}/>
<button type='submit'>Login</button>
</form>
<p>Don't have a account <Link to="/signup">Signup</Link> </p>
</div>
)
}
export default Login;

