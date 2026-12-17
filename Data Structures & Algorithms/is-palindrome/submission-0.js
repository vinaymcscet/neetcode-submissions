class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let cleaned = s.toLowerCase().replace(/[^a-z0-9]/g, '');
        let reversed = cleaned.split('').reverse().join('');
        if(cleaned !== reversed) return false
        return true;
    }
}
