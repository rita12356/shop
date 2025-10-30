let appleCountNode = document.querySelector(`#appleCount`);

let applePriceNode = document.querySelector(`#applePrice`);

let totalNode = document.querySelector('#total');

 let totasNode = document.querySelector(`#totas`);




let appleCount = appleCountNode.innerHTML; // количество яблок равно 5

let applePrice = applePriceNode.innerHTML; // стоимость равно 20




 

 


totalNode.innerHTML = appleCount * applePrice; // 20 * 5
totasNode.innerHTML = applePrice; // стоимость 1 яблока
 
let cheeseCountNode = document.querySelector(`#cheeseCount`);

let cheesePriceNode = document.querySelector(`#cheesePrice`);

let eggsCountNode = document.querySelector(`#eggsCount`);

let eggsPriceNode = document.querySelector(`#eggsPrice`);


 
 
let toNode = document.querySelector(`#to`);
let btn1Node = document.querySelector(`.btn1`);
let btn2Node = document.querySelector(`.btn2`);
let btn3Node = document.querySelector(`.btn3`);
let btn4Node = document.querySelector(`.btn4`);
let btn5Node = document.querySelector(`.btn5`);
let btn6Node = document.querySelector(`.btn6`);
let result1Node = document.querySelector(`.result1`);
let result2Node = document.querySelector(`.result2`);
let result3Node = document.querySelector(`.result3`);
let result4Node = document.querySelector(`.result4`);
let result5Node = document.querySelector(`.result5`);
let result6Node = document.querySelector(`.result6`);
let totaNode = document.querySelector(`#tota`);
let totNode = document.querySelector('#tot');
let tNode = document.querySelector(`#t`);

let eggsCount = eggsCountNode.innerHTML;
let eggsPrice = eggsPriceNode.innerHTML;

totNode.innerHTML = eggsCount * eggsPrice;
toNode.innerHTML = eggsPrice;

let cheeseCount = cheeseCountNode.innerHTML;
let cheesePrice = cheesePriceNode.innerHTML;
 totaNode.innerHTML = cheeseCount * cheesePrice;
 tNode.innerHTML = cheesePrice;

 

 btn1Node.addEventListener("click", function() {
  result1Node.classList.toggle(`result1`);
 
 });

  btn2Node.addEventListener("click", function() {
  result2Node.classList.toggle(`result2`);
  
 });

  btn3Node.addEventListener("click", function() {
  result3Node.classList.toggle(`result3`);
 
 });

  btn4Node.addEventListener("click", function() {
  result4Node.classList.toggle(`result4`);
 
 });

  btn5Node.addEventListener("click", function() {
  result5Node.classList.toggle(`result5`);
 
 });

btn6Node.addEventListener("click", function() {
  result6Node.classList.toggle(`result6`);
 
 });