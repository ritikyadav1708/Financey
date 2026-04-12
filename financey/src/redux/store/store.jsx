import configureStore from "@reduxjs/toolkit"
import financeReducer from "../features/finance/financeSlice"
const store = configureStore({
reducer:{
      finance: financeReducer,  
}
})

export default  store;