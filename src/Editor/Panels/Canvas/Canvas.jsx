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

import React, { Component } from "react";
import { useDrop } from "react-dnd";
import DragDropTypes from "Editor/DragDropTypes.js";

import "./_canvas.scss";

class Canvas extends Component {
  constructor(props) {
    super(props);

    this.canvasContainer = React.createRef();
  }

  componentDidMount() {
    this.attachProjectToComponent(this.props.project);

    this.updateCanvas(this.props.project);

    this.props.onRef(this);
  }

  componentDidUpdate() {
    this.updateCanvas(this.props.project);
  }

  attachProjectToComponent = (project) => {
    if (this.currentAttachedProject === project) return;
    this.currentAttachedProject = project;

    project.view.canvasBGColor = "#6A6A6A"; //styles.editorCanvasBorder
    project.view.canvasContainer = this.canvasContainer.current;
    project.view.resize();

    project.view.on("canvasModified", (e, actionName) => {
      this.props.projectDidChange({ actionName: `Canvas Modified ${actionName}` });
    });

    project.view.on("eyedropperPickedColor", (e) => {
      this.props.onEyedropperPickedColor(e);
    });
  };

  updateCanvas = (project) => {
    this.attachProjectToComponent(project);
  };

  render() {
    return <div id="wick-canvas-container" ref={this.canvasContainer}></div>;
  }
}

export default function CanvasDropWrapper(props) {
  const [{ isOver }, drop] = useDrop({
    accept: DragDropTypes.CANVAS,
    collect: (monitor) => ({
      isOver: monitor.isOver()
    }),
    drop(draggedItem, monitor) {
      const dropLocation = monitor.getClientOffset();
      if (draggedItem.files && draggedItem.files.length > 0) {
        // Dropped a file from native filesystem
        if (draggedItem.files[0].name.endsWith(".wick")) {
          // Wick Project (.wick file)
          var file = draggedItem.files[0];
          props.importProjectAsWickFile(file);
        } else {
          // Assets (images, sounds, etc)
          props.createAssets(draggedItem.files, [], { create: true, location: dropLocation });
        }
      } else {
        // Dropped an asset from the asset library
        props.createImageFromAsset(draggedItem.uuid, dropLocation.x, dropLocation.y);
      }
    }
  });

  return (
    <div
      id="canvas-container-wrapper"
      ref={drop}
      style={{ width: "100%", height: "100%" }}
      aria-label="Canvas"
    >
      {isOver && <div className="drag-drop-overlay" />}
      <Canvas {...props} />
    </div>
  );
}
