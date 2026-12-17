class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        let stack = [];
        let pairs = {')': '(', ']': '[', '}': '{'};

        for(let char of s) {
            if(!pairs[char]) {
                stack.push(char)
            } else {
                if(stack.length === 0 || stack[stack.length-1] !== pairs[char]) return false
                stack.pop();
            }
        }
        return stack.length === 0;
    }
}
