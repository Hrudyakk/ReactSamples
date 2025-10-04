import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    cartItems:JSON.parse(localStorage.getItem("cartItems")) || [],
    error:null,
    loading:false
}


const cartSlice = createSlice(
    {name:'cartSlice',
    initialState,
    reducers:{
            addToCart : (state, action) =>{
                state.cartItems.push(action.payload);
                localStorage.setItem("cartItems", JSON.stringify(state.cartItems))
            },
        }
    }
)

export const {addToCart} = cartSlice.actions;
export default cartSlice.reducer;