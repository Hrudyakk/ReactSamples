import {configureStore} from '@reduxjs/toolkit';
import cartReducer from './cartSlice'


const store = configureStore(                //creating store
    {reducer:{
    data:cartReducer,

}})






export default store