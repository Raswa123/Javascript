let numArray=[12,6,18,4,2,23]
//find smallest number
//largest number
//find total sum of array elements

//sum
let sum=0;
for(let i=0;i<numArray.length;i++){
    sum+=numArray[i]
}
console.log(`sum:${sum}`);

//smallest
let smallest=numArray[0]
for(let num of numArray){
    if(num<smallest){
        smallest=num
    }
}
console.log(`smallest number is:${smallest}`);

//largest
let largest=numArray[0]
for(let num of numArray){
    if(num>largest){
        largest=num
    }
}
console.log(`largest number is:${largest}`);

console.log("-----------------------");

const prompt=require('prompt-sync')({signint:true})
let num=prompt("enter a number:")

let numfound=false
for(let a of numArray){
    if(num==a){
        numfound=true;
        break
    }
}
if(numfound){
    console.log(`${num} is found`);
    
}
else{
    console.log(`${num} is not found`);
    
}