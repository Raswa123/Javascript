// 5.armstrong


const prompt=require('prompt-sync')({signint:true})
let num=prompt('enter a number:')
console.log(num);
let digit
let out=0
let input=num
let count=num.toString().length


while(num>0){
digit=num%10
out=out+(digit**count)
num=Math.floor(num/10)
}
console.log(out);
if(out==input){
    console.log(`${input} is armstrong.`);
    
}
else{
        console.log(`${input} is not  armstrong.`);

}