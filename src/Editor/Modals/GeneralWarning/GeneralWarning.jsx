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
import Modal from "Editor/Theme/Modal/Modal";
import ToolIcon from "Editor/Util/ToolIcon/ToolIcon";

import styles from "./_generalwarning.module.scss";

export default function GeneralWarning({ open, toggle, info }) {
  const acceptAndToggle = () => {
    toggle();
    info.acceptAction();
    info.finalAction();
  };
  const cancelAndToggle = () => {
    info.cancelAction();
    info.finalAction();
    toggle();
  };

  return (
    <Modal.Base className={styles.Modal} open={open} toggle={toggle}>
      <Modal.CloseButton toggle={toggle} />
      <Modal.Container className={styles.Container}>
        <div className={styles.Icon}>
          <ToolIcon name="warningdelete" />
        </div>
        <div className={styles.Title}>{info.title}</div>
        <div className={styles.Description}>{info.description}</div>
        <div className={styles.Footer}>
          <div className={styles.FooterButton}>
            <ActionButton
              color="gray"
              action={cancelAndToggle}
              text={info.cancelText}
              icon={info.cancelIcon}
              iconClassName="cancel-icon"
            />
          </div>
          <div className={styles.FooterButton}>
            <ActionButton
              color="green"
              action={acceptAndToggle}
              text={info.acceptText}
              icon={info.acceptIcon}
              iconClassName="create-icon"
            />
          </div>
        </div>
      </Modal.Container>
    </Modal.Base>
  );
}
