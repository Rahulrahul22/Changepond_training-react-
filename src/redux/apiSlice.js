
import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL="http://localhost:8888/products";

 export const fetchData =createAsyncThunk("api/fetchData",async()=>{
    const response= await axios.get(API_URL)
    return response.data;
});

export const addProduct = createAsyncThunk(
  "api/addProduct",
  async (product) => {
    const res = await axios.post(API_URL, product);
    return res.data;
  }
);

export const updateProduct = createAsyncThunk(
  "api/updateProduct",
  async ({ id, product }) => {
    const res = await axios.put(`${API_URL}/${id}`, product);
    return res.data;
  }
);

export const deleteProduct = createAsyncThunk(
  "api/deleteProduct",
  async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    return id;
  }
);


const apiSlice=createSlice({
    name:"api",
    initialState:{
        data:[],
        status:"idle",
        error:null
    },
    reducer:{},
    extraReducers:(builder)=>{
        builder.addCase(fetchData.pending,(state)=>{
            state.status="loading";
        })
        .addCase(fetchData.fulfilled,(state,action)=>{
            state.status="succeeded";
            state.data=action.payload;
        })
        .addCase(fetchData.rejected,(state,action)=>{
            state.status="failed";
            state.error=action.error.message;
        })

         .addCase(addProduct.fulfilled, (state, action) => {
      state.data.push(action.payload);
    })

    
        .addCase(updateProduct.fulfilled, (state, action) => {
            const index = state.data.findIndex(
            (item) => item.id === action.payload.id);
            if (index !== -1) {
            state.data[index] = action.payload;
            }
        })


        .addCase(deleteProduct.fulfilled, (state, action) => {
            state.data = state.data.filter(
            (item) => item.id !== action.payload
            );
        });
        }

});

export default apiSlice.reducer;

