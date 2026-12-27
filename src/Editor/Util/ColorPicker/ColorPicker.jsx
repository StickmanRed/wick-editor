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

import React, { useEffect, useRef, useState } from "react";
import { Popover } from "@base-ui/react";
import WickColorPicker from "Editor/Util/ColorPicker/WickColorPicker";
import { CHECKERBOARD_URL } from "Editor/Util/ColorPicker/ColorPickerComponents/ColorPickerComponents";

import "./_colorpicker.scss";

function arraysEqual(arr1, arr2) {
  if (arr1 === arr2) return true;
  if (!arr1 || !arr2) return false;
  if (arr1.length !== arr2.length) return false;
  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) return false;
  }
  return true;
}

export default function ColorPicker(props) {
  let selectedObjects =
    typeof props.getSelection === "function"
      ? [...props.getSelection()._selectedObjectsUUIDs]
      : null;
  if (selectedObjects) selectedObjects.sort();

  const [open, setOpen] = useState(false);
  const [lastObjects, setLastObjects] = useState(selectedObjects);
  if (!arraysEqual(selectedObjects, lastObjects)) {
    setLastObjects(selectedObjects);

    // Close pop-up if selection changed
    if (open) setOpen(false);
  }
  // Check if mouseclick started on canvas
  const mouseDownElement = useRef(null);
  useEffect(() => {
    const handleDocumentMouseDown = (e) => {
      mouseDownElement.current = e.target;
    };
    const handleDocumentClick = () => {
      mouseDownElement.current = null;
    };
    document.addEventListener("mousedown", handleDocumentMouseDown);
    document.addEventListener("click", handleDocumentClick);
    return () => {
      document.removeEventListener("mousedown", handleDocumentMouseDown);
      document.removeEventListener("click", handleDocumentClick);
    };
  }, []);

  let color = props.color ? props.color : new window.Wick.Color("#FFFFFF");
  let colorCSS = color;
  let colorCSSOpaque = color;
  if (color instanceof window.paper.Color) {
    if (color.gradient) {
      colorCSS = colorCSSOpaque = "linear-gradient(to right";

      const sortedControlStops = [...color.gradient.stops];
      sortedControlStops.sort((objectA, objectB) => objectA.offset - objectB.offset);
      sortedControlStops.forEach((paperControlStop) => {
        colorCSS += `, ${paperControlStop.color.toCSS()} ${paperControlStop.offset * 100}%`;
        let { red, green, blue } = paperControlStop.color;
        colorCSSOpaque += `, rgb(${red * 255},${green * 255},${blue * 255}) ${paperControlStop.offset * 100}%`;
      });
      colorCSS += ")";
      colorCSSOpaque += ")";
    } else {
      colorCSS = color.toCSS();
      colorCSSOpaque = `rgb(${color.red * 255},${color.green * 255},${color.blue * 255})`;
      colorCSS = `linear-gradient(${colorCSS}, ${colorCSS})`;
      colorCSSOpaque = `linear-gradient(${colorCSSOpaque}, ${colorCSSOpaque})`;
    }
  } else if (typeof color === "string") {
    // Used as a background-image
    colorCSS = colorCSSOpaque = `linear-gradient(${color}, ${color})`;
    // regex to remove alpha from color string
    colorCSSOpaque = colorCSSOpaque.replaceAll(
      /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*[\d.]+)?\)/g,
      "rgb($1, $2, $3)"
    );
  }
  // Bring desynced color state up, so if the solid-gradient state updates, the pop-up position updates
  const [desyncedColor, setDesyncedColor] = useState(color);

  // Bring functions involving selection down to avoid repeating code
  let selectionGiven = typeof props.getSelection === "function";
  let setGradientActive = (stopIndex) => {
    if (!selectionGiven) return;
    let selection = props.getSelection();

    if (stopIndex !== undefined && selection.useGradientGUI) return;
    selection.useGradientGUI = props.stroke ? "stroke" : "fill";
    selection.selectedStopIndex = stopIndex || 0;
    props.renderSelection();
  };
  let setGradientInactive = () => {
    if (!selectionGiven) return;
    let selection = props.getSelection();

    selection.useGradientGUI = false;
    selection.selectedStopIndex = 0;
    props.renderSelection();
  };
  let getSelectedStopIndex = () => selectionGiven && props.getSelection().selectedStopIndex;
  let setSelectedStopIndex = (index) => {
    if (!selectionGiven) return;
    props.getSelection().selectedStopIndex = index;
  };
  let selectedObjectsBounds =
    selectionGiven && props.getSelection().view._getSelectedObjectsBounds();

  function handleOnOpenChange() {
    if (!open) {
      setOpen(true);
      return;
    }
    // Don't close if clicked on selected objects
    let clickedCanvas = mouseDownElement.current === props.targetCanvas;
    let selectionUnchanged = arraysEqual(selectedObjects, lastObjects);
    if (!(clickedCanvas && selectionUnchanged)) setOpen(false);
  }
  return (
    <Popover.Root open={open} onOpenChange={handleOnOpenChange}>
      <Popover.Trigger
        className={"btn-color-picker" + (props.stroke ? " btn-color-picker-stroke" : "")}
        id={props.id}
        aria-label="color picker button"
        style={{
          backgroundImage: `${colorCSS}, ${CHECKERBOARD_URL}`,
          backgroundColor: "white"
        }}
      >
        <div
          className="btn-color-picker-background-opaque"
          style={{ backgroundImage: colorCSSOpaque }}
        />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner sideOffset={8} side={props.placement}>
          <Popover.Popup>
            <Popover.Arrow className="color-picker-popover-arrow" />
            <WickColorPicker
              toggle={() => setOpen(!open)}
              colorPickerType={props.colorPickerType}
              changeColorPickerType={props.changeColorPickerType}
              disableAlpha={props.disableAlpha}
              enableGradient={props.enableGradient}

              color={color}
              desyncedColor={desyncedColor}
              onDesyncedChange={setDesyncedColor}
              onChangeComplete={props.onChangeComplete}
              onChangeIntermediate={props.onChangeIntermediate}

              selectedObjectsBounds={selectedObjectsBounds}
              setGradientActive={setGradientActive}
              setGradientInactive={setGradientInactive}
              getSelectedStopIndex={getSelectedStopIndex}
              setSelectedStopIndex={setSelectedStopIndex}

              lastColorsUsed={props.lastColorsUsed}
              updateLastColors={props.updateLastColors}
            />
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
