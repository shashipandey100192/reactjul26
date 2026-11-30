import { configureStore } from '@reduxjs/toolkit'
import  Myactionlist  from './Myactions.js';

export const Myactionstore = configureStore({
  reducer: {
    counter:Myactionlist
  }
})