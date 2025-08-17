
import { createSlice } from "@reduxjs/toolkit";


const chatSlice=createSlice({
    name:"chat",
    initialState:{
        startchat:[]
    },
    reducers:{
        addMessage:(state,action)=>{
            if (state.startchat.length >= 10) {
                  state.startchat.splice(0, 1); // remove the oldest
}
            state.startchat.unshift(action.payload)
        }
    }
})

export const {addMessage}=chatSlice.actions;

export default chatSlice.reducer;