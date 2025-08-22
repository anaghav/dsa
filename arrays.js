/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function(nums) {
    let pointer = 0;
    for(let i=1; i<nums.length; i++){
        if(nums[i] !== nums[pointer]){
            nums[pointer+1]=nums[i];
            pointer++;
        }
    }
    return pointer+1;
};

/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var moveZeroes = function(nums) {
    let pointer = 0;
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] !== 0) {
            if (i !== pointer) {
                let temp = nums[pointer];
                nums[pointer] = nums[i];
                nums[i] = temp;
            }
            pointer++;
        }
    }
};

/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumDifference = function(nums) {
    let maxDiff = -1;
    let minVal = nums[0];
    for(let i=1; i<nums.length; i++){
        if(nums[i] > minVal){
            let diff = nums[i] - minVal;
            if(diff > maxDiff){
                maxDiff = diff;
            }
        }
        if(nums[i]<minVal){
            minVal=nums[i];
        }
    }
    return maxDiff;
    
};

/**
 * @param {number[]} height
 * @return {number}
 */
var trap = function(height) {
    let left = 0;
    let right = height.length - 1;
    let leftMax = 0;
    let rightMax = 0;
    let rainwater = 0;

    while (left < right) {
        if (height[left] < height[right]) {
            if (height[left] >= leftMax) {
                leftMax = height[left];
            } else {
                rainwater += leftMax - height[left];
            }
            left++;
        } else {
            if (height[right] >= rightMax) {
                rightMax = height[right];
            } else {
                rainwater += rightMax - height[right];
            }
            right--;
        }
    }

    return rainwater;
};

/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSubArray = function(nums) {
    let sum = nums[0];
    let currentSum = nums[0];
    for(let i=1; i<nums.length; i++){
        currentSum = Math.max(currentSum + nums[i], nums[i]);
        sum = Math.max(sum, currentSum);
    }
    return sum;
};


/**
 * @param {}
 * @return {number}
 */
var maxAppearing = function(){
    let left = [1, 2, 4];
    let right = [4, 5, 7];
    let size = left.length;
    let freq = new Array(100).fill(0);

    for(let i=0; i<size; i++){
        freq[left[i]]++;
        freq[right[i]+1]--;
    }
    console.log('log1', freq);
    let res=0;
    for(let i=1; i<freq.length; i++){
        freq[i]=freq[i-1]+freq[i];
        if(freq[i] > freq[res]){
            res = i;
        }
    }
    return res;
}

/**
 * @param {number[]} nums
 * @return {number}
 */
var pivotIndex = function(nums) {
    let ss = 0;
    for(let i=0; i<nums.length; i++){
        ss += nums[i];
    }
    let ps=0;

    for(let i=0; i<nums.length; i++){
        ps += nums[i];
        if(ps === ss){
            return i;
        }else{
            ss -= nums[i];
        }
    }
    return -1;
};

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarraySum = function(nums, k) {
    let count = 0;
    let ps = 0;
    const countMap = new Map();
    countMap.set(0, 1);

    for (let num of nums) {
        ps += num;

        // Check how many times (ps - k) appeared before
        count += countMap.get(ps - k) || 0;

        // Update count of current prefix sum
        countMap.set(ps, (countMap.get(ps) || 0) + 1);
    }
    return count;
};
