//w.a.p to check a 3 digit number is armstrong or not
const prompt=require('prompt-sync')({signint:true})
let num=prompt('enter a number:')
console.log(num);
let digit
let out=0
let input=num


while(num>0){
digit=num%10
out=out+(digit**3)
num=Math.floor(num/10)
}
console.log(out);
if(out==input){
    console.log(`${input} is armstrong.`);
    
}
else{
        console.log(`${input} is not  armstrong.`);

}