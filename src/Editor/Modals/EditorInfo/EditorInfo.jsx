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
import Link from "Editor/Theme/Link/ExternalLink";
import styles from "./_editorinfo.module.scss";

export default function WelcomeModal({ open, toggle, openModal, editorVersion }) {
  return (
    <Modal.Base className={styles.Modal} open={open} toggle={toggle}>
      <Modal.CloseButton toggle={toggle} />
      <Modal.Container>
        <div className={styles.Mascot}>
          <ToolIcon name="mascot" />
        </div>
        <div className={styles.Name}>Wick Editor</div>
        <div className={styles.Version}>Version {editorVersion}</div>
        <div className={styles.Links}>
          <Link href="https://www.wickeditor.com/#/terms-and-conditions">Terms and Conditions</Link>
          <Link href="https://www.wickeditor.com/#/privacy-policy">Privacy Policy</Link>
          <Link href="https://www.wickeditor.com/#/cookie-policy">Cookie Policy</Link>
          <Link href="https://forum.wickeditor.com">Community Forum</Link>
        </div>
        <div className="editor-info-open-source-notices">
          <ActionButton
            color="gray"
            text="Open Source Notices"
            action={() => {
              openModal("OpenSourceNotices");
            }}
          />
        </div>
      </Modal.Container>
    </Modal.Base>
  );
}
