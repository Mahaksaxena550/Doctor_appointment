// import { Link, Outlet } from "react-router-dom";

// import React from 'react'

// const Navebar = () => {
//   return (
//     <>

//       <header>
//         <h1>LoGo</h1>

//         <nav>
//           <ul>
//             <li><Link to='/home'>Home</Link></li>
//             <li><Link to='/about'>About</Link></li>
//             <li><Link to='/services'>Services</Link></li>
//             <li><Link to='/login'>Login</Link></li>
//             <li><Link to='/sign up'>Sign-up</Link></li>
//           </ul>
//         </nav>
//       </header>

//       <Outlet></Outlet>

//     </>
//   )
// }

// export default Navebar

//////////////////////////////////////////

// import { NavLink, Outlet } from "react-router-dom";
// import React from "react";

// const Navbar = () => {
//   const linkClass = ({ isActive }) =>
//     `relative text-gray-700 font-medium transition 
//      after:content-[''] after:absolute after:left-0 after:-bottom-1
//      after:h-[2px] after:w-full after:scale-x-0 after:bg-emerald-600
//      after:transition after:origin-left
//      hover:after:scale-x-100
//      ${isActive ? "text-emerald-600 after:scale-x-100" : ""}`;

//   return (
//     <>
//       <header className="bg-white sticky top-0 z-50">
//         <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

//           {/* Logo */}
//           <h1 className="text-2xl font-semibold text-emerald-600">
//             AlternativeMed
//           </h1>

//           {/* Links */}
//           <nav className="hidden md:flex gap-10">
//             <NavLink to="/home" className={linkClass}>
//               Home
//             </NavLink>

//             <NavLink to="/about" className={linkClass}>
//               About
//             </NavLink>

//             <NavLink to="/services" className={linkClass}>
//               Treatments
//             </NavLink>

//             <NavLink to="/contact" className={linkClass}>
//               Contact
//             </NavLink>
//           </nav>

//           {/* Button */}
//           <NavLink
//             to="/appointment"
//             className="ml-6 px-6 py-2 rounded-full bg-emerald-600 text-white font-medium hover:bg-emerald-700 transition"
//           >
//             Appointment
//           </NavLink>
//         </div>
//       </header>

//       <Outlet />
//     </>
//   );
// };

// export default Navbar;

////////////////////////////////////////////////////////sign pu/////////

// import React, { useState } from 'react'

// const Sign_up = () => {

//     let [form,setform]=useState({
//       name:"",
//       email:"",
//       age:"",
//       city:"",
//       contact:"",
//       pass:"",
//       cpass:""
//     })

//     let handleChange=(e)=>{
//       setform({...form,[e.target.name]:e.target.value })
//     }

//     let handleSubmit=(e)=>{
//       e.preventDefault()

//      let vaild=true

//       if(form.name.trim()==""){
//         alert("Please enter name")
//         vaild=false
//       }

//       else if(isNaN(form.age)){
//         alert("Please entre number only")
//         vaild=false
//       }

//       if(vaild){
//         let users=JSON.parse(localStorage.getItem("users")) || []

//         let alreadyuser=users.find((e)=>{
//           return e.email == form.email
//         })

//         if(alreadyuser){
//           alert("Already a User")
//           return
//         }

//         users.push(form)
//           localStorage.setItem('users',JSON.stringify(users))
//           alert("Sign up success")
        
//       }

      
//     }
//   return (
//     <>
//       <form onSubmit={handleSubmit}>
//         <input type="text" placeholder='Full Name' name='name' value={form.name} onChange={handleChange}  /> <br /> <br />
//         <input type="text" placeholder='Email' name='email' value={form.email} onChange={handleChange} /> <br /> <br />
//         <input type="text" placeholder='Age' name='age' value={form.age} onChange={handleChange}  /> <br /> <br />
//         <input type="text" placeholder='City' name='city' value={form.city} onChange={handleChange} /> <br /> <br />
//         <input type="text" placeholder='Contact' name='contact' value={form.contact} onChange={handleChange} /> <br /> <br />
//         <input type="text" placeholder='Password' name='pass' value={form.pass} onChange={handleChange}  /> <br /> <br />
//         <input type="text" placeholder='Confirm Password' name='cpass' value={form.cpass} onChange={handleChange} /> <br /> <br />
      
//       <button type='submit'>SiguUp</button>
      
//       </form>
//     </>
//   )
// }

// export default Sign_up
