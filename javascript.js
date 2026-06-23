// Helper function to print results to our page screen and browser console
function display(text) {
    document.getElementById('output').innerHTML = text;
    console.log(text);
}

// --- TASK 1: Employee Information System ---
function runTask1() {
    let employee = {};
    employee.name = prompt("Enter Employee Name:");
    employee.age = parseInt(prompt("Enter Employee Age:"));
    employee.department = prompt("Enter Employee Department:");
    employee.salary = parseFloat(prompt("Enter Employee Salary:"));

    let result = `--- Employee Details ---\n`;
    result += `Name: ${employee.name}\n`;
    result += `Age: ${employee.age}\n`;
    result += `Department: ${employee.department}\n`;
    result += `Salary: $${employee.salary}\n`;

    if (employee.salary > 30000) {
        result += `Status: Eligible for Bonus`;
    } else {
        result += `Status: Not Eligible`;
    }
    display(result);
}

// --- TASK 2: Supermarket Billing ---
function runTask2() {
    let productName = prompt("Enter Product Name:");
    let price = parseFloat(prompt("Enter Product Price:"));
    let quantity = parseInt(prompt("Enter Quantity:"));

    let totalBill = price * quantity;
    let finalAmount = totalBill;
    let discountApplied = false;

    if (totalBill > 5000) {
        let discount = totalBill * 0.10; 
        finalAmount = totalBill - discount;
        discountApplied = true;
    }

    let result = `--- Supermarket Receipt ---\n`;
    result += `Product: ${productName}\n`;
    result += `Total Base Bill: $${totalBill.toFixed(2)}\n`;
    if (discountApplied) {
        result += `Discount: 10% Applied\n`;
    }
    result += `Final Amount: $${finalAmount.toFixed(2)}`;
    display(result);
}

// --- TASK 3: Student Result Portal ---
function runTask3() {
    let studentName = prompt("Enter Student Name:");
    let marks = parseFloat(prompt("Enter Marks:"));
    let grade = "";

    if (marks >= 90) {
        grade = "Grade A";
    } else if (marks >= 75) {
        grade = "Grade B";
    } else if (marks >= 50) {
        grade = "Grade C";
    } else {
        grade = "Fail";
    }

    display(`Student Portal\nName: ${studentName}\nMarks: ${marks}\nResult: ${grade}`);
}

// --- TASK 4: Bank ATM Eligibility ---
function runTask4() {
    let userName = prompt("Enter User Name:");
    let accountBalance = parseFloat(prompt("Enter Account Balance:"));
    let withdrawalAmount = parseFloat(prompt("Enter Withdrawal Amount:"));

    let result = `User: ${userName}\n`;
    if (withdrawalAmount <= accountBalance) {
        result += `Transaction Successful! New Balance: $${(accountBalance - withdrawalAmount).toFixed(2)}`;
    } else {
        result += `Insufficient Balance. Current Balance: $${accountBalance.toFixed(2)}`;
    }
    display(result);
}

// --- TASK 5: Login Validation ---
function runTask5() {
    let storedUsername = "admin";
    let storedPassword = "12345";

    let enteredUsername = prompt("Enter Username:");
    let enteredPassword = prompt("Enter Password:");

    if (enteredUsername === storedUsername && enteredPassword === storedPassword) {
        display("Login Successful");
    } else {
        display("Invalid Username or Password");
    }
}

// --- TASK 6: Online Food Order ---
function runTask6() {
    let foodItems = ["Pizza", "Burger", "Sushi", "Pasta", "Tacos", "Salad", "Ice Cream", "Noodles"];
    
    let result = `First Item: ${foodItems[0]}\n`;
    result += `Last Item: ${foodItems[foodItems.length - 1]}\n`;
    result += `Total Number of Items: ${foodItems.length}\n\n`;
    result += `--- Menu Items (for...of) ---\n`;

    for (let item of foodItems) {
        result += `- ${item}\n`;
    }
    display(result);
}

// --- TASK 7: Company Employee Directory ---
function runTask7() {
    let directoryEmployee = {
        name: "Sarah Jenkins",
        age: "34",
        department: "Engineering",
        salary: "85000",
        experience: "7 Years"
    };

    let result = `--- Employee Directory Lookup (for...in) ---\n`;
    for (let key in directoryEmployee) {
        result += `${key.toUpperCase()}: ${directoryEmployee[key]}\n`;
    }
    display(result);
}

// --- TASK 8: Traffic Signal System ---
function runTask8() {
    let signalColor = prompt("Enter signal color (Red, Yellow, Green):");
    
    if(signalColor) signalColor = signalColor.trim().toLowerCase();

    let instruction = "";

    switch(signalColor) {
        case "red":
            instruction = "Stop";
            break;
        case "yellow":
            instruction = "Ready";
            break;
        case "green":
            instruction = "Go";
            break;
        default:
            instruction = "Invalid Signal";
    }
    display(`Signal Entered: ${signalColor ? signalColor : "None"}\nAction: ${instruction}`);
}

// --- TASK 9: Age Category Checker 
function runTask9() {
    let age = parseInt(prompt("Enter your age:"));
    let category = "";

    if (isNaN(age) || age < 0) {
        category = "Invalid Age entered.";
    } else if (age <= 12) {
        category = "Child";
    } else if (age <= 19) {
        category = "Teenager";
    } else if (age <= 59) {
        category = "Adult";
    } else {
        category = "Senior Citizen";
    }
    display(`Age: ${age}\nCategory: ${category}`);
}

//task 10
function runTask10() {
    let employeeName = prompt("Enter Employee Name:");
    let attendanceInput = prompt("Enter Attendance (Present/Absent):");
    
    if(attendanceInput) attendanceInput = attendanceInput.trim().toLowerCase();

   
    let statusText = (attendanceInput === "present") ? "Present" : "Absent";

    display(`Welcome ${employeeName}\nAttendance: ${statusText}`);
}