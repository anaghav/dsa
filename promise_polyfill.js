function MyPromise(executor){

    let fullfilled;
    let rejected;
    let value;
    let onResolve = [];
    let onReject;
    
    function resolve(val){
        fullfilled = true;
        value = val;
        onResolve.forEach(cb => {
            if(typeof cb === 'function'){
                cb(val);
            }
        });
    }

    function reject(val){
        if(typeof onReject === 'function'){
            onReject(val);
        }
        rejected = true;
        value = val;
    }

    this.then = (cb) => {
        if(fullfilled){
            cb(value);
        }else{
            onResolve.push(cb);
        }
        return this;
    }

    this.catch = (cb) => {
        if(rejected){
            cb(value);
        } else {
            onReject = cb;
        }
        return this;
    }

    executor(resolve, reject);

}


let promise1 = new MyPromise((resolve, reject)=> {
    // resolve(1);
    // reject(2);
    setTimeout(()=>{
        resolve(2);
    }, 1000);
});
// promise1.then(res => console.log('Result:', res)).catch(err => console.log('Error: ', err));
promise1.then(res => console.log('Results2: ', res)).then(res => console.log('Results3: ', res));

// let promise2 = new Promise((resolve, reject)=> {
//     resolve(1);
//     // reject(2);
//     // setTimeout(()=>{
//     //     reject(2);
//     // }, 1000);
// });

// promise2.then(res => console.log('Results4: ', res)).then(res => console.log('Results5: ', res));


// new MyPromise((resolve) => {
//     resolve('done');
// }).then(console.log);

// console.log('after');

