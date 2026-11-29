class DynamicArray {
  private $size = 0;
  private $items: number[];
  private $capacity: number;

  /**
   * @constructor
   * @param {number} capacity
   */
  constructor(capacity: number) {
    this.$capacity = Math.max(0, capacity);
    this.$items = Array.from({ length: this.$capacity })
  }

  /**
   * @param {number} i
   * @returns {number}
   */
  get(idx: number): number {
    return this.$items.at(idx);
  }

  /**
   * @param {number} i
   * @param {number} n
   * @returns {void}
   */
  set(idx: number, n: number): void {
    if (idx < this.$size) {
        this.$items.splice(idx, 1, n);
    }
  }

  /**
   * @param {number} n
   * @returns {void}
   */
  pushback(n: number): void {
    if (this.$size === this.$capacity ) {
        this.resize()
    }

    this.$items[this.$size] = n
    this.$size++
  }

  /**
   * @returns {number}
   */
  popback(): number {
    this.$size--
    return this.$items[this.$size]
  }

  /**
   * @returns {void}
   */
  resize(): void {
    this.$capacity *= 2
  }

  /**
   * @returns {number}
   */
  getSize(): number {
    return this.$size
  }

  /**
   * @returns {number}
   */
  getCapacity(): number {
    return this.$capacity
  }
}
