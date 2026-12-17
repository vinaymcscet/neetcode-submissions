class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        
        // let maxLen = 0;
        // for(let i=0;i<s.length;i++) {
        //     let count = new Array(26).fill(0);
        //     let maxFreq = 0;
        //     for(let j=i;j<s.length;j++) {
        //         let idx = s.charCodeAt(j) - 65;
        //         count[idx]++;
        //         maxFreq = Math.max(maxFreq, count[idx]);
        //         if((j-i+1) - maxFreq <=k) {
        //             maxLen = Math.max(maxLen, (j-i+1))
        //         }
        //     }
        // }
        // return maxLen

        let count = new Map();
        let maxLen = 0, maxFreq = 0, left = 0;
        for(let right=0;right<s.length;right++) {
            count.set(s[right], (count.get(s[right])|| 0) + 1)
            maxFreq = Math.max(maxFreq, count.get(s[right]))
            if((right - left+1) - maxFreq <= k) {
                maxLen = Math.max(maxLen, (right - left+1));
            } else {
                count.set(s[left], count.get(s[left]) - 1);
                left++;
            }
        }
        return maxLen
    }
}
