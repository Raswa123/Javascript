//w.a.p to find following pattern

//input  2    3    4    5
//output 24   369  4936 ?

const prompt=require('prompt-sync')({signint:true})
let num=prompt('enter a number:')
console.log(num);


let input=num
number=0
let out=1

while(out<=num){
number=number*10+out
out++
}
console.log(number*num);
