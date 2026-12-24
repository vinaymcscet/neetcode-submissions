class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    largestRectangleArea(heights) {
        // let maxArea = 0;

        // for(let i=0;i<heights.length;i++) {
        //     let left = i;
        //     while(left-1 >= 0 && heights[left-1] >= heights[i]) left--;
        //     let right = i;
        //     while(right+1 < heights.length && heights[right+1] >= heights[i]) right++;
        //     maxArea = Math.max(maxArea, (right-left+1) * heights[i])
        // }
        // return maxArea

        let maxArea = 0, stack = [];
        for(let i=0;i<= heights.length;i++) {
            while(stack.length > 0 && i === heights.length || heights[stack[stack.length-1]] >= heights[i]){
                let height = heights[stack.pop()]
                const left = stack.length === 0 ? -1 : stack[stack.length-1]
                const width = i-left-1;
                maxArea = Math.max(maxArea, height * width)
            }
            stack.push(i);
        }
        
        // while(stack.length > 0){
        //     let height = heights[stack.pop()]
        //     const left = stack.length === 0 ? -1 : stack[stack.length-1]
        //     const width = heights.length-left-1;
        //     maxArea = Math.max(maxArea, height * width)
        // }
        return maxArea
    }
}
