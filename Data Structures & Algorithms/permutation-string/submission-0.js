class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        if(s1.length  > s2.length) return false;
        let count1 = new Array(26).fill(0);
        for(let i=0;i<s1.length;i++) {
            count1[s1.charCodeAt(i) - 97]++
        }

        for(let i=0;i+s1.length <= s2.length;i++) {
            let count2 = new Array(26).fill(0);
            for(let j=i;j<i+s1.length;j++) {
                count2[s2.charCodeAt(j)-97]++;
            }
            if(count1.join() === count2.join()) return true;
        }
        return false;
    }
}
