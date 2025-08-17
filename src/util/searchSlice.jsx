import { createSlice } from "@reduxjs/toolkit";

const searchSlice=createSlice({
    name:"search",
    initialState:{
        searchResult:null
    

   },
   reducers:{
    cacheSearch:(state,action)=>{
        state = Object.assign(state, action.payload);
    },
    addResult:(state,action)=>{
        state.searchResult=action.payload
    }
   }
})


export const {cacheSearch ,addResult}=searchSlice.actions;

export default searchSlice.reducer;