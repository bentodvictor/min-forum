import assert from "node:assert";
import { describe, it } from "node:test";
import { WatchedList } from "./watched-list";

class NumberWatchedList extends WatchedList<number> {
  compareItems(a: number, b: number): boolean {
    return a === b;
  }
}

void describe("Watched list", () => {
  void it("should be able to create a watched list with initial items", () => {
    const list = new NumberWatchedList([1, 2, 3]);

    assert.equal(list.currentItems.length, 3);
  });

  void it("should be able to add new items to the list", () => {
    const list = new NumberWatchedList([1, 2, 3]);

    list.add(4);
    assert.equal(list.currentItems.length, 4);
    assert.deepStrictEqual(list.getNewItems(), [4]);
  });

  void it("should be able to remove items from the list", () => {
    const list = new NumberWatchedList([1, 2, 3]);

    list.remove(2);

    assert.equal(list.currentItems.length, 2);
    assert.deepStrictEqual(list.getRemovedItems(), [2]);
  });

  void it("should be able to add an item even if it was removed before", () => {
    const list = new NumberWatchedList([1, 2, 3]);

    list.remove(2);
    list.add(2);

    assert.equal(list.currentItems.length, 3);
    assert.deepStrictEqual(list.getRemovedItems(), [2]);
    assert.deepStrictEqual(list.getNewItems(), []);
  });

  void it("should be able to remove an item even if it was added before", () => {
    const list = new NumberWatchedList([1, 2, 3]);

    list.add(4);
    list.remove(4);

    assert.equal(list.currentItems.length, 3);
    assert.deepStrictEqual(list.getRemovedItems(), []);
    assert.deepStrictEqual(list.getNewItems(), []);
  });

  void it("should be able to updated watched list items", () => {
    const list = new NumberWatchedList([1, 2, 3]);

    list.update([1, 3, 5]);

    assert.deepStrictEqual(list.getRemovedItems(), [2]);
    assert.deepStrictEqual(list.getNewItems(), [5]);
  });
});
