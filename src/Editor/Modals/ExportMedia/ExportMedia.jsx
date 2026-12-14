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
import { Progress } from "@base-ui/react";
import Modal from "Editor/Theme/Modal/Modal";

import styles from "./_exportmedia.module.scss";

export default function ExportMedia(props) {
  let renderName = props.project.name;
  if (props.renderType === "video") {
    renderName += ".mp4";
  } else if (props.renderType === "gif") {
    renderName += ".gif";
  } else if (props.renderType === "image sequence") {
    renderName += " as sequence";
  }

  const renderDone = props.renderProgress === 100;

  return (
    <Modal.Base className={styles.Modal} open={props.open} toggle={props.toggle}>
      <Modal.CloseButton toggle={props.toggle} />
      <Modal.Container>
        <div className={styles.Title}>Exporting {props.renderType}</div>
        <div className={styles.Content}>
          <Progress.Root value={props.renderProgress}>
            <Progress.Label className={styles.Subtitle}>Creating "{renderName}"</Progress.Label>
            <Progress.Track className={styles.ProgressContainer}>
              <Progress.Indicator
                className={renderDone ? styles.ProgressBar : styles.ProgressBarActive}
              />
            </Progress.Track>
          </Progress.Root>
          <div className={styles.Message}>{props.renderStatusMessage}</div>
        </div>
      </Modal.Container>
    </Modal.Base>
  );
}
