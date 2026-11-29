class ListNode<V = unknown> {
  public value: V;
  public next: ListNode<V> | null;

  constructor(value: V, next: ListNode<V> | null = null) {
    this.value = value;
    this.next = next;
  }
}

class LinkedList {
  private $head: ListNode<number>;
  private $tail: ListNode<number>;

  private $list: number[][];

  constructor() {
    this.$head = new ListNode(-1);
    this.$tail = this.$head;
  }

  /**
   * @param {number} index
   * @return {number}
   */
  get(index: number): number {
    let idx = 0;
    let current = this.$head.next;

    while (current) {
      if (idx === index) {
        return current.value;
      }

      idx++;
      current = current.next;
    }

    return -1;
  }

  /**
   * @param {number} value
   * @return {void}
   */
  insertHead(value: number): void {
    const node = new ListNode(value);

    node.next = this.$head.next;

    this.$head.next = node;

    if (!node.next) {
      this.$tail = node;
    }
  }

  /**
   * @param {number} value
   * @return {void}
   */
  insertTail(value: number): void {
    this.$tail.next = new ListNode(value);
    this.$tail = this.$tail.next;
  }

  /**
   * @param {number} index
   * @return {boolean}
   */
  remove(index: number): boolean {
    let idx = 0;
    let current = this.$head;

    while (idx < index && current) {
      idx++;
      current = current.next;
    }

    if (current && current.next) {
      if (current.next === this.$tail) {
        this.$tail = current;
      }

      current.next = current.next.next;
      return true;
    }

    return false;
  }

  /**
   * @return {number[]}
   */
  getValues(): number[] {
    let current = this.$head.next;
    const res = [];

    while (current) {
      res.push(current.value);
      current = current.next;
    }

    return res;
  }
}
