const prompt=require('prompt-sync')({signint:true})
let num1=prompt('enter 1st number:')
let num2=prompt('enter 2nd number:')

let gcd=1
for(i=1;i<=num1 && i<=num2;i++){
    if(num1%i===0 && num2%i===0){
        gcd=i
    }
    
}
    console.log("GCD is:",gcd);

    let lcm=(num1*num2)/gcd
    console.log("LCM is:",lcm);
    
