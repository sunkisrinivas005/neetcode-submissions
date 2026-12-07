class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let left = 0;
        let right = heights.length - 1;
        let maxCount = 0;
        while (left < right) {
            let min = Math.min(heights[left], heights[right]);
            let max = min * (right - left);
            maxCount = Math.max(maxCount, max);
            if (heights[left] < heights[right]) {
                left++;
            } else {
                right--;
            }
        }
        return maxCount;
    }
}
