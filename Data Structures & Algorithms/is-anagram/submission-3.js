class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length !== t.length) return false;
        // brute force
        // s = s.split('').sort((a, b) => a.localeCompare(b)).join("")
        // t = t.split('').sort((a, b) => a.localeCompare(b)).join("")
        
        // for(let i=0;i<s.length;i++) {
        //     if(s[i] !== t[i]) return false;
        // }
        // return true;

        // optimized 
        let map = new Map();
        for(let i=0;i<s.length;i++) {
            map.set(s[i], (map.get(s[i]) || 0) + 1)
        }
        for(let i=0;i<t.length;i++) {
            if(!map.has(t[i]) || map.get(t[i]) === 0) return false;
            map.set(t[i], map.get(t[i])-1);
        }
        return true;
    }
}

