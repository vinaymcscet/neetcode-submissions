class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */ // i = 1, j = 7, area = 36, maxArea = 36
    maxArea(heights) {
        // let maxArea = 0;
        // for(let i=0;i<heights.length;i++) {
        //     let area = 0
        //     for (let j=i+1;j<heights.length;j++) {
        //         area = Math.min(heights[i], heights[j]) * (j-i);
        //         maxArea = Math.max(area, maxArea)
        //     }
        // }
        // return maxArea;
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
