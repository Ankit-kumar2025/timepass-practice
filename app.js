// const greet=(name,callback)=>{
//     console.log("hello",name )
//     callback()
// }
// const saygoodbye=()=>{
//     console.log("goodbye dost")
// }

// greet("ankit",saygoodbye)

                        //  call back hell
// const getData=(id,callback)=>{
//     console.log("finding data",id)
//   setTimeout(()=>{
//     console.log("this is your data")
//     if(callback){
//         callback()
//     }

//   },2000)
// }
// getData(1,()=>{
//     getData(2,()=>{
//         getData(3,()=>{
//             getData(4,()=>{
//                 getData(5)
//             })
//         })
//     })
// })
//                   promises

// const getPromise=()=>{
//     return new Promise((resolve, reject) => {
//     console.log("hello ji i am a promise")
//     reject("sucess")
    

        
//     })
// }

// let promise=getPromise()
// promise.then((res)=>{
//     console.log("hello ji",res)
// })
// promise.catch((err)=>{
//     console.log("proble",err)
// })
                  // promise chain


// const getData=(id)=>{
//     return new Promise((resolve, reject) => {
//         console.log("finding data",id)
//         setTimeout(()=>{
//             console.log("this is your data")
//         resolve("success")

//         },2000)
//     })
// }
// getData(1).then((res)=>{getData(2).then((res)=>{
//     getData(3)
// })})




// async await



const getData=(id)=>{
    return new Promise((resolve, reject) => {
         console.log("finding your data")
    setTimeout(()=>{
        console.log("this is your data")
        resolve()
    },2000)
        
    })
   
}
const getalldata=async (params) => {
    await getData(1)
    await getData(2)
    await getData(3)
    
}

getalldata()
 