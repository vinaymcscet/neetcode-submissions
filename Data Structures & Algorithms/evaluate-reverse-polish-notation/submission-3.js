class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        let operat = ["+", "*", "-", "/"];
        let stack = [], operation = 0;
        for(let token of tokens) {
            if(!operat.includes(token)) {
                stack.push(Number(token))
            } else {
                let tok1 = stack.pop()
                let tok2 = stack.pop()
                if(token === '+') operation = tok2 + tok1;
                else if(token === '-') operation = tok2 - tok1;
                else if(token === '*') operation = tok2 * tok1;
                else operation = Math.trunc(tok2 / tok1);
                stack.push(operation)
            }
        }
        return stack[stack.length-1]
    }
}
