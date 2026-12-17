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
                stack.push(token)
            } else {
                let tok1 = stack.pop()
                let tok2 = stack.pop()
                if(token === '+') operation = Number(tok2) + Number(tok1);
                else if(token === '-') operation = Number(tok2) - Number(tok1);
                else if(token === '*') operation = Number(tok2) * Number(tok1);
                else operation = Math.trunc(Number(tok2) / Number(tok1));
                stack.push(operation)
            }
        }
        return stack[stack.length-1]
    }
}
