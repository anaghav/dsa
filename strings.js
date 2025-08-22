function leftMostRepeatingChar() {
    let str = 'abcddc';
    let arr = new Array(250).fill(0);
    let i;
    for(i = 0; i<str.length; i++){
        arr[str.charCodeAt(i)]++;
    }
    for(i = 0; i<str.length; i++){
        if (arr[str.charCodeAt(i)] > 1){
            return i;
        }    
    }
    return -1;
}

function leftMostNonRepeatingChar() {
    let str = 'abcbddcaf';
    let arr = new Array(250).fill(0);
    let i;
    for(i = 0; i<str.length; i++){
        arr[str.charCodeAt(i)]++;
    }
    for(i = 0; i<str.length; i++){
        if (arr[str.charCodeAt(i)] === 1){
            return i;
        }    
    }
    return -1;
}


function reverse(str, start, end){
    console.log('swap:'+ start + ':' + end)
    let temp;
    while(start < end){
        temp = str[start];
        str[start] = str[end];
        str[end] = temp;
        start++;
        end--;
    }
    console.log(str);
    return str;
}

function reverseOrderOfWords(){
    let str = "Hey I am Anagha".split("");

    // Uses O(n) auxialliary space
    // let arr = str.split(' ');
    // return arr.reverse().join(' ');

    let start = 0;
    for(let i=0; i<=str.length; i++){
        if(str[i] === ' ' || i === str.length){       
            str = reverse(str, start, i-1);
            console.log('i='+ i + '-'+str);
            start = i+1;
        }
    }

    return str.reverse().join('');
}

console.log(reverseOrderOfWords());

