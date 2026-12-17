class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s, t) {
        // let map = new Map();
        // for(let i=0;i<t.length;i++) {
        //     map.set(t[i], (map.get(t[i]) || 0) + 1);
        // }
        // let start = 0, len = Infinity
        // for(let i=0;i<s.length;i++) {
        //     let newMap = new Map();
        //     for(let j=i;j<s.length;j++) {
        //         newMap.set(s[j], (newMap.get(s[j])|| 0) + 1)

        //         let valid = true
        //         for(let [key, count] of map) {
        //             if((newMap.get(key)||0) < count) {
        //                 valid = false
        //                 break
        //             }
        //         }
        //         if(valid) {
        //             if(j-i+1 < len) {
        //                 start = i;
        //                 len = j-i+1
        //             }
        //             break;
        //         }
        //     }
        // }
        // return len === Infinity ? "" : s.substring(start, start + len);

        let tcount = new Map();
        for(let i=0;i<t.length;i++) {
            tcount.set(t[i], (tcount.get(t[i]) || 0) + 1);
        }

        let left = 0, formed = 0, start = 0, len = Infinity; 
        let need = tcount.size;
        let have = new Map();
        for(let right=0;right<s.length;right++) {
           let c = s[right]
           have.set(c, (have.get(c) || 0)+1)

           if(tcount.get(c) && have.get(c) === tcount.get(c)) {
            formed++;
           }
           while(formed === need) {
                if(right-left + 1 < len) {
                    start = left
                    len = right-left + 1
                }
                let l = s[left];
                have.set(l, (have.get(l)-1))
                if(tcount.has(l) && have.get(l) < tcount.get(l)) {
                    formed--
                }
                left++;
           }
        }
        return len === Infinity ? "" : s.substring(start, start + len);
    }
}
