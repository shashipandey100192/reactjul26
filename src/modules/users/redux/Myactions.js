import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  username:"ravi",
  age:50,
  email:"ravi@gmail.com",
  password:"8784548785",
  address:"new delhi",
  newaddress:"ooooooooooooooo"
}


export const Myactionlist = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: state => {
      state.age = state.age+20
    },
    addressfunc:state =>{
        state.newaddress = `${state.address} , ${state.username} , ${state.email}`;
    }

  }
})

export const { increment,addressfunc } = Myactionlist.actions

export default Myactionlist.reducer