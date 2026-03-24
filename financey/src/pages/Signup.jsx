import React from 'react'
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import * as Yup from 'yup'
import {yupResolver} from "@hookform/resolvers/yup"
const Signup = () => {
const { register , handleSubmit , formState:{errors} } = useForm(
  {resolver: yupResolver(signupSchema)})

// Yup Schema
const signupSchema = Yup.object({
  name:Yup.string()
  .trim()
  .min(2,"name must be atleast 2 characters")
  .max(30 , "name must be atleast 30 characters")
  .required("name is required") ,

  email:Yup.string()
  .email("enter a valid email")
  .required("email is required"),

  password:Yup.string()
  .min(6 , "Minimum 6 characters required")
  .max (20 , "maximux 20 characters required ")
  .matches(/[A-Z]/ , "Must contain atleast 1 uppercase letter")
  .matches(/[a-z]/ , "Must contain atleast 1 lowercase letter")
  .matches(/[0-9]/ , "Must contain atleast 1 number")
  .matches(/[@$!%*?&]/ , "Must contain atleast 1 special character")
  .required("Password is required"),

  confirmPassword: Yup.string()
  .oneof([Yup.ref("password")] , "Password must match")
  .required("confirm password is required")

})
return (

<div>
<form>
<input type='text' placeholder='Enter your name'/>
<input type="email" placeholder='Enter your email'/>
<input type='password' placeholder='Enter your Password'/>
<input type='password' placeholder='Confirm your Password'/>
<button type='submit'>Signup</button>
</form>
<p>Already Have a Account <Link to="/login">Login</Link> </p>
</div>
)
}
export default Signup;