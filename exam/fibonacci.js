// 1.fibonacci
const prompt=require('prompt-sync')({signint:true})
let num=prompt('enter a number:')
let a=0
let b=1

for(let i=0;i<num;i++){
    console.log(a);
    
    let c=a+b
    a=b
    b=c
}