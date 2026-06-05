//Group invoices by status (paid/unpaid/cancelled)

const invoices = [
  { id: 1, amount: 500, status: "paid" },
  { id: 2, amount: 300, status: "unpaid" },
  { id: 3, amount: 200, status: "paid" },
  { id: 4, amount: 150, status: "cancelled" },
  { id: 5, amount: 400, status: "unpaid" }
];

 
let result = invoices.reduce((acc,curr)=>{
   
    let {status } = curr

   acc[status].push(curr)

    return acc

},{paid:[],unpaid:[],cancelled:[]})

console.log(result);
