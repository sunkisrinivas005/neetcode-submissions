class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let final_price = 0;
        let leftMin = prices[0];
        let index = 0
       while(index < prices.length){
        let price = prices[index] - leftMin;
        final_price = Math.max(price, final_price);
        leftMin = Math.min(leftMin, prices[index]);
         index++;
       }
       return final_price
    }
}
