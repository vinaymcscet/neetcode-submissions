class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens) {
        let stack = [];
        let operators = ["+", "-", "*", "/"]
        for(let token of tokens) {
            if(!operators.includes(token)) {
                stack.push(Number(token))
            } else {
                let opr1 = stack.pop();
                let opr2 = stack.pop();

                if(token === "+") stack.push(opr2 + opr1);
                else if(token === "-") stack.push(opr2 - opr1);
                else if(token === "*") stack.push(opr2 * opr1);
                else if(token === "/") stack.push(Math.trunc(opr2 / opr1));
            }
        }
        return stack[stack.length-1];
    }
}
