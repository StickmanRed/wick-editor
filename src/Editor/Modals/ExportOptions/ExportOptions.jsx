/*
 * Copyright 2020 WICKLETS LLC
 *
 * This file is part of Wick Editor.
 *
 * Wick Editor is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * Wick Editor is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with Wick Editor.  If not, see <https://www.gnu.org/licenses/>.
 */

import React, { useState } from "react";
import ActionButton from "Editor/Util/ActionButton/ActionButton";
import WickModal from "Editor/Modals/WickModal/WickModal";
import WickInput from "Editor/Util/WickInput/WickInput";
import ObjectInfo from "../Util/ObjectInfo/ObjectInfo";
import TabbedInterface from "Editor/Util/TabbedInterface/TabbedInterface";

import "./_exportoptions.scss";

import classNames from "classnames";

// If size is not represented, default to "custom".
const CUSTOM_SIZE_TAG = "custom";
const ADVANCED_SIZES = {
  "1080p": {
    width: 1920,
    height: 1080
  },
  "720p": {
    width: 1080,
    height: 720
  },
  "480p": {
    width: 720,
    height: 480
  }
};
const PLACEHOLDER_NAME = "Filename";

export default function ExportOptions(props) {
  const [exportName, setExportName] = useState(props.projectName || "");
  const [subTab, setSubTab] = useState("Animation");
  const [exportWidth, setExportWidth] = useState(1920);
  const [exportHeight, setExportHeight] = useState(1080);
  const [exportResolution, setExportResolution] = useState("1080p");
  //const [blackBars, setBlackBars] = useState(true);
  const [useAdvanced, setUseAdvanced] = useState(false);

  const resetCustomSize = () => {
    setExportResolution(CUSTOM_SIZE_TAG);
    setExportWidth(720);
    setExportHeight(405);
  };

  /**
   * Creates an item of type and toggles the modal.
   * @param {string} type Either 'GIF', 'VIDEO', 'ZIP', or 'HTML'.
   */
  const createAndToggle = (type) => {
    let name = exportName;
    if (name === "") name = type;

    let args = {
      name,
      width: useAdvanced ? exportWidth : undefined,
      height: useAdvanced ? exportHeight : undefined
    };

    if (type === "GIF") {
      props.exportProjectAsGif(args);
    } else if (type === "VIDEO") {
      props.exportProjectAsVideo(args);
    } else if (type === "ZIP") {
      props.exportProjectAsStandaloneZip(args);
      props.toggle();
    } else if (type === "HTML") {
      props.exportProjectAsStandaloneHTML(args);
      props.toggle();
    } else if (type === "IMAGE_SEQUENCE") {
      props.exportProjectAsImageSequence(args);
    } else if (type === "AUDIO_TRACK") {
      props.exportProjectAsAudioTrack(args);
      props.toggle();
    } else if (type === "IMAGE_SVG") {
      props.exportProjectAsImageSVG(name);
      props.toggle();
    }
  };

  const toggleAdvancedOptionsCheckbox = () => {
    setUseAdvanced(!useAdvanced);
  };

  const updateExportSize = (width, height) => {
    let res = CUSTOM_SIZE_TAG;

    Object.keys(ADVANCED_SIZES).forEach((key) => {
      let size = ADVANCED_SIZES[key];
      if (size.width === width && size.height === height) {
        res = key;
      }
    });

    setExportResolution(res);
    setExportWidth(width);
    setExportHeight(height);
  };

  const updateExportResolutionType = (val) => {
    let value = val.value;

    if (value === CUSTOM_SIZE_TAG) {
      resetCustomSize();
    } else if (ADVANCED_SIZES[value]) {
      let dimensions = ADVANCED_SIZES[value];
      setExportResolution(value);
      setExportWidth(dimensions.width);
      setExportHeight(dimensions.height);
    }
  };

  const renderAdvancedOptions = () => {
    let optionsValues = Object.keys(ADVANCED_SIZES).concat([CUSTOM_SIZE_TAG]);
    let options = optionsValues.map((val) => {
      return { label: val, value: val };
    });

    return (
      <div className="export-modal-advanced-options">
        <div className="export-modal-advanced-checkbox-container">
          <WickInput
            type="checkbox"
            checked={useAdvanced}
            onChange={toggleAdvancedOptionsCheckbox}
            label="Resolution Options"
          />
        </div>
        {useAdvanced && (
          <div className="export-modal-advanced-options-content">
            {/* label is this because overwriting default library react-select */}

            <table>
              <tbody className="advanced-resolution-table">
                <tr>
                  <td>
                    <label
                      htmlFor="advanced-resolution-dropdown"
                      className="export-modal-advanced-option-title"
                    >
                      Export Resolution
                    </label>
                  </td>
                  <td></td>
                  <td></td>
                </tr>

                <tr>
                  <td></td>
                  <td>
                    <label htmlFor="export-width" className="export-modal-resolution-label">
                      Width (px)
                    </label>
                  </td>
                  <td>
                    <label htmlFor="export-height" className="export-modal-resolution-label">
                      Height (px)
                    </label>
                  </td>
                </tr>

                <tr>
                  <td>
                    <WickInput
                      id="advanced-resolution-dropdown"
                      inputProps={{ id: "resolution" }}
                      type="select"
                      value={exportResolution}
                      options={options}
                      onChange={(val) => {
                        updateExportResolutionType(val);
                      }}
                    />
                  </td>
                  <td>
                    <WickInput
                      id="export-width"
                      type="numeric"
                      value={exportWidth}
                      onChange={(val) => {
                        updateExportSize(val, exportHeight);
                      }}
                    />
                  </td>
                  <td>
                    <WickInput
                      id="export-height"
                      type="numeric"
                      value={exportHeight}
                      onChange={(val) => {
                        updateExportSize(exportWidth, val);
                      }}
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  };

  const renderGifObject = () => {
    return (
      <div className={classNames("export-info-item", props.isMobile && "mobile")}>
        <ObjectInfo
          className="export-object-info"
          title="Animated GIF"
          rows={[
            { text: "Creates a .gif file", icon: "check" },
            { text: "No Sound", icon: "cancel" },
            { text: "Not Interactive", icon: "cancel" }
          ]}
        />
        <div className="export-modal-button-container">
          <ActionButton
            color="gray-green"
            action={() => {
              createAndToggle("GIF");
            }}
            text="Export GIF"
          />
        </div>
      </div>
    );
  };

  const renderVideoObject = () => {
    return (
      <div className={classNames("export-info-item", props.isMobile && "mobile")}>
        <ObjectInfo
          className="export-object-info"
          title="Video (Beta)"
          rows={[
            { text: "Creates an .mp4 file", icon: "check" },
            { text: "Has Sound", icon: "check" },
            { text: "Not Interactive", icon: "cancel" }
          ]}
        />
        <div className="export-modal-button-container">
          <ActionButton
            color="gray-green"
            action={() => {
              createAndToggle("VIDEO");
            }}
            text="Export Video (Beta)"
          />
        </div>
      </div>
    );
  };

  const renderStandaloneVideoObject = (componentFn) => {
    return (
      <div>
        {componentFn()}
        {renderAdvancedOptions()}
      </div>
    );
  };

  // Renders the body of the "Animation" tab.
  const renderAnimatedInfo = () => {
    return (
      <div>
        <div className={classNames("export-info-container", props.isMobile && "mobile")}>
          {renderGifObject()}
          {renderVideoObject()}
        </div>
        {renderAdvancedOptions()}
      </div>
    );
  };

  // Renders the body of the "Interactive" tab.
  const renderInteractiveInfo = () => {
    return (
      <div className="export-info-container">
        <div className="export-info-item">
          <ObjectInfo
            className="export-object-info"
            title="ZIP Archive"
            rows={[
              { text: "Fully Interactive", icon: "check" },
              { text: "Works on other sites", icon: "check" },
              { text: "Exports a .zip file", icon: "check" }
            ]}
          ></ObjectInfo>
          <div className="export-modal-button-container">
            <ActionButton
              color="gray-green"
              action={() => {
                createAndToggle("ZIP");
              }}
              text="Export ZIP"
            />
          </div>
        </div>
        <div className="export-info-item">
          <ObjectInfo
            className="export-object-info"
            title="HTML"
            rows={[
              { text: "1-Click open", icon: "check" },
              { text: "Easily share projects", icon: "check" },
              { text: "Exports a .html file", icon: "check" }
            ]}
          ></ObjectInfo>
          <div className="export-modal-button-container">
            <ActionButton
              color="gray-green"
              action={() => {
                createAndToggle("HTML");
              }}
              text="Export HTML"
            />
          </div>
        </div>
      </div>
    );
  };

  // Renders the body of the "Animation" tab.
  const renderImageInfo = () => {
    return (
      <div>
        <div className={classNames("export-info-container", props.isMobile && "mobile")}>
          <div className={classNames("export-info-item", props.isMobile && "mobile")}>
            <ObjectInfo
              className="export-object-info"
              title="Image Sequence"
              rows={[
                {
                  text: "Creates a .zip archive",
                  icon: "check"
                },
                {
                  text: "Exports .png files",
                  icon: "check"
                },
                {
                  text: "Not interactive",
                  icon: "cancel"
                }
              ]}
            />
            <div className="export-modal-button-container">
              <ActionButton
                color="gray-green"
                action={() => {
                  createAndToggle("IMAGE_SEQUENCE");
                }}
                text="Export Image Sequence"
              />
            </div>
          </div>
          <div className={classNames("export-info-item", props.isMobile && "mobile")}>
            <ObjectInfo
              className="export-object-info"
              title="Image SVG"
              rows={[
                {
                  text: "Creates a .svg file",
                  icon: "check"
                },
                {
                  text: "Not Animated",
                  icon: "cancel"
                },
                {
                  text: "Not ineractive",
                  icon: "cancel"
                }
              ]}
            />
            <div className="export-modal-button-container">
              <ActionButton
                color="gray-green"
                action={() => {
                  createAndToggle("IMAGE_SVG");
                }}
                text="Export Image SVG"
              />
            </div>
          </div>
        </div>
        {renderAdvancedOptions()}
      </div>
    );
  };

  function renderAudioInfo() {
    return (
      <div className="export-info-container">
        <div className="wide-export-info-item">
          <ObjectInfo
            className="export-object-info"
            title="Audio"
            rows={[
              {
                text: "Creates a .wav file of all audio in the project",
                icon: "check"
              },
              {
                text: "Not Interactive",
                icon: "cancel"
              }
            ]}
          />
          <div className="export-modal-button-container">
            <ActionButton
              color="gray-green"
              action={() => {
                createAndToggle("AUDIO_TRACK");
              }}
              text="Export Audio"
            />
          </div>
        </div>
      </div>
    );
  }

  const renderDesktop = () => {
    let allowedExportTypes = window.allowedExportTypes.sort((a, b) => {
      let order = ["Animation", "Interactive", "Audio", "Images"];

      return order.indexOf[a] - order.indexOf[b];
    });

    return (
      <WickModal
        open={props.open}
        toggle={props.toggle}
        className={classNames("export-modal-body")}
        overlayClassName="export-modal-overlay"
      >
        <div id="export-modal-interior-content">
          <div id="export-modal-title">Export</div>
          <div id="export-modal-name-input">
            <WickInput
              type="text"
              value={exportName}
              onChange={setExportName}
              placeholder={PLACEHOLDER_NAME}
              aria-label="project name"
            />
          </div>
          <TabbedInterface tabNames={allowedExportTypes} onTabSelect={setSubTab}>
            {allowedExportTypes.indexOf("Animation") > -1 && renderAnimatedInfo()}
            {allowedExportTypes.indexOf("Interactive") > -1 && renderInteractiveInfo()}
            {allowedExportTypes.indexOf("Audio") > -1 && renderAudioInfo()}
            {allowedExportTypes.indexOf("Images") > -1 && renderImageInfo()}
          </TabbedInterface>
        </div>
      </WickModal>
    );
  };

  const renderMobile = () => {
    return (
      <WickModal
        open={props.open}
        toggle={props.toggle}
        className={classNames(
          "export-modal-body",
          {
            "advanced-options": useAdvanced && (subTab === "Animation" || subTab === "Images")
          },
          "mobile"
        )}
        overlayClassName={classNames("export-modal-overlay", "mobile")}
      >
        <div id="export-modal-interior-content">
          <div id="export-modal-title">Export</div>
          <div id="export-modal-name-input">
            <WickInput
              type="text"
              value={exportName}
              onChange={setExportName}
              placeholder={PLACEHOLDER_NAME}
              aria-label="project name"
            />
          </div>
          <TabbedInterface tabNames={["GIF", "Video"]} onTabSelect={setSubTab}>
            {renderStandaloneVideoObject(renderGifObject)}
            {renderStandaloneVideoObject(renderVideoObject)}
          </TabbedInterface>
        </div>
      </WickModal>
    );
  };

  if (props.isMobile) {
    return renderMobile();
  } else {
    return renderDesktop();
  }
}
