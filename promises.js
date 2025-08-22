function job(state){
    return new Promise((resolve, reject)=>{
        if(state){
            resolve('Success!');
        }else{
            reject('Failed!!');
        }
    })

}


let promise = job(true);
console.log('promise:', promise);
promise.then(data => {
    console.log('log1: ', data);
}).then(data => {
    console.log('log2: ', data);
    return 'hello!';
}, err=>{
    console.log('log5: ', err);
}).catch(err => {
    console.log('log3: ', err);
}).then(data => {
    console.log('log4: ', data);
})


let promise2 = new Promise((resolve, reject)=>{
    resolve(1);
    throw 'Error Occured !!';
})

promise2.then(data => console.log('log6: ', data)).catch(err => console.log('log7: ', err))



// ---------------------------------------------------------------------------------------------------------------- //

let val;
const firstPrommise = new Promise((resolve, reject)=>{
    reject('First Promise');
});

const secondPrommise = new Promise((resolve, reject)=>{
    resolve(firstPrommise.catch(err => err));
});

secondPrommise.then(data => {
    console.log('log8: ', data);
    val = data;
});

console.log('log9: ', val);


// ------------------------------------------------------------------------------------------------------------------- //


const timerPromise = new Promise(function(resolve, reject) {
    resolve(new Error("Whoops!"));
    // setTimeout(() => {
    //     throw new Error("Whoops!");
    // }, 1000);
}).then(res => console.log('log11: ', res)).catch(err => console.log('log10: ', err));


// ------------------------------------------------------------------------------------------------------------------- //


// let rejectPromise = Promise.reject(new Error("oops!"));
// rejectPromise.catch(err => alert('caught'));

// doesn't run: error handled
// window.addEventListener('unhandledrejection', event => alert(event.reason));
