class Solution {
  /**
   * @param {string[]} strs
   * @return {string[][]}
   */
  groupAnagrams(strs: string[]): string[][] {
    const groups = new Map<string, string[]>();

    for (const word of strs) {
      const key = word.split("").sort().join("");
      const group = groups.get(key);

      group ? group.push(word) : groups.set(key, [word]);
    }

    return Array.from(groups.values());
  }
}
