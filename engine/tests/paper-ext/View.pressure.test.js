import { describe, it, expect } from "vite-plus/test";
import "../../dist/wickengine";
const paper = Wick.View.paperScope;

describe("Paper.View.pressure", function () {
  it("pressure should be 1 initially", function () {
    expect(paper.view.pressure).to.equal(1);
  });
});
