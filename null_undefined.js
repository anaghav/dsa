let obj1 = {a: null};
let obj2 = {a: undefined, b: 3};
let obj3 = {a: ['BFE.dev', undefined, 'bigfrontend.dev']}
// console.log(obj2);
// console.log(JSON.parse(JSON.stringify(obj1)));

function undefinedToNull(arg) {
  if(typeof arg === 'object'){
    let str = JSON.stringify(arg);
    console.log(str);
    str = str.replaceAll('undefined', 'null');
    return JSON.parse(str);
  }
}
let a = undefinedToNull({a: undefined, b: 'BFE.dev'});
console.log(a);