class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        let map = new Map();
        if(!nums.length ) return 0
        for (let i = 0; i < nums.length; i++) {
            map.set(nums[i], i);
        }
        let res = 1;
        for (let num of map.keys()) {
            if(!map.has(num-1)){
                let count = 1
                let curr = num;
                while(map.has(curr+1)){
                    count++;
                    curr++;
                }
                res = Math.max(res, count)
            }

        }
        return res
       
    }
}
