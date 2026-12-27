import React, { useState, useEffect } from "react";
import WickInput from "Editor/Util/WickInput/WickInput";
import ActionButton from "../../Util/ActionButton/ActionButton";
import Modal from "Editor/Theme/Modal/Modal";

import styles from "./_simpleprojectsettings.module.scss";

export default function SimpleProjectSettings(props) {
  const [newProjectName, setNewProjectName] = useState(props.project.name);
  const [newProjectFrameRate, setNewProjectFrameRate] = useState(props.project.framerate);
  const [newWidth, setNewWidth] = useState(props.project.width);
  const [newHeight, setNewHeight] = useState(props.project.height);

  useEffect(() => {
    resetProjectDetails();
  }, [props.open]); // eslint-disable-line react-hooks/exhaustive-deps

  function resetProjectDetails() {
    setNewProjectName(props.project.name);
    setNewProjectFrameRate(props.project.framerate);
    setNewWidth(props.project.width);
    setNewHeight(props.project.height);
  }

  function updateProjectSettings() {
    props.updateProjectSettings({
      name: newProjectName,
      framerate: newProjectFrameRate,
      width: newWidth,
      height: newHeight
    });

    props.toggle();
  }

  return (
    <Modal.Base className={styles.Modal} open={props.open} toggle={props.toggle}>
      <Modal.CloseButton toggle={props.toggle} />
      <Modal.Container>
        <h2 className={styles.Title}>Project Settings</h2>
        <div className={styles.Body}>
          <Input
            label="Name"
            inputId="name"
            type="text"
            value={newProjectName}
            onChange={setNewProjectName}
          />
          <Input
            label="Framerate (FPS)"
            inputId="framerate"
            type="numeric"
            value={newProjectFrameRate}
            onChange={setNewProjectFrameRate}
          />
          <div className={styles.DualInputRow}>
            <Input
              label="Width"
              inputId="width"
              type="numeric"
              value={newWidth}
              min={1}
              max={5000}
              onChange={setNewWidth}
            />
            <Input
              label="Height"
              inputId="height"
              type="numeric"
              value={newHeight}
              min={1}
              max={5000}
              onChange={setNewHeight}
            />
          </div>
        </div>
        <div className={styles.Footer}>
          <ActionButton
            className={styles.FooterButton}
            text="Cancel"
            color="gray"
            action={resetProjectDetails}
          />
          <ActionButton
            className={styles.FooterButton}
            text="Apply"
            color="green"
            action={updateProjectSettings}
          />
        </div>
      </Modal.Container>
    </Modal.Base>
  );
}

function Input({ label, inputId, ...inputProps }) {
  return (
    <div>
      <label htmlFor={inputId} className={styles.InputLabel}>
        {label}
      </label>
      <WickInput className={styles.Input} id={inputId} name={inputId} {...inputProps} />
    </div>
  );
}
