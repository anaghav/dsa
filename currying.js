

// This is a JavaScript coding problem from BFE.dev 

/**
 * @param { (...args: any[]) => any } fn
 * @returns { (...args: any[]) => any }
 */
function curry(fn) {
  return function curried(...args){
    if(args.length >= fn.length){
      return fn(...args);
    } else {
      return function(...args2){
        return curried(...args.concat(args2));
      }
    }
  }
}

const join = (a, b, c) => {
   return `${a}_${b}_${c}`
}
const curriedJoin = curry(join)
let a = curriedJoin(1)(2)(3); // '1_2_3'
console.log('a:', a);

console.log(curriedJoin(1, 2)(3));


function outer() {
    let x = 10;
    return function inner() {
        console.log('x:', x);
    }
}

let y = outer();
y();











