class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {
        let left = 1,
            right = Math.max(...piles),
            ans = right

        while(left <= right) {
            let mid = left + Math.floor((right-left)/2),
                hours = 0;
            let i=0;
            while(i < piles.length) {
                let current = Math.ceil(piles[i] / mid);
                hours += current;
                i++
            }
            if(hours <= h) {
                ans = mid
                right = mid - 1
            }
            else left = mid + 1
        }
        return ans
    }
}
