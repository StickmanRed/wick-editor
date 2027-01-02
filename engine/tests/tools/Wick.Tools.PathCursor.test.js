import { describe, it } from "vite-plus/test";
import "../../dist/wickengine";

describe("Wick.Tools.PathCursor", function () {
  it("should activate without errors", function () {
    var project = new Wick.Project();
    project.tools.pathcursor.activate();
  });
});
