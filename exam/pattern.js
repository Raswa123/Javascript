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