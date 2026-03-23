import assert from "node:assert";
import { describe, it } from "node:test";
import { left, right, type Either } from "./either";

const doSomething = (shouldSuccess: boolean): Either<string, number> =>
  shouldSuccess ? right(10) : left("error");

void describe("Test Either return type", () => {
  void it("should return success", () => {
    const result = doSomething(true);

    if (result.isRight()) {
      console.log(result.value);
    }

    assert.strictEqual(result.isRight(), true);
    assert.strictEqual(result.isLeft(), false);
  });

  void it("should return error", () => {
    const result = doSomething(false);

    assert.strictEqual(result.isRight(), false);
    assert.strictEqual(result.isLeft(), true);
  });
});
