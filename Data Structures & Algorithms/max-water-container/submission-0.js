class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let left = 0, right = heights.length-1;
        let maxArea = 0, area = 0;// area = 2, maxArea = 36, left = 1, right = 1

        while(left < right) {
            area = Math.min(heights[left], heights[right]) * (right - left);
            if(area > maxArea) maxArea = area;
            if(heights[left] < heights[right]) left++;
            else right--;
        }
        return maxArea
    }
}
