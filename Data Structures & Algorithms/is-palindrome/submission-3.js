class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        // let cleaned = s.toLowerCase().replace(/[^a-z0-9]/g, '');
        // let reversed = cleaned.split('').reverse().join('');
        // if(cleaned !== reversed) return false
        // return true;

        // let cleaned = s.toLowerCase().replace(/[^a-z0-9]/g, '')
        // let i=0, j=cleaned.length-1
        // while(i<j) {// i=2, j=4
        //     if(cleaned[i] === cleaned[j]) {
        //         i++;
        //         j--;
        //     }
        //     else return false;
        // }
        // return true

        let i=0, j=s.length-1;
        while(i<j) {// i=2, j=6
            if(/[^a-zA-Z0-9]/.test(s[i])) {
                i++;
                continue;
            }
            if(/[^a-zA-Z0-9]/.test(s[j])) {
                j--;
                continue;
            }
            if(s[i].toLowerCase() !== s[j].toLowerCase()) return false
            i++;
            j--
        }
        return true
    }
}
