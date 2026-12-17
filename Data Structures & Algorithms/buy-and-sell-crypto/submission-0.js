class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */ // profit = 6, maxProfit = 6
    maxProfit(prices) {
        let maxProfit = 0;
        for(let i=0;i<prices.length;i++) {
            let profit = 0;
            for(let j=i+1;j<prices.length;j++) {
               profit = prices[j] - prices[i];
               maxProfit = Math.max(maxProfit, profit);
            }
        }
        return maxProfit;
    }
}
