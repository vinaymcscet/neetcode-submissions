class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */ // profit = 6, maxProfit = 6
    maxProfit(prices) {
        // let maxProfit = 0;
        // for(let i=0;i<prices.length;i++) {
        //     let profit = 0;
        //     for(let j=i+1;j<prices.length;j++) {
        //        profit = prices[j] - prices[i];
        //        maxProfit = Math.max(maxProfit, profit);
        //     }
        // }
        // return maxProfit;

        let maxProfit = 0, minPrice = prices[0], profit = 0;
        for(let i=1;i<prices.length;i++) {
            minPrice = Math.min(minPrice, prices[i]);
            profit = prices[i] - minPrice;
            maxProfit = Math.max(maxProfit, profit)
        }
        return maxProfit
    }
}
