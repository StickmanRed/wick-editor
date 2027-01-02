import { describe, it } from "vite-plus/test";
import "../../dist/wickengine";

describe("Wick.HTMLPreview", function () {
  it.skip("should create a popup window correctly", () =>
    new Promise((done) => {
      var project = new Wick.Project();

      Wick.HTMLPreview.previewProject(project, (popupWindow) => {
        popupWindow.close();
        done();
      });
    }));
});
