class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures) {
        // let result = new Array(temperatures.length).fill(0), n=temperatures.length;

        // for(let i=0;i<n;i++) {
        //     for(let j=i+1;j<n;j++) {
        //         if(temperatures[j] > temperatures[i]) {
        //             result[i] = j-i;
        //             break;
        //         }
        //     }
        // }
        // return result;

         let result = new Array(temperatures.length).fill(0), n=temperatures.length;
         let stack = [];
         for(let i=0;i<n;i++) {
            while(stack.length > 0 && 
            temperatures[i] > temperatures[stack[stack.length-1]]) {
                let top = stack.pop()
                result[top] = i - top
            }
            stack.push(i);
         }
         return result;
    }
}
