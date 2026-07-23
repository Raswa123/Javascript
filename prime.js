//w.a.p to check prime or not
const prompt=require('prompt-sync')({signint:true})
let num=prompt('enter a number:')

let isPrime=true
for(let i=2;i<num;i++){
    if(num%i==0){
        isPrime=false
        break
    }
}
console.log(isPrime?`${num} is prime`:`${num} is not prime`);





//w.a.p to find GCD of 2 numbers