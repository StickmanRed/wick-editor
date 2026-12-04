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
import Modal from "Editor/Theme/Modal/Modal";
import TabbedInterface from "Editor/Util/TabbedInterface/TabbedInterface";
import ProjectSettings from "./ProjectSettings/ProjectSettings";
import EditorSettings from "./EditorSettings/EditorSettings";
import KeyboardShortcuts from "./KeyboardShortcuts/KeyboardShortcuts";

import styles from "./_settingsmodal.module.scss";

export default function SettingsModal(props) {
  const renderProjectSettings = () => {
    return (
      <ProjectSettings
        project={props.project}
        updateProjectSettings={props.updateProjectSettings}
        colorPickerType={props.colorPickerType}
        changeColorPickerType={props.changeColorPickerType}
        updateLastColors={props.updateLastColors}
        lastColorsUsed={props.lastColorsUsed}
        toggle={!props.isMobile && props.toggle}
        isMobile={props.isMobile}
      />
    );
  };

  const renderShortcuts = () => {
    return (
      <KeyboardShortcuts
        addCustomHotKeys={props.addCustomHotKeys}
        resetCustomHotKeys={props.resetCustomHotKeys}
        customHotKeys={props.customHotKeys}
        keyMap={props.keyMap}
        keyMapGroups={props.keyMapGroups}
        toast={props.toast}
        toggle={props.toggle}
        createCombinedHotKeyMap={props.createCombinedHotKeyMap}
      />
    );
  };

  const renderEditorSettings = () => {
    return (
      <EditorSettings
        colorPickerType={props.colorPickerType}
        changeColorPickerType={props.changeColorPickerType}
        updateLastColors={props.updateLastColors}
        lastColorsUsed={props.lastColorsUsed}
        getToolSetting={props.getToolSetting}
        setToolSetting={props.setToolSetting}
        getToolSettingRestrictions={props.getToolSettingRestrictions}
        toggle={!props.isMobile && props.toggle}
        isMobile={props.isMobile}
      />
    );
  };

  const renderDesktop = () => {
    return (
      <TabbedInterface tabNames={["Project", "Shortcuts", "Editor"]}>
        {renderProjectSettings()}
        {renderShortcuts()}
        {renderEditorSettings()}
      </TabbedInterface>
    );
  };

  const renderMobile = () => {
    return (
      <TabbedInterface tabNames={["Project", "Editor"]}>
        {renderProjectSettings()}
        {renderEditorSettings()}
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
      <Modal.Container>
        <div className={styles.Title}>Settings</div>
        <div className={styles.Body}>{props.isMobile ? renderMobile() : renderDesktop()}</div>
      </Modal.Container>
    </Modal.Base>
  );
}
