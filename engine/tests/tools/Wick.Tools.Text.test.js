import { describe, it } from "vitest";
import "../../dist/wickengine";

describe("Wick.Tools.Text", function () {
  it("should activate without errors", function () {
    var project = new Wick.Project();
    project.tools.text.activate();
  });
});
