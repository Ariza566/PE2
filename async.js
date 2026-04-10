// console.log("Before");
// console.log("After");

// function getdata(){
//     setTimeout(()=>{
//     console.log("Inside setTimeout");}
//     ,2000);
//     }
// getdata();  
// console.log("End");
//callback hell (IMPORTANT)
//
//Fetch and axias are used to fetch data from an API. They are asynchronous functions that return a promise. We can use .then() to handle the response and .catch() to handle errors.


// let promise=new Promise((resolve,reject)=>{
//     let success=true;
//     if(success){
//         resolve("Promise resolved successfully");
//     }else{
//         reject("Promise rejected");
//     }
// })
//fetch by default returns a promise


//TOPIC=ONSUMING PROMISES
// fetch("")
// .then()
// .catch()

fetch("https://jsonplaceholder.typicode.com/users")//method to fetch data from an API
.then(response=>response.json())//response receive krega
// .then(data=>console.log(data))//data receive krega... place what we want to with data
.then(users=>{
    users.forEach((index)=>console.log(index))
})

.catch(error=>console.log(error))//to handle error if any occurs