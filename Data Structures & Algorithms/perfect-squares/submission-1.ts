class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    numSquares(n: number): number {
        const dp: number[] = new Array(n + 1).fill(Infinity)

      dp[0] = 0

      for (let i = 1; i <= n; i++) {
        for (let j = 1; j * j <= i; j++) {
          const square = j * j

          const candidate = dp[i - square] + 1

          if (candidate < dp[i]) {
            dp[i] = candidate
          }
        }
      }


      return dp[n]
    }
}
