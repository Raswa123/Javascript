for(i=1;i<=10;i++){
    console.log(i);
}


//w.a.p to print from 10 to 5
for(i=10;i>=5;i--){
    console.log(i);
}


//w.a.p to find factorial of a number
const prompt=require('prompt-sync')({signint:true})
let num=prompt('enter a number:')
// console.log(num);

let fact=1
 for(let i=num; i>=1;i--){
    // console.log(i);
    
    fact=fact*i

 }
 console.log(fact);
 



