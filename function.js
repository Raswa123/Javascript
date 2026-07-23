// greet()
// function greet(){
//     console.log("Hello Newyork!!!!");   
// }

// function add(a,b){
//     console.log(`${a}+${b}=${a+b}`);
    
// }
// add(39,89)

// function multiply(a,b){
//     return a*b
// }
// console.log(multiply(2,3));


// let greeting=function(){
//     console.log("Hello");
    
// }
// greeting()

// const gt=()=>{
//     console.log("Melcow");
    

// }
// gt()

// const mul=(a,b)=>a*b
//     console.log(mul(4,3));



// //timeout    
// function gr(name){
//     console.log("hello"+name);
    
// }
// function processUser(callback){
//     callback('Nithin')
// }
// processUser(gr)

// setTimeout (function(){
//     console.log("hi.....hlo!!!!!!!");
    
// },2000)



// //nested fn
// function parent(){
//     let parentData="parentData"
//     console.log(`parent data:${parentData}`);

//     function child(){
//         let childData="childData"
//         console.log(`parent data:${parentData}`);
//         console.log(`child data:${childData}`);
//     }
//     child()
// }
// parent()

// //closure property
//     function outer(){
//         let x="po"
//         function inner(){
//             console.log(x);
            
//         }
//         return inner
//     }
// let output=outer()
// output()


function factorial(n){
      if (n==0 || n==1){
        return 1
      }
      return n*factorial(n-1)
}
console.log(factorial(5));
