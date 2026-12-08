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
import WickInput from "Editor/Util/WickInput/WickInput";

import iconBackwards from "resources/timeline-icons/backwards.svg";
import iconForwards from "resources/timeline-icons/forwards.svg";

import styles from "./_editorsettings.module.scss";

export default function EditorSettings(props) {
  function renderOnionSkinGroup() {
    const optionsLabels = [];
    const options = props.getToolSettingRestrictions("onionSkinStyle").options;
    for (let i = 0; i < options.length; i++) {
      optionsLabels.push({ label: options[i], value: options[i] });
    }
    return (
      <div className={styles.SettingsGroup}>
        <label htmlFor="onion-skin-style" className={styles.SettingsGroupTitle}>
          Onion Skinning
        </label>
        Style:
        <WickInput
          type="select"
          id="onion-skin-style"
          value={props.getToolSetting("onionSkinStyle")}
          options={optionsLabels}
          onChange={(val) => {
            props.setToolSetting("onionSkinStyle", val.value);
          }}
        />
        {props.getToolSetting("onionSkinStyle") !== "standard" && (
          <div className={styles.SettingsRow}>
            Outline Colors:
            <div className={styles.ColorContainersRow}>
              <div className={styles.ColorContainer}>
                <img className={styles.ForwardBackwardIcon} alt="B:" src={iconBackwards} />
                <WickInput
                  type="color"
                  id="editor-settings-backward-color-picker"
                  disableAlpha={true}
                  placement={"bottom"}
                  color={props.getToolSetting("backwardOnionSkinTint").rgba}
                  onChange={(color) => {
                    props.setToolSetting("backwardOnionSkinTint", new window.Wick.Color(color));
                  }}
                  colorPickerType={props.colorPickerType}
                  changeColorPickerType={props.changeColorPickerType}
                  updateLastColors={props.updateLastColors}
                  lastColorsUsed={props.lastColorsUsed}
                />
              </div>
              <div className={styles.ColorContainer}>
                <img className={styles.ForwardBackwardIcon} alt="F:" src={iconForwards} />
                <WickInput
                  type="color"
                  id="editor-settings-forward-color-picker"
                  disableAlpha={true}
                  placement={"bottom"}
                  color={props.getToolSetting("forwardOnionSkinTint").rgba}
                  onChange={(color) => {
                    props.setToolSetting("forwardOnionSkinTint", new window.Wick.Color(color));
                  }}
                  colorPickerType={props.colorPickerType}
                  changeColorPickerType={props.changeColorPickerType}
                  updateLastColors={props.updateLastColors}
                  lastColorsUsed={props.lastColorsUsed}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
  function renderOutsideClipGroup() {
    const optionsLabels = props
      .getToolSettingRestrictions("outsideClipStyle")
      .options.map((option) => ({ label: option, value: option }));
    const restrictions = props.getToolSettingRestrictions("outsideClipStandardOpacity");
    return (
      <div className={styles.SettingsGroup}>
        <label htmlFor="outside-clip-style" className={styles.SettingsGroupTitle}>
          Outside Clip Viewer
        </label>
        Style:
        <WickInput
          type="select"
          id="outside-clip-style"
          value={props.getToolSetting("outsideClipStyle")}
          options={optionsLabels}
          onChange={(val) => {
            props.setToolSetting("outsideClipStyle", val.value);
          }}
        />
        {props.getToolSetting("outsideClipStyle") === "standard" && (
          <>
            <div className={styles.SettingsRow}>
              Object Opacity:
              <div className={styles.SliderInputRow}>
                <WickInput
                  className={styles.Slider}
                  type="slider"
                  id="editor-settings-outside-clip-opacity-slider"
                  value={props.getToolSetting("outsideClipStandardOpacity")}
                  onChange={(val) => {
                    props.setToolSetting("outsideClipStandardOpacity", val);
                  }}
                  {...restrictions}
                />
                <WickInput
                  className={styles.SliderInput}
                  type="numeric"
                  id="editor-settings-outside-clip-opacity-number"
                  value={props.getToolSetting("outsideClipStandardOpacity")}
                  onChange={(val) => {
                    props.setToolSetting("outsideClipStandardOpacity", val);
                  }}
                  {...restrictions}
                />
              </div>
            </div>
            <div className={styles.SettingsRow}>
              <WickInput
                className={styles.Checkbox}
                type="checkbox"
                id="editor-settings-outside-clip-border-checkbox"
                label="Show Main Borders"
                checked={props.getToolSetting("outsideClipShowBorder")}
                onChange={() => {
                  props.setToolSetting(
                    "outsideClipShowBorder",
                    !props.getToolSetting("outsideClipShowBorder")
                  );
                }}
              />
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div className={styles.Body}>
      {renderOnionSkinGroup()}
      {renderOutsideClipGroup()}
    </div>
  );
}
