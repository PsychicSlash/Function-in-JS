function greetings(name,message){
    let msg = `Hello ${name}, ${message}!`;
    document.getElementById("msg1").innerHTML = msg;
};

let x = 10;
function add1(a,b){
    let y = 11;
    document.getElementById("msg2").innerHTML = a+b+x+y;
};
let add2 = function(a,b){
    document.getElementById("msg2").textContent = a+b+x;
};
let add3 = (a,b) => {
    document.getElementById("msg2").innerHTML = a+b+x
};
document.writeln(`I am x = ${x}`);