import { createSlice } from "@reduxjs/toolkit";

const appSlice=createSlice({
    name:"app",
    initialState:{
        toggle:true
    },
    reducers:{
        ToggleHamburger:(state,action)=>{
            state.toggle=!state.toggle
        },

        closemenu:(state,action)=>{
            state.toggle=false
        }
    }
})

export const {ToggleHamburger,closemenu}=appSlice.actions;

export default appSlice.reducer;