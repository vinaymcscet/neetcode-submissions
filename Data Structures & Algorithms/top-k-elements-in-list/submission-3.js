class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        // let map = new Map();
        // for(let i=0;i<nums.length;i++) {
        //     map.set(nums[i], (map.get(nums[i]) || 0)+1)
        // }
        // let sortedEntries = [...map.entries()].sort((a, b) => b[1]-a[1]);
        // return sortedEntries.slice(0, k).map((value) => value[0])
        let map = new Map();
        for(let i=0;i<nums.length;i++) {
            map.set(nums[i], (map.get(nums[i]) || 0)+1)
        }
        let bucketMap = Array.from({length: nums.length + 1}, () => []);
        for(let [key, freq] of map) {
            bucketMap[freq].push(key)
        }
        let result = []
        for(let i = bucketMap.length-1;i>0;i--) {
            result.push(...bucketMap[i]);
            if(result.length >= k) break;
        }
        return result;
    }
}
