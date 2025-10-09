import { createSlice } from "@reduxjs/toolkit";

// const initialState = {
//   cartItems: (JSON.parse(localStorage.getItem("cartItems")) || []).map(item => ({
//     ...item,
//     quantity: item.quantity ?? 1,
//   })),
//   error: null,
//   loading: false,
// };


const initialState = {
  cartItems: JSON.parse(localStorage.getItem('cartItems')) || [],
  error:null,
  loading:false
}



const cartSlice = createSlice({
  name: "cartSlice",
  initialState,
  reducers: {

addToCart: (state, action) => {
  const itemIndex = state.cartItems.findIndex( 
    item => item._id === action.payload._id
  );

  if (itemIndex === -1) {
    // Add new product
    state.cartItems.push({ ...action.payload, quantity: 1 });
  } else {
    // Increase quantity
    state.cartItems[itemIndex].quantity++;
  }

  // Update localStorage
  localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
},

removeCartItem : (state,action) =>{
  state.cartItems.splice(action.payload,1)
  localStorage.setItem('cartItem', JSON.stringify(state.cartItems))
},

incrementQuantity : (state,action) =>{
  state.cartItems[action.payload].quantity++
  localStorage.setItem('cartitems', JSON.stringify(state.cartItems))

},
decrementQuantity : (state,action) =>{
  state.cartItems[action.payload].quantity--
  localStorage.setItem('cartitems', JSON.stringify(state.cartItems))

}




  },
});

export const { addToCart, removeCartItem, incrementQuantity, decrementQuantity } = cartSlice.actions;
export default cartSlice.reducer;
