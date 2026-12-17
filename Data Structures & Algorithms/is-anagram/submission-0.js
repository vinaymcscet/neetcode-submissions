class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !== t.length) return false;
        // brute force
        s = s.split('').sort((a, b) => a.localeCompare(b)).join("")
        t = t.split('').sort((a, b) => a.localeCompare(b)).join("")
        
        for(let i=0;i<s.length;i++) {
            if(s[i] === t[i])  continue;
            else return false;
        }
        return true;
    }
}
// s = aaccerr, t = aaccerr
