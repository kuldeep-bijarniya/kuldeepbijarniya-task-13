let number1 = 5;
let number2 = 10;
let number3 = 7;
let number4 = 4;

function  checkEven(number) {
    if(number%2 == 0){
        console.log("The Number " + number + " Is Even");
    }    
    else{
        console.log("The Number " + number + " Is Odd");
    }
}
console.log(checkEven(number1));
console.log(checkEven(number2));
console.log(checkEven(number3));
console.log(checkEven(number4));