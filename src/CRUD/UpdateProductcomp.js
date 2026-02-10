
// import axios from 'axios'
// import React, { useEffect, useState } from 'react'
// import { useNavigate, useParams } from 'react-router-dom'

// const UpdateProductComp = () => {
//     const {id} =useParams()
//     const nav = useNavigate()

//     const AddProductComp = () => {
//         const nav =useNavigate();
//         const[data,setProduct]=useState({
//             id:"",
//             pname:"",
//             pprice:"",
//             pcompany:""
//     })
//     const changeData
//      =(event)=>
//     {
//         const{name,value}=event.target;
//         setProduct({...product,[name]:value});
    
    
    
//     }
//      const addProductData= (e)=>{
//         e.preventDefault();
//         axios.post("http://localhost:8888/products/addproducts",product).then((res)=>{
//             window.alert("Product added Successfully")
//             nav('/dashboard/productdetails')
//         }).catch((error)=>{})
//     }

//     useEffect(()=>{
//         axios.get(`http://localhost:8888/products/${id}`).then((res)=>{
//             console.log(res)
//         }).catch((error)=>{})
//     },[])

//     return (
//         <div>
//             <h2>This is Update Product Component</h2>
//         </div>
//     )
// }
// }

// export default UpdateProductComp


import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { updateProduct, fetchData } from "../redux/apiSlice";

const UpdateProductComp = () => {
  const { id } = useParams();
  const nav = useNavigate();
  const dispatch = useDispatch();

  const products = useSelector((state) => state.api.data);

  const [product, setProduct] = useState({
    id: "",
    pname: "",
    pprice: "",
    pcompany: "",
  });

  const inputChangeHandler = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const updateProductData = (e) => {
    e.preventDefault();
    dispatch(updateProduct({ id, product })).then(() => {
      alert("Product updated successfully");
      nav("/dashboard/datalist");
    });
  };

  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchData());
    } else {
      const selectedProduct = products.find(
        (item) => String(item.id) === String(id)

      );
      if (selectedProduct) {
        setProduct(selectedProduct);
      }
    }
  }, [dispatch, products, id]);

  return (
    <div>
      <h2>This is UpdateProductComp</h2>
      <form onSubmit={updateProductData}>
        <input
          type="text"
          name="pname"
          value={product.pname}
          onChange={inputChangeHandler}
          placeholder="enter product name"
        /><br /><br />

        <input
          type="text"
          name="pprice"
          value={product.pprice}
          onChange={inputChangeHandler}
          placeholder="enter product price"
        /><br /><br />

        <input
          type="text"
          name="pcompany"
          value={product.pcompany}
          onChange={inputChangeHandler}
          placeholder="enter product company"
        /><br />

        <button type="submit" className="btn btn-primary mt-1">
          Submit
        </button>
      </form>
    </div>
  );
};

export default UpdateProductComp;

