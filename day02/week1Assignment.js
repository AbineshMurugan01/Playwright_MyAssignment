

var a= 10;
var a=20; //redeclaration is allowed in var and reassigning is also allowed
console.log(a);

let b= 20;
b=30;//redeclaration is not allowed in let but reassigning is allowed
console.log(b);

const c= 30;
//c=40; //redeclaration is not allowed in const and reassigning is also not allowed
console.log(c);

//Block scope
{var x =1; let y=2; const z=3;  }

//console.log(x); //1
//console.log(y); //ReferenceError: y is not defined
//console.log(z); //ReferenceError: z is not defined

//Hoisting
console.log(d); //undefined when var is used
let d=10        //RefrenceError: Cannot access d before initialization when let is used