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
// oxlint-disable
import classNames from "classnames";
import ActionButton from "Editor/Util/ActionButton/ActionButton";
import Modal from "Editor/Theme/Modal/Modal";
import Link from "Editor/Theme/Link/ExternalLink";

// import nightImage from 'resources/interface-images/blue_night.svg';
import nightImageShort from "resources/interface-images/blue_night_short.svg";
import coolField from "resources/splash-screens/cool_field3.png";

import "./_welcomemessage.scss";
import styles from "./_welcomemessage.module.scss";

export default function WelcomeModal(props) {
  const forumPost = "https://forum.wickeditor.com/t/scratch-like-cursor/18102";
  const updates = ["Frame Picker", "Outside-Clip Viewer", "Audio Scrubbing"]; // No More than 3

  /*let t1 = ["Guy de Bree", "Dimp", "Hyun's Dojo"]
    let t2 = ["Constance Ye", "Dan Doggett", "Anonymous"]
    let t3 = ["Gautaum Bose", "Trevor", "Jovanny Rodriguez", "André Bray", "Colin Fitz-Gerald"]
    let t4 = ["Golan Levin", "Daniel Sun", "Benjamin Briand", "Joseph Hocking", "Charisse Hampton", "Jessie Young", "Bluecake", "O.K. Keyes", "Sarksus", "Laurens Bonnema", "Anonymous"]
    let t5 = ["Joe", "Karlin Fox", "StepSwitcher", "Kandy Kat", "Ann Griffin", "Happyships", "Dixie Dorward", "Albin Rodriguex"]
    patreonSupporters = t1.concat(t2, t3, t4, t5)*/

  // Render updates as a list.
  function renderUpdates(className) {
    return (
      <ul className={classNames("updates-list", className)}>
        {updates.map((update, i) => {
          return <li key={"update-" + i}>{update}</li>;
        })}
      </ul>
    );
  }

  // Render a list of all Patreon supporters.
  /*function renderPatreonSupporters (className) {
    return (
      <div className={classNames("supporter-list-container", className)}>
        <Link href="https://www.patreon.com/WickEditor">Become a Patreon Supporter!</Link>
        <div className="supporter-list">
          {patreonSupporters.join(", ")}
        </div>
      </div>
    );
  }*/

  function renderMobileModal() {
    return (
      <Modal.Base className={styles.ModalMobile} open={props.open} toggle={props.toggle}>
        <div className={styles.ModalImageContainerMobile}>
          <img
            className={styles.ModalImage}
            alt="Night sky with mountains, clouds, a moon and stars"
            src={nightImageShort}
          />
        </div>
        <div className="welcome-modal-mobile-content">
          <div className={styles.Title}>A Wick Editor Fork</div>
          <div className={styles.Version}>
            <Link href={forumPost}>Version {props.editorVersion}</Link>
          </div>
          {renderUpdates("small-modal")}
          {/*renderPatreonSupporters()*/}
        </div>
        <div id="welcome-modal-mobile-accept">
          <ActionButton
            className="welcome-modal-button"
            color="green"
            action={props.toggle}
            text="Try it"
          />
        </div>
      </Modal.Base>
    );
  }

  function renderDesktopModal() {
    return (
      <Modal.Base className={styles.Modal} open={props.open} toggle={props.toggle}>
        <div className={styles.ModalImageContainer}>
          <img
            className={styles.ModalImage}
            alt="Night sky with mountains, clouds, a moon and stars"
            src={coolField}
          />
        </div>
        <Modal.Container className={styles.Container}>
          <div className={styles.Title}>Welcome To Wick Editor!</div>
          <div className={styles.Version}>
            <Link href={forumPost}>StickmanRed's Fork</Link>
          </div>
          <div className={styles.Subtitle}>This fork includes:</div>
          <div className={styles.Message}>
            {renderUpdates()}
            {/*renderPatreonSupporters("desktop-modal")*/}
          </div>
          <div id="welcome-modal-forum-link">
            Check out{" "}
            <Link href="https://forum.wickeditor.com/t/candlestick-1-0-a-new-fork-of-wick-editor/23174">
              Candlestick
            </Link>
            , a more actively maintained fork of Wick Editor!
          </div>
          <div id="welcome-modal-footer">
            <div id="welcome-modal-accept">
              <ActionButton
                className="welcome-modal-button"
                color="green"
                action={props.toggle}
                text="Try it"
              />
            </div>
          </div>
        </Modal.Container>
      </Modal.Base>
    );
  }

  if (props.isMobile) {
    return renderMobileModal();
  } else {
    return renderDesktopModal();
  }
}
