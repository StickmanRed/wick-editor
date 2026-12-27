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
import Modal from "Editor/Theme/Modal/Modal";
import WickInput from "Editor/Util/WickInput/WickInput";
import ObjectInfo from "../Util/ObjectInfo/ObjectInfo";
import TabbedInterface from "Editor/Util/TabbedInterface/TabbedInterface";

import styles from "./_exportoptions.module.scss";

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
      <div className={styles.AdvancedOptions}>
        <div className={styles.AdvancedCheckboxContainer}>
          <WickInput
            type="checkbox"
            checked={useAdvanced}
            onChange={toggleAdvancedOptionsCheckbox}
            label="Resolution Options"
          />
        </div>
        {useAdvanced && (
          <table className={styles.AdvancedOptionTable}>
            <tbody>
              <tr>
                <td>
                  {/* label is this because overwriting default library react-select */}
                  <label
                    className={styles.AdvancedOptionTitle}
                    htmlFor="advanced-resolution-dropdown"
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
                  <label htmlFor="export-width" className={styles.AdvancedOptionLabel}>
                    Width (px)
                  </label>
                </td>
                <td>
                  <label htmlFor="export-height" className={styles.AdvancedOptionLabel}>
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
        )}
      </div>
    );
  };

  const renderGifObject = () => {
    return (
      <InfoItem
        isMobile={props.isMobile}
        title="Animated GIF"
        rows={[
          { text: "Creates a .gif file", icon: "check" },
          { text: "No Sound", icon: "cancel" },
          { text: "Not Interactive", icon: "cancel" }
        ]}
        onExport={() => {
          createAndToggle("GIF");
        }}
        exportText="Export GIF"
      />
    );
  };

  const renderVideoObject = () => {
    return (
      <InfoItem
        isMobile={props.isMobile}
        title="Video (Beta)"
        rows={[
          { text: "Creates an .mp4 file", icon: "check" },
          { text: "Has Sound", icon: "check" },
          { text: "Not Interactive", icon: "cancel" }
        ]}
        onExport={() => {
          createAndToggle("VIDEO");
        }}
        exportText="Export Video (Beta)"
      />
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
        <div className={styles.InfoContainer}>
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
      <div className={styles.InfoContainer}>
        <InfoItem
          title="ZIP Archive"
          rows={[
            { text: "Fully Interactive", icon: "check" },
            { text: "Works on other sites", icon: "check" },
            { text: "Exports a .zip file", icon: "check" }
          ]}
          onExport={() => {
            createAndToggle("ZIP");
          }}
          exportText="Export ZIP"
        />
        <InfoItem
          title="HTML"
          rows={[
            { text: "1-Click open", icon: "check" },
            { text: "Easily share projects", icon: "check" },
            { text: "Exports a .html file", icon: "check" }
          ]}
          onExport={() => {
            createAndToggle("HTML");
          }}
          exportText="Export HTML"
        />
      </div>
    );
  };

  // Renders the body of the "Animation" tab.
  const renderImageInfo = () => {
    return (
      <div>
        <div className={styles.InfoContainer}>
          <InfoItem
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
            onExport={() => {
              createAndToggle("IMAGE_SEQUENCE");
            }}
            exportText="Export Image Sequence"
          />
          <InfoItem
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
            onExport={() => {
              createAndToggle("IMAGE_SVG");
            }}
            exportText="Export Image SVG"
          />
        </div>
        {renderAdvancedOptions()}
      </div>
    );
  };

  function renderAudioInfo() {
    return (
      <div className={styles.InfoContainer}>
        <InfoItem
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
          onExport={() => {
            createAndToggle("AUDIO_TRACK");
          }}
          exportText="Export Audio"
        />
      </div>
    );
  }

  const renderDesktop = () => {
    let allowedExportTypes = window.allowedExportTypes.sort((a, b) => {
      let order = ["Animation", "Interactive", "Audio", "Images"];

      return order.indexOf[a] - order.indexOf[b];
    });

    return (
      <TabbedInterface tabNames={allowedExportTypes}>
        {allowedExportTypes.indexOf("Animation") > -1 && renderAnimatedInfo()}
        {allowedExportTypes.indexOf("Interactive") > -1 && renderInteractiveInfo()}
        {allowedExportTypes.indexOf("Audio") > -1 && renderAudioInfo()}
        {allowedExportTypes.indexOf("Images") > -1 && renderImageInfo()}
      </TabbedInterface>
    );
  };

  const renderMobile = () => {
    return (
      <TabbedInterface tabNames={["GIF", "Video"]}>
        {renderStandaloneVideoObject(renderGifObject)}
        {renderStandaloneVideoObject(renderVideoObject)}
      </TabbedInterface>
    );
  };

  return (
    <Modal.Base
      className={props.isMobile ? styles.ModalMobile : styles.Modal}
      open={props.open}
      toggle={props.toggle}
    >
      <Modal.CloseButton toggle={props.toggle} />
      <Modal.Container className={styles.Container}>
        <div className={styles.Title}>Export</div>
        <div className={styles.Input}>
          <WickInput
            type="text"
            value={exportName}
            onChange={setExportName}
            placeholder={PLACEHOLDER_NAME}
            aria-label="project name"
          />
        </div>
        {props.isMobile ? renderMobile() : renderDesktop()}
      </Modal.Container>
    </Modal.Base>
  );
}

function InfoItem({ isMobile, title, rows, onExport, exportText }) {
  return (
    <div className={isMobile ? styles.InfoItemMobile : styles.InfoItem}>
      <ObjectInfo className={styles.InfoItemObject} title={title} rows={rows} />
      <div className={styles.InfoItemButton}>
        <ActionButton color="gray-green" action={onExport} text={exportText} />
      </div>
    </div>
  );
}
