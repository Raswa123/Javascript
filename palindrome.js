//w.a.p to check if a number is palindrome

const prompt=require('prompt-sync')({signint:true})
let num=prompt('enter a number:')
console.log(num);
let input=num
let digit
let rev=0


while(num>0){
    digit=num%10
    rev=rev*10+digit
    num=Math.floor(num/10)
}
console.log(rev);

if(rev==input){
    console.log(`${input} is a palindrome.`);
    
}
else{
        console.log(`${input} is not a palindrome.`);

}

