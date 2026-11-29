/**
 * Pair class to store key-value pairs
 */
// class Pair {
//     /**
//      * @param {number} key The key to be stored in the pair
//      * @param {string} value The value to be stored in the pair
//      */
//     constructor(key, value) {
//         this.key = key;
//         this.value = value;
//     }
// }

class Solution {
  /**
   * @param {Pair[]} pairs
   * @returns {Pair[][]}
   */
  public insertionSort(pairs: Pair[]): Pair[][] {
    let pairIndex = 0;
    let result: Pair[][] = []

    while (pairIndex <= pairs.length - 1) {
      let targetIndex = pairIndex;

      while (targetIndex > 0 && pairs[pairIndex].key < pairs[targetIndex - 1].key) {
        targetIndex--;
      }

      const [pair] = pairs.splice(pairIndex, 1);
      pairs.splice(targetIndex, 0, pair);

      result.push([...pairs]);

      pairIndex++;
    }

    return result
  }
}
