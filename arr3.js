//print the pattern
//input: [3,4,6], [12,5,2]
//output: [10,9,7], [7,14,17]
let sum=0
let output=[]
let input=[3,4,6]
for(let a of input){
    sum+=a
}
for(let a of input){
    output.push(sum-a)
}
console.log(output);

//print duplicate number
let duplicateArray=[1,34,19,10,1,5,19,22]
for(let i=0;i<duplicateArray.length;i++){
    for(let j=i+1;j<duplicateArray.length;j++){
        if(duplicateArray[i]==duplicateArray[j]){
            console.log(duplicateArray[i]);
            break
        }
    }

}



//print the pair whose sum=7
let array=[2,3,4,5]

for(let i=0;i<array.length;i++){
    for(let j=i+1;j<array.length;j++){
        if(array[i]+array[j]==7){
            console.log(`numbers are:${array[i]},${array[j]}`);
            
        }
    }
    
}



//print all the common numbers
let p=[2,5,7,10,14,50]
let q=[12,5,72,1,14,50]

for(let i=0;i<p.length;i++){
    for(let j=0;j<q.length;j++){
        if(p[i]===q[j]){
            console.log(p[i]);
            
        }
    }

}
