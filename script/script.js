// //? Functions
// //? function declaration

// function sayHello(name){
//     console.log('Hello'+ name)
// }
// sayHello('Tania')
// sayHello('Pacifique')
//  function sayHelloworld(){
//     console.log('Hello World')
//  }
//  sayHelloworld()
//  //? Function expression
//   const sayHelloExpr = function (name){
//     console.log('Hello ' = name)
//   }
//   sayHelloExpr('Presley')
//   sayHelloExpr('Irene')

//   //?Arror functions
//   const sayHelloArrow = (name) => {
//     console.log('Hello' + name)
//   }

//   sayHelloArrow('shami')




  // function addNumbers(a, b) {
  //   console.log(a + b)

  //   return a + b
  // }

  // addNumbers(12, 32)


  ///?function calling another function
  // const cutFruitIntoPieces = function (fruit) {
  //   return fruit + 4  
  // }


  // const makejuiceApples = function (fruit){
  //   const applePieces = cutFruitIntoPieces(fruit)

  // return applePieces
  // }

  //   const result = makejuiceApples(4)
  //   console .log(
  //     `The apples juice has been produced, made of ${result} apple pieces`
  //   )



  //? ALLEYS
  // let names = ['Aaron' ,'Bwiza', 'Beulla' ]
  // console.log(names)


//FOR LOOP
  // for (let i = 1; i <= 20; i++){
  //   console.log(i);
    
  // }
  // console.log('********************');


//WHILE LOOP
  // let i = 1
  // while (i <= 100){
  //   console.log(i);
  //   i++
    
  // }


  // DO WHILE LOOP
  // console.log("///////////////////////////////////////")
  // let j =6
  // do{
  //   console.log(j)
  //   j++
  // } while(j<= 5)


  //  let names =["Aaron", "Bwiza", "Beulla"]

  //   console.log(names);
  
  // let i =0;
  //  while(i<= 2){
  //   console.log(names[i]);
  //   i++
  //  }
   



  //? FOR OF LOOP
  //   for( const value of names){
  //      if(value ==="Bwiza") console.log(value)
  //     //  break;
  // }

  //? OBJECTS
//  let PersonObj= {
//   Firstname : "Tania" ,
//   Secondname : "Rukundo",
//   Age :"16",
//   birthYear: 2010,
//   calcAge: function() {

//   return new Date ().getFullYear() - this.birthYear;
// },
//  };
//  console.log(PersonObj.calcAge());

//!Document object model(DOM) is a set of properties and methods that the browser gives access to which we can use to manipulate the content or styles in the browser

//!API stands for Application Programming Interface.



//?selecting elements
const h1 = document .querySelector("h1");
const p = document .querySelector(".content");
const btn = document .querySelector("#btn");
console.log(h1);
console.log(p);
console.log(btn);

 
console.log(h1 .textContent);
h1.textContent = "WE're leaving",
h1.style.color = "green";
 h1.style.background = "orange";
 h1.style.fontSize = "50px";
 h1.classList.add("h1styles","h1");

const links = document .querySelectorAll("a");
console.log(links);

//?EVENTS
btn.addEventListener("click", function () {

  p.style.color = "red";

  btn.textContent = "Clicked";
}) 
btn.addEventListener("mouseleave", function() {
  p.style.color = "black";
})
