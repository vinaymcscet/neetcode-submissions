class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let outputStr = ""
        for(let i=0;i<strs.length;i++) {
            let length = strs[i].length;
            outputStr += (length + "#" + strs[i])
        }
        return outputStr;
    }

    /**
     * @param {string} str
     * @returns {string[]} // 5#Hello5#world
     */
    decode(str) {
        let i = 0, result = []
        while(i < str.length) {
            let hashIdx = str.indexOf("#", i)
            let length = Number(str.slice(i, hashIdx))
            let start = hashIdx + 1
            result.push(str.slice(start, start + length));
            i = start + length;
        }
        return result;
    }
}
