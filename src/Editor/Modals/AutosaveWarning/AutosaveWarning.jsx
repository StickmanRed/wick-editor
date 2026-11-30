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
import ActionButton from "Editor/Util/ActionButton/ActionButton";
import ToolIcon from "Editor/Util/ToolIcon/ToolIcon";
import Modal from "Editor/Theme/Modal/Modal";

import styles from "./_autosavewarning.module.scss";

export default function AutosaveWarning({
  open,
  toggle,
  loadAutosavedProject,
  clearAutoSavedProject
}) {
  const loadAndToggle = () => {
    loadAutosavedProject(() => {
      toggle();
    });
  };

  const deleteAndToggle = () => {
    clearAutoSavedProject(() => {
      toggle();
    });
  };

  return (
    <Modal.Base open={open} toggle={toggle}>
      <Modal.CloseButton toggle={toggle} />
      <Modal.Container className={styles.Container}>
        <div className={styles.Icon}>
          <ToolIcon name="autosave" />
        </div>
        <div className={styles.Title}>Load Autosave?</div>
        <div className={styles.Footer}>
          <ActionButton
            className={styles.FooterButton}
            color="red"
            action={deleteAndToggle}
            text="Delete"
            icon="delete-black"
          />
          <ActionButton
            className={styles.FooterButton}
            color="green"
            action={loadAndToggle}
            text="Load"
            icon="load"
          />
        </div>
      </Modal.Container>
    </Modal.Base>
  );
}
