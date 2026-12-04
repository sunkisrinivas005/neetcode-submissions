class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const result = [];
        let product = 1;
        let prefix = [];
        let suffix = [];
        for (let i = 0; i < nums.length; i++) {
            prefix[i] = product;
            product *= nums[i];
        }
        product = 1;
        for (let i = nums.length - 1; i >= 0; i--) {
            suffix[i] = product;
            product *= nums[i];
        }

        for (let i = 0; i < nums.length; i++) {
            result[i] = suffix[i] * prefix[i];
        }
        return result;
    }

    // let j = 0
    // while (j < nums.length){
    //     let res = 1;
    //     let i = 0
    //     while( i < nums.length){
    //         if(i != j) {
    //         res *=nums[i]
    //       }
    //       i++
    //     }
    //     result.push(res);
    //     j++
    // }
}
