

// 1.fibonacci
// const prompt=require('prompt-sync')({signint:true})
// let num=prompt('enter a number:')
// let a=0
// let b=1

// for(let i=0;i<=num;i++){
//     console.log(a);
    
//     let c=a+b
//     a=b
//     b=c
// }

// 2.number of digit

// const prompt=require('prompt-sync')({signint:true})
// let num=prompt('enter a number:')

// let count=0
// let digit
// while(num>0){
//     digit=num%10
//     num=Math.floor(num/10)
//     count++


// }
// console.log(`no.of digit:${count}`);

// 3.grade system

// const prompt=require('prompt-sync')({signint:true})
// let mark=prompt('enter your marks:')

// if(mark>=90 && mark<=100){
//     console.log("your grade is A");
    
// }
// else if(mark>=80 && mark<=89){
//     console.log("your grade is B");

// }
// else if(mark>=70 && mark<=79){
//     console.log("your grade is C");

// }
// else if(mark>=60 && mark<=69){
//     console.log("your grade is D");

// }
// else if(mark<60){
//     console.log("your grade is F");

// }
// else{
//     console.log("Enter a valid mark");
    
// }


//4.sum of even numbers

// let k=1
// let sum=0
// while(k<=100){
//     if(k%2==0){
//         sum=sum+k
//         console.log(k);
  
//     }
//     k++

// }
// console.log(`the sum is ${sum}`);

// 5.armstrong


// const prompt=require('prompt-sync')({signint:true})
// let num=prompt('enter a number:')
// console.log(num);
// let digit
// let out=0
// let input=num
// let count=num.toString().length


// while(num>0){
// digit=num%10
// out=out+(digit**count)
// num=Math.floor(num/10)
// }
// console.log(out);
// if(out==input){
//     console.log(`${input} is armstrong.`);
    
// }
// else{
//         console.log(`${input} is not  armstrong.`);

// }

//pattern
const prompt=require('prompt-sync')({signint:true})
let num=prompt('enter a number:')
for(let i=1;i<=num;i++){
    let row=""
    for(j=1;j<=num-i;j++){
        row+=" "
    }
        for(let j=1;j<=2*i-1;j++){
        row+="*"
    }
    console.log(row);
}

for(let i=num-1;i>=1;i--){
    let row=""
    for(let j=1;j<=num-i;j++){
        row+=" "
    }
    for(let j=1;j<=2*i-1;j++){
        row+="*"
    }
    console.log(row);
    
}

    
    