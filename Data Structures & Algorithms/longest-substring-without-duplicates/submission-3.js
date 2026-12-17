class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        // let maxLen = 0// maxLen = 3
        // for(let i=0;i<s.length;i++) {
        //     let set = new Set();
        //     for(let j=i;j<s.length;j++) {
        //         if(set.has(s[j])) break;
        //         set.add(s[j]);
        //         maxLen = Math.max(maxLen, j-i+1)
        //     }
        // }
        // return maxLen;

        let set = new Set();//pwwkew, len = 3, left = 1, right = 3
        let left = 0, maxLen = 0;
        for(let right = 0;right < s.length;right++) {
            while(set.has(s[right])) {
                set.delete(s[left])
                left++;
            }
            set.add(s[right]);
            maxLen = Math.max(maxLen, right-left + 1);
        }
        return maxLen;
    }
}
