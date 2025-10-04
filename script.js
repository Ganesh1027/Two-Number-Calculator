num1 = Number(prompt("enter first number:"));
num2 = Number(prompt("enter second number:"));
result = document.getElementById("result");
document.getElementById("num1").textContent = num1;
document.getElementById("num2").textContent = num2;

function add(){
  result.textContent = "total: " + (num1+num2);
}
function sub(){
  result.textContent = "total:" + (num1-num2);
}
function mul(){
  result.textContent = "total:" + (num1*num2);
}
function div(){
  result.textContent = "total:" + (num1/num2);
}
function mod(){
  result.textContent = "total:" + (num1%num2);
}