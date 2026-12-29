function addition(n1,n2){
    console.log("Addition is :",n1+n2);
}

function sub(n1,n2){
    console.log("Subtraction is :",n1-n2);
}

function division(n1,n2){
    console.log("Division is :",n1/n2);
}

function multiplication(n1,n2){
    console.log("Multiplication is :",n1*n2);
}


// Convert into Module using ES5 Method 

module.exports = { addition,sub,multiplication,division };