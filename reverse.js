//w.a.p to reverse a number

const prompt=require('prompt-sync')({signint:true})
let num=prompt('enter a number:')
console.log(num);

let digit 
let rev=0


while(num>0){
    digit=num%10
    rev=rev*10+digit
    num=Math.floor(num/10)
}
console.log(rev);

