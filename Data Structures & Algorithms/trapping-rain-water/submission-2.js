class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
        // let water = 0; // water = 0, maxLeft = 0, maxRight = 2, i=0, j=2, k=0
        // for(let i=0;i<height.length;i++) {
        //     let maxLeft = 0, maxRight = 0;
        //     let k = 0
        //     while(k <= i) {
        //         maxLeft = Math.max(maxLeft, height[k]);
        //         k++
        //     }

        //     let j=i
        //     while(j < height.length) {
        //         maxRight = Math.max(maxRight, height[j]);
        //         j++;
        //     }
        //     water += Math.min(maxLeft, maxRight) - height[i]
        // }
        // return water

        // let water = 0, n = height.length;
        // let leftMax = [], rightMax = [];
        // leftMax[0] = height[0];
        // for(let i=1;i<n;i++) {
        //     leftMax[i] = Math.max(leftMax[i-1], height[i])
        // }
        // rightMax[n-1] = height[n-1];
        // for(let i=n-2;i>=0;i--) {
        //     rightMax[i] = Math.max(rightMax[i+1], height[i])
        // }
        // for(let i=0;i<n;i++) {
        //     water += Math.min(leftMax[i], rightMax[i]) - height[i]
        // }
        // return water;

        let water = 0, n = height.length;
        let left = 0, right = n-1, leftMax = 0, rightMax = 0;

        while(left < right) {
            if(height[left] < height[right]) {
                leftMax = Math.max(leftMax, height[left])
                water += leftMax - height[left];
                left++;
            }
            else {
                rightMax = Math.max(rightMax, height[right]);
                water += rightMax - height[right];
                right--
            }
        }
        return water;
    }
}
