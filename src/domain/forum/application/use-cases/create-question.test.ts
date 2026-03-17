import assert from "node:assert";
import { describe, it } from "node:test";
import { makeQuestion } from "test/factories/make-question";

void describe("Create a Question", () => {
  void it("should be able to create a question", async () => {
    const question = await makeQuestion({
      content: "Test Content",
      title: "Test Title",
    });

    assert.equal(question.content, "Test Content");
    assert.equal(question.title, "Test Title");
  });
});
