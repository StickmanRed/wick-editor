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

import WickModal from "Editor/Modals/WickModal/WickModal";
import { Progress } from "@base-ui/react";

import "./_exportmedia.scss";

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
    <WickModal
      open={props.open}
      toggle={props.toggle}
      className="media-export-modal-body"
      overlayClassName="media-export-modal-overlay"
    >
      <div id="media-export-modal-title">Exporting {props.renderType}</div>
      <div className="media-export-modal-content">
        <Progress.Root value={props.renderProgress}>
          <Progress.Label id="media-export-modal-subtitle">Creating "{renderName}"</Progress.Label>
          <Progress.Track className="media-export-modal-progress-container">
            <Progress.Indicator
              className={
                "media-export-modal-progress-bar" + (renderDone ? "" : " media-export-modal-active")
              }
            />
          </Progress.Track>
        </Progress.Root>
        <div id="media-export-modal-status-message">{props.renderStatusMessage}</div>
      </div>
    </WickModal>
  );
}
