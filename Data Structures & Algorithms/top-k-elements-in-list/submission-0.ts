class Solution {
  /**
   * @param {number[]} nums
   * @param {number} k
   * @return {number[]}
   */
  topKFrequent(nums: number[], k: number): number[] {
    const counts = new Map<number, number>();

    for (const num of nums) {
      counts.set(num, (counts.get(num) ?? 0) + 1);
    }

    return Array.from(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, k)
      .map(([value]) => value);
  }
}
