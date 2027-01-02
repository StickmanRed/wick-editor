import { describe, it } from "vite-plus/test";
import "../../dist/wickengine";

describe("Wick.ZIPExport", function () {
  it("should bundle an HTML file successfully", () =>
    new Promise((done) => {
      Wick.ObjectCache.clear();

      var project = new Wick.Project();

      Wick.ZIPExport.bundleProject(project, (_zip) => {
        //saveAs(zip, 'project.zip');
        done();
      });
    }));
});
