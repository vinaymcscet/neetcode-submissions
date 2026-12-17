class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    maxSlidingWindow(nums, k) {
        // let n = nums.length, result = [];
        // for(let i=0;i<=n-k;i++) {//n-k = 7-3=4
        //     let  max = -Infinity
        //     for(let j=i;j<i+k;j++) {
        //         max = (Math.max(max, nums[j]));
        //     }
        //     result.push(max)
        // }
        // return result;

        let n = nums.length, result = [];
        let left = 0, max = -Infinity, deque = [];
        for(let right = 0;right < n;right++) {
            while(deque.length > 0 && nums[deque[deque.length-1]] <= nums[right]) {
                deque.pop();
            }
            deque.push(right)
            if(deque[0] <= right - k) {
                deque.shift();
            }
            if(right >= k-1) {
                result.push(nums[deque[0]])
            }
        }
        return result;
    }
}
