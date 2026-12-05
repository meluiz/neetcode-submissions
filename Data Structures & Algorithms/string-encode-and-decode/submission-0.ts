class Solution {
  /**
   * @param {string[]} strs
   * @returns {string}
   */
  encode(strs: string[]): string {
    const result = strs.map((str) => `${str.length}#${str}`).join("");
    return btoa(result);
  }

  /**
   * @param {string} str
   * @returns {string[]}
   */
  decode(str: string): string[] {
    const result: string[] = [];
    const decoded = atob(str);

    let index = 0;

    while (index < decoded.length) {
      const hashIndex = decoded.indexOf("#", index);

      const start = hashIndex + 1;
      const length = Number(decoded.slice(index, hashIndex));

      result.push(decoded.slice(start, start + length));

      index = start + length;
    }

    return result;
  }
}
