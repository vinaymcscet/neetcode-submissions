class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        // let result =[]
        // for(let i=0;i<nums.length;i++) {
        //     let ans = 1
        //     for(let j=0;j<nums.length;j++) {
        //         if(j !== i) {
        //             ans *= nums[j]
        //         }
        //     }
        //     result.push(ans)
        // }
        // return result;

        // let left = [];// [1, 1, 2, 8]
        // left[0] = 1
        // for(let i=1;i<nums.length;i++) {
        //     left[i] = left[i-1] * nums[i-1];
        // }
        // let right = []; // [48, 24, 6, 1]
        // let n = nums.length;
        // right[n-1] = 1
        // for(let i=nums.length-2;i>=0;i--) {
        //     right[i] = right[i+1] * nums[i+1];
        // }
        // let output = []
        // for(let i=0;i<left.length;i++) {
        //     output[i] = left[i] * right[i]
        // }
        // return output

        let output = [];
        output[0] = 1;// [1, 1, 2, 8]
        for(let i=1;i<nums.length;i++) {
            output[i] = nums[i-1] * output[i-1];
        }
        let right = 1; // [48,24, 12, 8], right = 48
        for(let i=nums.length-1;i>=0;i--) {
            output[i] = output[i] * right;
            right = right * nums[i]
        }
        return output
    }
}
