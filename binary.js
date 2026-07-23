let numArray=[12,6,18,4,2,23]
numArray.sort((x,y)=>x-y)
console.log(numArray);

const prompt=require('prompt-sync')({signint:true})
let num=prompt("enter a number:")
let l=0
let u=numArray.length-1
let isFound=false
let count=0

while(l<=u){
    count++
    let mid=Math.floor((l+u)/2)
    if(numArray[mid]==num){
        isFound=true
        break
    }
    else if(numArray[mid]<num){
        l=mid+1
    }
    else{
        u=mid-1
    }

}
console.log(`total time:${count}`);
console.log(isFound?`${num} is found`:`${num} is not found`);




