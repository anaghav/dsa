// Bubble Sort
// Largest element moves to the end of the array after each pass.
// We bubble the largest element to the end of the array
// Stable Sorting Algorithm with time complexity O(n*n). If we provide sorted array it takes O(n);

function bubbleSort(){
    // let arr = [2,7,4,10,8];
    let arr = [2,4,6,8];
    let temp;
    let flag = 0;
    for(let i=0; i<arr.length; i++){
        console.log('Pass: ', i);
        for(let j=1; j<arr.length-i; j++){
            if(arr[j-1] > arr[j]){
                temp = arr[j-1];
                arr[j-1]=arr[j];
                arr[j]=temp;
                flag=1;
            }
        }
        if(flag === 0){
            break;
        }
    }
    console.log('Sorted Array: ', arr);
}
// bubbleSort();


// Selection Sort
// We find the first minimum element and put it at the first position, then second and so on
// It is not stable sort. It takes time complexity O(n*n) best and worst case.

function selectionSort(){
    let arr = [4,2,5,7,1,3];
    let min;
    let minIndex;
    for(let i=0; i<arr.length-1; i++){
        min = arr[i];
        minIndex = i;
        for(let j=i+1; j<arr.length; j++){
            if(arr[j] < min){
                min = arr[j];
                minIndex = j;
            }
        }
        arr[minIndex]=arr[i];
        arr[i]=min;
        console.log('Pass: ',i, ': ', arr);
    }
    console.log('Sorted Array: ', arr);
}
// selectionSort();


// Insertion Sort
// Array from 0 to i-1 is always sorted. We insert the ith element at the correct position in the sorted array
// It is stable sort. If we put = here it won't be stable arr[j]>key
// Best case O(n) in sorted array. Worst Case O(n*n) in reverse sorted array. Average case O(n*n)


function insertionSort(){
    let arr = [5,2,3,7,6,9];
    let key, j;
    for(let i=1; i<arr.length; i++){
        key = arr[i];
        j = i-1;
        while(j>=0 && arr[j]>key){
            arr[j+1]=arr[j];
            j--;
        }
        arr[j+1]=key;
    }
    console.log('Sorted Array: ', arr);
}

// insertionSort();

// Merge Sort
// 