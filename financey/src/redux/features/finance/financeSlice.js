import { createSlice } from "@reduxjs/toolkit"
const initialState = {
balance:0,
income:0,
expense:0,
saving:0,

transactions:[
{id:1, title:"Salary Deposit", category:"Income", amount:5000 , date:"2024-06-01" , type:"Credit"},
{id:2, title:"Salary Deposit", category:"Income", amount:5000 , date:"2024-06-01" , type:"Credit"},
{id:3, title:"Salary Deposit", category:"Income", amount:5000 , date:"2024-06-01" , type:"Credit"},
{id:4, title:"Salary Deposit", category:"Income", amount:5000 , date:"2024-06-01" , type:"Credit"},
{id:5, title:"Salary Deposit", category:"Income", amount:5000 , date:"2024-06-01" , type:"Credit"},
],
budgets:[
{id:1, category:"Food" , spent:200 , limit:500},
{id:2, category:"Food" , spent:200 , limit:500},
{id:3, category:"Food" , spent:200 , limit:500},
{id:4, category:"Food" , spent:200 , limit:500},
]

}
const financeSlice = createSlice({
name:"finance",
initialState,
reducers:{
addTransactions:(state,action)=>{
state.transactions.unshift(action.payload)
if(action.payload.type==="credit"){
state.balance += action.payload.amount;
state.income += action.payload.amount
}
else {
state.balance -= action.payload.amount
state.income -= action.payload.amount
}
}
}
})

export const { addTransactions } = financeSlice.actions
export default financeSlice.reducer;