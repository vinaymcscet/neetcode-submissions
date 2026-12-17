class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {// [2,3,4,4,5,10,20], count = 4, longest = 4, i = 5
        // if(nums.length === 0) return 0;
        // nums = nums.sort((a, b) => a-b);

        // let longest = 1, count = 1;
        // for(let i=1;i<nums.length;i++) {
        //     if(nums[i] === nums[i-1]) continue;
        //     if(nums[i] === nums[i-1] + 1) count++;
        //     else count = 1;
        //     longest = Math.max(longest, count);
        // }
        // return longest;

        let set = new Set(nums); // count = 1, curr = 4, resultCount = 4
        if(nums.length === 0) return 0
        let count = 1, resultCount = 1;
        for(let ch of set) {
            if(set.has(ch-1)) continue;
            let curr = ch;
            while(set.has(curr + 1)) {
                curr++;
                count++;
            }
            resultCount = Math.max(resultCount, count);
            count = 1
        }
        return resultCount
    }
}
