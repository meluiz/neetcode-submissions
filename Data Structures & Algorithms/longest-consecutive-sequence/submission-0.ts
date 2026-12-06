class Solution {
  /**
   * @param {number[]} nums
   * @return {number}
   */
  longestConsecutive(nums: number[]): number {
    const numSet = new Set(nums);
    let longest = 0;

    for (const num of numSet) {
      if (numSet.has(num - 1)) {
        continue;
      }

      let current = num;
      let length = 1;

      while (numSet.has(current + 1)) {
        current += 1;
        length += 1;
      }

      longest = Math.max(longest, length);
    }

    return longest;
  }
}
