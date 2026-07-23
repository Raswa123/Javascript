// 2.number of digit

const prompt=require('prompt-sync')({signint:true})
let num=prompt('enter a number:')

let count=0
let digit
while(num>0){
    digit=num%10
    num=Math.floor(num/10)
    count++


}
console.log(`no.of digit:${count}`);