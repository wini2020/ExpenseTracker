let allExpenses = JSON.parse(localStorage.getItem("expenses")) || [];
// expense table
function AddExpense(allExpenses) {
    let tableHead = `<th>Expense Name</th>
                    <th>Amount</th>
                    <th>Category</th>
                    <th>Action</th>`;
    allExpenses.forEach((expense,index)=> {
        tableHead += `<tr>
                       <td>${expense[0]}</td>
                       <td class = "expense-amount">${expense[1]}</td>
                       <td> ${expense[2]}</td>
                       <td><button class ="delete-expense" data-index="${index}">Delete</button></td>
                    </tr>`
        
    });
    document.getElementById("main").innerHTML = tableHead;

     expenseTotals();

    deleteExpense();
    
}
// Add expense

AddExpense(allExpenses);
 document.getElementById("addThis").addEventListener("click", function(event){
  event.preventDefault();
  
  let expenseName = document.getElementById("ExpenseDescription").value;
  let expenseAmount = parseFloat (document.getElementById("AmountUsed").value);
  let theCategory= document.getElementById("itsCategory").value;

  if(expenseName !== "" && !isNaN(expenseAmount) && expenseAmount > 0){
    allExpenses.push([expenseName, expenseAmount,theCategory]);

    localStorage.setItem("expenses", JSON.stringify(allExpenses));
    AddExpense(allExpenses);
    expenseTotals();
  }
 })
//  get totals
 function expenseTotals(){
    let totalAmount = document.querySelectorAll(".expense-amount");
    let totalExpense = 0;
    totalAmount.forEach(cell => {
        totalExpense += Number(cell.textContent);

    });
    document.getElementById("totals").textContent = totalExpense;
 }
  
// delete expense
 function deleteExpense(){
    document.querySelectorAll(".delete-expense").forEach(button => {
     button.addEventListener("click", function(){
        let index = this.getAttribute("data-index")
        allExpenses.splice(index,1);

        localStorage.setItem("expenses", JSON.stringify(allExpenses));

        AddExpense(allExpenses);
        expenseTotals();
     })   
    })
 }
// search according to category
 document.getElementById("searchBtn").addEventListener("click", function(){
    let query = document.getElementById("searchBox").value.toLowerCase();

    let results = allExpenses.filter(expense =>
        expense[2].toLowerCase().includes(query)     
    );

    AddExpense(results);
    expenseTotals();
});
