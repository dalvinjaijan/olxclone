import React, { Fragment, useContext, useState } from 'react';
import './Create.css';
import { db } from '../../firebase/config';
import Header from '../Header/Header';
import { getStorage, ref, uploadBytes,getDownloadURL  } from "firebase/storage";
import { collection, addDoc } from 'firebase/firestore';
import { AuthContext } from '../../store/Context';
import { useNavigate } from 'react-router-dom';
const Create = () => {
  const [name,setName]=useState('')
  const [category,setCategory]=useState('')
  const [price,setPrice]=useState('')
  const [image,setImage]=useState(null)
  const {user}=useContext(AuthContext)
  const date= new Date()
  const navigate=useNavigate()

  const handleSubmit = () => {
    const storage = getStorage();
    const storageRef = ref(storage, `/image/${image.name}`);
  
    // Upload the image to Firebase Storage
    uploadBytes(storageRef, image)
      .then((snapshot) => {
        // After the upload is completed, get the reference
        return snapshot.ref;
      })
      .then((ref) => {
        // After getting the reference, get the download URL
        return getDownloadURL(ref);
      })
      .then(async(url) => {
       
        console.log("Download URL:", url);
        await addDoc(collection(db, "products"), {
          name,
          category,
          price,
          url,
          userId: user.uid,
          createdAt: date.toDateString()
        });
      }).then(()=>navigate('/'))
      .catch((error) => {
        // Handle any errors that occur during the process
        console.error("Error:", error);
      });
  };
  

  return (
    <Fragment>
      <Header />
      <card>
        <div className="centerDiv">
          
            <label htmlFor="fname">Name</label>
            <br />
            <input
              className="input"
              type="text"
              id="fname"
              name="Name"
              value={name}
              onChange={(e)=>setName(e.target.value)}
              defaultValue="John"
            />
            <br />
            <label htmlFor="fname">Category</label>
            <br />
            <input
              className="input"
              type="text"
              id="fname"
              name="category"
              value={category}
              onChange={(e)=>setCategory(e.target.value)}
              defaultValue="John"
            />
            <br />
            <label htmlFor="fname">Price</label>
            <br />
            <input className="input" type="number" id="fname" name="Price" value={price}
              onChange={(e)=>setPrice(e.target.value)} />
            <br />
          
          <br />
          <img alt="Posts" width="200px" height="200px" src={image ? URL.createObjectURL(image) : ''}></img>
          
            <br />
            <input onChange={(e)=>{
              setImage(e.target.files[0])
            }} type="file" />
            <br />
            <button onClick={handleSubmit} className="uploadBtn">upload and Submit</button>
         
        </div>
      </card>
    </Fragment>
  );
};

export default Create;
