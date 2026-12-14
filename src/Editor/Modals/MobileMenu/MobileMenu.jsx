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
import { Dialog } from "@base-ui/react";
import ActionButton from "Editor/Util/ActionButton/ActionButton";

import styles from "./_mobilemenu.module.scss";

export default function MobileMenu(props) {
  let items = [
    { text: "new", icon: "create-white", action: props.openNewProjectConfirmation },
    { text: "open", icon: "load-white", action: props.openProjectFileDialog },
    { text: "export", icon: "export", action: () => props.openModal("ExportOptions") },
    { text: "settings", icon: "gear-white", action: () => props.openModal("SettingsModal") },
    { text: "about", icon: "mascotmarkwhite", action: () => props.openModal("EditorInfo") }
  ];

  return (
    <Dialog.Root open={props.open} toggle={props.toggle}>
      <Dialog.Portal>
        <Dialog.Backdrop className={styles.Backdrop} />
        <Dialog.Popup className={styles.Popup}>
          <div className={styles.OptionsContainer}>
            {items.map(({ text, icon, action }) => (
              <ActionButton
                key={text}
                className={styles.Option}
                buttonClassName={styles.OptionButton}
                iconClassName={styles.OptionIcon}
                action={action}
                text={text}
                icon={icon}
              />
            ))}
          </div>
          <div className={styles.CloseContainer}>
            <ActionButton
              buttonClassName={styles.CloseButton}
              iconClassName={styles.CloseButtonIcon}
              icon="cancel-white"
              action={props.toggle}
              color="gray"
            />
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
