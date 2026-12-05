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

import React, { useState, useEffect } from "react";
import ActionButton from "Editor/Util/ActionButton/ActionButton";
import WickInput from "Editor/Util/WickInput/WickInput";

import styles from "./_projectsettings.module.scss";

const defaultName = "New Project";

// Set minimums for project settings.
// TODO: Add this to the engine.
const projectMinWidth = 1;
const projectMinHeight = 1;
const projectMinFramerate = 1;

// Create presets.
const presets = [
  {
    name: "Default",
    width: 720,
    height: 480
  },
  {
    name: "Square",
    width: 600,
    height: 600
  },
  {
    name: "720p",
    width: 1280,
    height: 720
  },
  {
    name: "1080p",
    width: 1920,
    height: 1080
  }
];

export default function ProjectSettings(props) {
  const [name, setName] = useState(props.project.name);
  const [width, setWidth] = useState(props.project.width);
  const [height, setHeight] = useState(props.project.height);
  const [framerate, setFramerate] = useState(props.project.framerate);
  const [backgroundColor, setBackgroundColor] = useState(props.project.backgroundColor.rgba);

  useEffect(() => {
    reset(); // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [
    props.project.name,
    props.project.width,
    props.project.height,
    props.project.framerate,
    props.project.backgroundColor.rgba
  ]);

  function getPresetName() {
    let possiblePreset = presets.find((preset) => preset.width === width);
    if (possiblePreset && possiblePreset.height === height) {
      return possiblePreset.name;
    } else {
      return "Custom";
    }
  }

  const clamp = (number, min) => (number ? Math.max(min, number) : min);
  function changeProjectName(proposedName) {
    setName(proposedName);
  }
  function changeProjectWidth(widthAsNumber) {
    setWidth(clamp(widthAsNumber, projectMinWidth));
  }
  function changeProjectHeight(heightAsNumber) {
    setHeight(clamp(heightAsNumber, projectMinHeight));
  }
  function changeProjectFramerate(framerateAsNumber) {
    setFramerate(clamp(framerateAsNumber, projectMinFramerate));
  }
  function changeProjectBackgroundColor(color) {
    setBackgroundColor(color);
  }

  function acceptProjectSettings() {
    let newSettings = {
      name: name === "" ? defaultName : name,
      width: width,
      height: height,
      backgroundColor: new window.Wick.Color(backgroundColor),
      framerate: framerate
    };

    props.updateProjectSettings(newSettings);
    props.toggle && props.toggle();
  }

  function reset() {
    setName(props.project.name);
    setWidth(props.project.width);
    setHeight(props.project.height);
    setFramerate(props.project.framerate);
    setBackgroundColor(props.project.backgroundColor.rgba);
  }

  function resetAndToggle() {
    reset();
    if (props.toggle) props.toggle();
  }

  function renderNameObject() {
    return (
      <div className={styles.Input}>
        <label htmlFor="project name" className={styles.InputLabel}>
          Name
        </label>
        <div className={styles.InputContainer}>
          <WickInput
            id="project name"
            type="text"
            value={name}
            placeholder={defaultName}
            onChange={changeProjectName}
          />
        </div>
      </div>
    );
  }

  function renderFramerateObject() {
    return (
      <div className={styles.Input}>
        <label htmlFor="project framerate" className={styles.InputLabel}>
          Framerate (FPS)
        </label>
        <div className={styles.InputContainer}>
          <WickInput
            id="project framerate"
            type="numeric"
            min={projectMinFramerate}
            value={framerate}
            onChange={changeProjectFramerate}
          />
        </div>
      </div>
    );
  }

  function renderBackgroundColorObject() {
    return (
      <div className={styles.Input}>
        <label htmlFor="project-background-color-picker" className={styles.InputLabel}>
          Background Color
        </label>
        <div className={styles.InputContainer}>
          <WickInput
            type="color"
            id="project-background-color-picker"
            disableAlpha={true}
            placement={"bottom"}
            color={backgroundColor}
            onChange={changeProjectBackgroundColor}
            colorPickerType={props.colorPickerType}
            changeColorPickerType={props.changeColorPickerType}
            updateLastColors={props.updateLastColors}
            lastColorsUsed={props.lastColorsUsed}
          />
        </div>
      </div>
    );
  }

  function selectPreset(preset) {
    setWidth(preset.width);
    setHeight(preset.height);
  }

  function renderPresetBoxes() {
    return (
      <div className={styles.PresetBoxesContainer}>
        {presets.map((preset, i) => {
          return (
            <ActionButton
              buttonProps={{ "aria-labelledby": "resolution-presets" }}
              key={"preset" + i}
              className={styles.PresetBox}
              text={preset.name}
              textClassName={
                getPresetName() === preset.name
                  ? styles.PresetBoxTextSelected
                  : styles.PresetBoxText
              }
              color={getPresetName() === preset.name ? "green" : "tool"}
              action={() => selectPreset(preset)}
            />
          );
        })}
      </div>
    );
  }

  function renderPresets() {
    return (
      <div className={styles.Input}>
        <label id="resolution-presets" className={styles.InputLabel}>
          Presets
        </label>
        {renderPresetBoxes()}
      </div>
    );
  }

  function renderPresetsMobile() {
    let options = [];
    for (let i = 0; i < presets.length; i++) {
      options.push({ value: presets[i].name, label: presets[i].name });
    }
    return (
      <div className={styles.Input}>
        <div className={styles.InputLabel}>Presets</div>
        <div className={styles.InputContainer}>
          <WickInput
            type="select"
            value={getPresetName()}
            onChange={(option) =>
              selectPreset(presets.find((preset) => option.value === preset.name))
            }
            options={options}
          />
        </div>
      </div>
    );
  }

  function renderSizeObject() {
    return (
      <div className={styles.InputGroup}>
        <div className={styles.Input}>
          <label htmlFor="project width" className={styles.InputLabel}>
            Width (px)
          </label>
          <div className={styles.InputContainer}>
            <WickInput
              id="project width"
              type="numeric"
              min={projectMinWidth}
              value={width}
              onChange={changeProjectWidth}
            />
          </div>
        </div>
        <div>
          <div className={styles.SizeSplitter}>x</div>
        </div>
        <div className={styles.Input}>
          <label htmlFor="project height" className={styles.InputLabel}>
            Height (px)
          </label>
          <div className={styles.InputContainer}>
            <WickInput
              id="project height"
              type="numeric"
              min={projectMinHeight}
              value={height}
              onChange={changeProjectHeight}
            />
          </div>
        </div>
      </div>
    );
  }

  function renderSizeObjectMobile() {
    return (
      <div className={styles.InputGroupMobile}>
        <div className={styles.InputContainer}>
          <label htmlFor="projectWidth" className={styles.SizeLabelMobile}>
            Width (px)
          </label>
          <WickInput
            id="projectWidth"
            type="numeric"
            min={projectMinWidth}
            value={width}
            onChange={changeProjectWidth}
          />
        </div>
        <div className={styles.InputContainer}>
          <label htmlFor="projectHeight" className={styles.SizeLabelMobile}>
            Height (px)
          </label>
          <WickInput
            id="projectHeight"
            type="numeric"
            min={projectMinHeight}
            value={height}
            onChange={changeProjectHeight}
          />
        </div>
      </div>
    );
  }

  function renderDesktop() {
    return (
      <div className={styles.Body}>
        <div className={styles.InputGroupRow}>
          {renderNameObject()}
          {renderBackgroundColorObject()}
        </div>
        <div className={styles.InputGroupRow}>
          {renderSizeObject()}
          {renderFramerateObject()}
        </div>
        <div className={styles.InputGroupRow}>{renderPresets()}</div>
      </div>
    );
  }

  function renderMobile() {
    return (
      <div className={styles.Body}>
        <div className={styles.InputGroupRow}>{renderNameObject()}</div>
        <div className={styles.InputGroupRow}>{renderBackgroundColorObject()}</div>
        <div className={styles.InputGroupRow}>{renderFramerateObject()}</div>
        <div className={styles.InputGroupRow}>{renderPresetsMobile()}</div>
        <div className={styles.InputGroupRow}>{renderSizeObjectMobile()}</div>
      </div>
    );
  }

  return (
    <div id="project-settings-interior-content">
      {props.isMobile ? renderMobile() : renderDesktop()}
      <div className={styles.Footer}>
        <div className={props.isMobile ? styles.FooterButtonMobile : styles.FooterButton}>
          <ActionButton color="gray" action={resetAndToggle} text="Cancel" />
        </div>
        <div className={props.isMobile ? styles.FooterButtonMobile : styles.FooterButton}>
          <ActionButton color="green" action={acceptProjectSettings} text="Apply" />
        </div>
      </div>
    </div>
  );
}
