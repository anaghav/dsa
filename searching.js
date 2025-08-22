/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var search = function(arr, target) {
    let low = 0;
    let high = arr.length-1;
    let mid;
    while(low<=high){
        mid = Math.floor(low + (high-low)/2);
        if(arr[mid]===target){
            return mid;
        } else if(arr[mid]>target){
            high = mid-1;
        } else{
            low = mid+1;
        }
    }
    return -1;
};


function binarySearch(arr, target, low, high) {
    let mid = Math.floor(low + (high-low)/2);
    if(low>high){
        return -1;
    }
    if(arr[mid] === target){
        return mid;
    }else if(arr[mid] > target){
        return binarySearch(arr, target, low, mid-1);
    }else{
        return binarySearch(arr, target, mid+1, high);
    }
};

function rotatedSortedArraySearch(nums, target) {
    let low=0;
    let high=nums.length-1;
    let mid;
    while(low<=high){
        mid = Math.floor(low + (high-low)/2);
        if(nums[mid] === target){
            return mid;
        }
        if(nums[mid] >= nums[low]){
            if(target >= nums[low] && target < nums[mid]){
                high=mid-1;
            }else{
                low=mid+1;
            }
        }else{
            if(target > nums[mid] && target <= nums[high]){
                low=mid+1;
            }else{
                high=mid-1;
            }
        }

    }
    return -1;
};

/**
 * @param {number[]} nums
 * @return {number}
 */
var findPeakElement = function(nums) {
    let low = 0;
    let high = nums.length-1;
    let mid;
    while(low<=high){
        mid = Math.floor(low + (high-low)/2);
        if((mid===0 || nums[mid-1]<= nums[mid]) && 
        (mid===nums.length-1 || nums[mid] >= nums[mid+1])){
            return mid;
        }
        if(mid > 0 && nums[mid-1]>nums[mid]){
            high = mid-1;
        }else{
            low = mid+1;
        }
    }
    return -1;
};


/**
 * @param {number} num
 * @return {number}
 */
var mySqrt = function(num) {
    let low = 0;
    let high = num;
    let mid;
    let ans = -1;
    while(low<=high){
        mid = Math.floor(low + (high-low)/2);
        if(mid*mid === num){
            return mid;
        }
        if(mid*mid < num){
            low = mid + 1;
            ans = mid;
        }else{
            high = mid - 1; 
        }
    }
    return ans
};



