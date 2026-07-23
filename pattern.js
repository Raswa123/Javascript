// for(let i=1;i<=4;i++){
//     let pattern=''

// for(let j=1;j<=4;j++){
//     pattern+=" * "
// }
// console.log(pattern);
// }


// for(let i=1;i<=5;i++){
//     let pattern=''
//     for(k=5;k>=i;k--){
//         pattern+=" "
//     }
//     for(j=1;j<=i;j++){
//         pattern+="* "
//     }
//     console.log(pattern);
    
// }


// for(let i=1;i<=4;i++){
//     let pattern=''
//     for(let j=1;j<=4;j++){
//         pattern+=i+" "
//     }
//     console.log(pattern);
    
// }


// for(let i=1;i<=4;i++){
//     let pattern=''
//     for(let j=1;j<=4;j++){
//         pattern+=j+" "
//     }
//     console.log(pattern);
    
// }

//hollow pattern
// for(let i=1;i<=5;i++){
//     let pattern=''
//     for(k=5;k>i;k--){
//         pattern+=" "
//     }
//     for(j=1;j<=i;j++){
//         if(j==1 ||j==i || i==5){
//         pattern+="* "
//     }
//     else{
//         pattern+="  "
//     }
//     }
//     console.log(pattern);
    
// }


for(let l=1;l<=4;l++){
    let pyramid=''

    for(let m=1;m<=7;m++){
        if(l==4 || l+m==5 || m-l==3){
            pyramid+="*"
        }
        else{
            pyramid+=" "
        }
    }
    console.log(pyramid);
    
}