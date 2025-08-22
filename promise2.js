class MyPromise {

  constructor(executor) {
    this.result = null;
    this.thenCallBack = [];
    this.catchCallBack = null;
    this.fullfilled = false;
    this.rejected = false;

    this.resolve = function(value) {
        result = value;
        fullfilled = true;
        if(typeof thenCallBack === 'function'){
            thenCallBack(value);
        }
        return this;
    }
  
    this.reject = function(value) {
        result = value;
        rejected = true;
        if(typeof catchCallBack === 'function'){
            catchCallBack(value);
        }
        return this;
    }

    executor(this.resolve, this.reject);
  }
  
  then(onFulfilled, onRejected) {
    let res;
    this.thenCallBack = onFulfilled;
    this.catchCallBack = onRejected;
    if(this.fullfilled){
      res = onFulfilled(result);
      return MyPromise.resolve(res);
    }else if(this.rejected){
      res = onRejected(result);
      return MyPromise.reject(res);
    }
  }
  
  catch(onRejected) {
    let res;
    this.catchCallBack = onRejected;
    if(this.rejected){
        res = onRejected(result);
        return MyPromise.reject(res);
    }
  }

}

let promise1 = new MyPromise((resolve, reject) => {
  setTimeout(() => {
    resolve('done!');
  }, 1000);
});
promise1.then(res => console.log('Result1:', res)).then(res => console.log('Result2:', res));