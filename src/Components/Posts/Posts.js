import React, { useContext, useEffect, useState } from 'react';
import { db } from '../../firebase/config';
import Heart from '../../assets/Heart';
import { doc, getDocs,query,collection } from "firebase/firestore";
import './Post.css';
import { AuthContext } from '../../store/Context';
import { PostContext } from '../../store/PostContext';
import { useNavigate } from 'react-router-dom';

function Posts() {
const [products,setProducts]=useState([])
const {user}=useContext(AuthContext)
const {setPostDetails}=useContext(PostContext)
const navigate=useNavigate()
useEffect(()=>{
  async function fetch(){
    try {
    const queryp=query(collection(db,"products"))
    const products=await getDocs(queryp)
    const newProducts=products.docs.map(doc=>{
      return {
        ...doc.data(),id:doc.id}})
        setProducts(newProducts)
    console.log(newProducts);
  } catch (error) {
    
  }}
  fetch()


},[])
  return (
    <div className="postParentDiv">
      <div className="moreView">
        <div className="heading">
          <span>Quick Menu</span>
          <span>View more</span>
        </div>
        <div className="cards">
          {products.map((product)=>{
            return <div
            className="card"
            onClick={()=>{
              setPostDetails(product)
              navigate('/view')
            }}
          >
            <div className="favorite">
              <Heart></Heart>
            </div>
            <div className="image">
              <img src={product.url} alt="" />
            </div>
            <div className="content">
              <p className="rate">&#x20B9;{product.price}</p>
              <span className="kilometer">{product.category}</span>
              <p className="name"> {product.name}</p>
            </div>
            <div className="date">
              <span>{product.createdAt}</span>
            </div>
          </div>
          })}
          
        </div>
      </div>
      {/* <div className="recommendations">
        <div className="heading">
          <span>Fresh recommendations</span>
        </div>
        <div className="cards">
          <div className="card">
            <div className="favorite">
              <Heart></Heart>
            </div>
            <div className="image">
              <img src="../../../Images/R15V3.jpg" alt="" />
            </div>
            <div className="content">
              <p className="rate">&#x20B9; 250000</p>
              <span className="kilometer">Two Wheeler</span>
              <p className="name"> YAMAHA R15V3</p>
            </div>
            <div className="date">
              <span>10/5/2021</span>
            </div>
          </div>
        </div>
      </div> */}
    </div>
  );
}

export default Posts;
