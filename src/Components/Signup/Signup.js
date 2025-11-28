import React, { useContext, useState } from 'react';
import { getAuth, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { db } from '../../firebase/config';
import { useNavigate,Link } from 'react-router-dom';
import Logo from '../../olx-logo.png';
import './Signup.css';
import { FirebaseContext } from '../../store/Context';
import { doc, setDoc } from 'firebase/firestore';


export default function Signup() {
  const navigate=useNavigate()
  const [userName,setUserName]=useState('')
  const [email,setEmail]=useState('')
  const [phone,setPhone]=useState('')
  const [password,setPassword]=useState('')
  const firebase=useContext(FirebaseContext)
  console.log(firebase);


const auth = getAuth();


  const handleSubmit =(e)=>{
    console.log(userName);
    e.preventDefault()
    createUserWithEmailAndPassword(auth, email, password)
  .then((result) => {
    console.log(result);
    updateProfile(auth.currentUser, {
      displayName: userName
    }).then(async() => {
      const user = auth.currentUser;
      console.log("user",user);

// Add a new document in collection "cities"
      await setDoc(doc(db, "users", user.uid), {
        id:user.uid,
        name: userName,
        phone
      });
    }).catch((error) => {
      // An error occurred
      // ...
    });
  }).then(()=>navigate('/login'))
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    // ..
  });
 
  }

  return (
    <div>
      <div className="signupParentDiv">
        <img width="200px" height="200px" src={Logo}></img>
        <form onSubmit={handleSubmit}> 
          <label htmlFor="fname">Username</label>
          <br />
          <input
            className="input"
            type="text"
            id="fname"
            name="name"
            onChange={(e)=>setUserName(e.target.value)}
            value={userName}
            defaultValue="John"
          />
          <br />
          <label htmlFor="fname">Email</label>
          <br />
          <input
            className="input"
            type="email"
            id="fname"
            name="email"
            onChange={(e)=>setEmail(e.target.value)}

            value={email}
            defaultValue="John"
          />
          <br />
          <label htmlFor="lname">Phone</label>
          <br />
          <input
            className="input"
            type="number"
            id="lname"
            name="phone"
            onChange={(e)=>setPhone(e.target.value)}

            value={phone}
            defaultValue="Doe"
          />
          <br />
          <label htmlFor="lname">Password</label>
          <br />
          <input
            className="input"
            type="password"
            id="lname"
            name="password"
            onChange={(e)=>setPassword(e.target.value)}

            value={password}
            defaultValue="Doe"
          />
          <br />
          <br />
           <button>Signup</button>
        </form>
        <Link to="/login">Login</Link>
      </div>
    </div>
  );
}
