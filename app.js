const form =document.getElementById("form");
const titleInput = document.getElementById("title");
const amountInput= document.getElementById("amount");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");
const expenseList = document.getElementById("expenses");
const total = document.getElementById("total");
const emptyState = document.getElementById("empty-state");

//initial value when local storage is empty
let expenses = [];
//initial total amount
let totalAmount = 0;

//stop page refresh
form.addEventListener("submit",(e)=>{
    e.preventDefault();

    //get value from user input
    const title = titleInput.value;
    const amount = Number(amountInput.value);
    const category = categoryInput.value;
    const date = dateInput.value;

    if(!title || !amount ||!date){
        alert("Please fill all fields");
        return;
    }
    // console.log(title,amount,category,date);
    
    const expense = {
        id: Date.now(),
        title,
        category,
        amount,
        date
    };
    // console.log(expense);

    expenses.push(expense);
    // console.log(expenses);
    saveToLocalStorage();
    renderExpenses();
   

    

    //reset form
    form.reset();



});

//creating Expense list dynamically 
const createExpenseElement = (exp)=>{
    const li = document.createElement("li");

//left information
const infoDiv = document.createElement("div");
infoDiv.className = "expense-info";
const titleEl = document.createElement("span");
titleEl.className = "expense-title";
titleEl.textContent = exp.title;

const cat_date = document.createElement("span");
cat_date.className = "cat-date";
cat_date.textContent = `${exp.category} • ${exp.date}`



infoDiv.append(titleEl,cat_date);
//right information
const actionsDiv = document.createElement("div");
actionsDiv.className = "expense-actions";

const amountEl = document.createElement("span");
amountEl.className = "expense-amount";
amountEl.textContent = `${exp.amount} DKK`;

const removeBtn = document.createElement("button");
removeBtn.className = "remove-btn";removeBtn.textContent = `Remove`;

//remove the list
removeBtn.addEventListener("click",()=>{
//    console.log("remove expnese with id:",exp.id);
    expenses = expenses.filter(val => val.id!==exp.id);
    saveToLocalStorage();
    renderExpenses();
});

actionsDiv.append(amountEl,removeBtn);


//combine 
li.append(infoDiv,actionsDiv);

//add to list
expenseList.appendChild(li);


}


//save to local storage
const saveToLocalStorage = ()=>{
    localStorage.setItem("expenses",JSON.stringify(expenses));
};

//render 
const renderExpenses = ()=>{
    expenseList.innerHTML = ""; //clear the ui
    totalAmount = 0; //reset total

    //handle empty state
    if(expenses.length === 0){
        emptyState.style.display = "block";
    }else{
        emptyState.style.display = "none";
    }

expenses.forEach(exp=>{
    createExpenseElement(exp);
    totalAmount += exp.amount;
});


total.textContent = `${totalAmount} DKK`;

}

//load the data on page refresh 
const init = () => {
    const data = localStorage.getItem("expenses");
    if (data) {
        expenses = JSON.parse(data);
        renderExpenses();
    }
};

init();
