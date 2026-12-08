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
import React, { useState } from "react";
import { recordKeyCombination } from "react-hotkeys";
import ActionButton from "Editor/Util/ActionButton/ActionButton";
import HotKeyInterface from "Editor/hotKeyMap.js";

import styles from "./_keyboardshortcuts.module.scss";

export default function KeyboardShortcuts(props) {
  const [editingAction, setEditingAction] = useState({ name: "", actionName: "", actionIndex: 0 });
  const [newActions, setNewActions] = useState([]);
  // Can't pass a function directly to useState
  const [cancelKeyRecording, setCancelKeyRecording] = useState(() => () => {});
  const [openTabs, setOpenTabs] = useState([]);

  /**
   * Toggles a tab in the hotkey interface.
   * @param {string} name - Tab to toggle.
   */
  const toggleTab = (name) => {
    let tabs = openTabs.concat([]);
    let tabIndex = tabs.indexOf(name);
    if (tabIndex > -1) {
      // Tab is open.
      tabs = tabs.filter((tabName) => tabName !== name);
    } else {
      // Tab is closed.
      tabs.push(name);
    }
    setOpenTabs(tabs);
  };

  // Returns the action if it is edited, undefined otherwise.
  const isEdited = (actionName, index) => {
    let actions = newActions.filter((obj) => obj.actionName === actionName);

    // TODO: add .reverse() to fix editing the same hotkey multiple times
    return actions.find((obj) => obj.index === index);
  };

  // Returns true if the action is currently being edited.
  const isEditing = (actionName, index) => {
    return actionName === editingAction.actionName && editingAction.index === index;
  };

  const beginEdit = (actionName, index) => {
    // Begin recording that we are editing a key.
    var cancelKeyRecording = recordKeyCombination((sequence) => {
      if (sequence.keys[" "]) {
        sequence.id = sequence.id.replace(" ", "space");
        delete sequence.keys[" "];
        sequence.keys.space = true;
      }
      return changeKey(actionName, index, sequence);
    });

    // Set that we are editing a key.
    setEditingAction({ actionName: actionName, name: actionName, index: index || 0 });
    setCancelKeyRecording(() => cancelKeyRecording);
  };

  // Initiate custom hotkey change locally.
  const changeKey = (actionName, sequenceIndex, sequence) => {
    let actions = [];

    let keyCommand = sequence.id.toLowerCase();

    let newAction = {
      actionName: actionName,
      name: actionName,
      index: sequenceIndex,
      sequence: keyCommand
    };

    actions.push(newAction);

    // Check if we have overwritten any previous keys and make that change. Remove duplicates if they exist.
    Object.keys(props.keyMap).forEach((key) => {
      let action = props.keyMap[key];

      action.sequences.forEach((seq, index) => {
        if (typeof seq === "string" && seq.toLowerCase() === keyCommand) {
          // Remove Sequence
          let act = {
            actionName: key,
            name: key,
            index: index,
            sequence: ""
          };

          actions.push(act);
          let name = action.actionName || action.name;
          props.toast(
            "Key Command Overwritten: " + name + ". Please reset this key command.",
            "warning"
          );
        }
      });
    });

    // Check if this sequence will override a newly added sequence.
    let newActionsArray = newActions.concat([]);
    for (var i = 0; i < newActionsArray.length; i++) {
      let action = newActionsArray[i];
      if (action.sequence === keyCommand) {
        newActionsArray.splice(i, 1);
        let name = action.actionName || action.name;
        props.toast(
          "Key Command Overwritten: " + name + ". Please reset this key command.",
          "warning"
        );
        break;
      }
    }

    setNewActions(newActionsArray.concat(actions));

    stopEditingKey();
  };

  // Stop the recording / editing process.
  const stopEditingKey = () => {
    cancelKeyRecording();
    setEditingAction({ actionName: "", name: "", actionIndex: 0 });
    setCancelKeyRecording(() => () => {});
  };

  const resetNewActions = () => {
    // Remove existing actions as they've already been applied.
    setNewActions([]);
  };

  // Remove all potential hotkeys.
  const resetAndToggle = () => {
    stopEditingKey();
    resetNewActions();
    if (props.toggle) props.toggle();
  };

  // Apply all new hotkeys to the editor.
  const applyNewKeys = () => {
    props.addCustomHotKeys(newActions);
    stopEditingKey();
    resetNewActions();
    if (props.toggle) props.toggle();
  };

  const resetHotkeys = () => {
    stopEditingKey();
    resetNewActions();
    props.resetCustomHotKeys();
  };

  const getGroupedRows = () => {
    let keyGroups = Object.keys(props.keyMapGroups);

    let groupedRows = [];
    keyGroups.forEach((groupName) => {
      groupedRows.push({ name: groupName, type: "header" });
      if (openTabs.indexOf(groupName) > -1) {
        let groupMembers = props.keyMapGroups[groupName];
        groupMembers.forEach((member) => {
          groupedRows.push({ name: member, type: "member" });
        });
      }
    });
    return groupedRows;
  };

  let keyMap = props.keyMap || {};
  let groupedRows = getGroupedRows();
  return (
    <div className={styles.Body}>
      <table className={styles.HotkeyTable}>
        <thead>
          <tr>
            <th className={styles.ActionColumn}>Action</th>
            <th className={styles.HotkeyColumnHeader}>Hotkey 1</th>
            <th className={styles.HotkeyColumnHeader}>Hotkey 2</th>
          </tr>
        </thead>
        <tbody>
          {groupedRows.map((action) => {
            if (action.type === "header") {
              let name = action.name;
              return (
                <ActionHeader
                  key={name}
                  name={name}
                  isOpen={openTabs.indexOf(name) > -1}
                  toggle={() => toggleTab(name)}
                />
              );
            } else {
              let actionName = action.name;
              let { sequences, name } = keyMap[actionName];
              return (
                <ActionRow
                  key={name}
                  actionName={actionName}
                  name={name || actionName}
                  sequence1={sequences[0]}
                  sequence2={sequences[1]}
                  isEdited={isEdited}
                  isEditing={isEditing}
                  beginEdit={beginEdit}
                />
              );
            }
          })}
        </tbody>
      </table>
      <div className={styles.Footer}>
        <div className={styles.FooterButton}>
          <ActionButton
            color="flame"
            action={resetHotkeys}
            text="Reset"
            tooltip="Reset hotkeys to default settings."
            tooltipPlace="top"
          />
        </div>
        <div className={styles.FooterButton}>
          <ActionButton color="gray" action={resetAndToggle} text="Cancel" />
        </div>
        <div className={styles.FooterButton}>
          <ActionButton color="green" action={applyNewKeys} text="Apply" />
        </div>
      </div>
    </div>
  );
}

function ActionHeader({ name, isOpen, toggle }) {
  return (
    <tr>
      <td
        className={styles.ActionHeader}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter") toggle();
        }}
        onClick={() => {
          toggle();
        }}
      >
        <i className={isOpen ? styles.ActionHeaderArrowDown : styles.ActionHeaderArrowRight} />
        {name}
      </td>
    </tr>
  );
}

function ActionRow({ actionName, name, sequence1, sequence2, isEdited, isEditing, beginEdit }) {
  // Only check each column once.
  let action0 = {
    edited: isEdited(actionName, 0),
    editing: isEditing(actionName, 0)
  };

  let action1 = {
    edited: isEdited(actionName, 1),
    editing: isEditing(actionName, 1)
  };

  return (
    <tr key={name}>
      <td id={name} className={styles.ActionColumn}>
        {name}
      </td>
      <td
        className={
          action0.editing
            ? styles.HotkeyEditing
            : action0.edited
              ? styles.HotkeyEdited
              : styles.Hotkey
        }
        onClick={() => beginEdit(actionName, 0)}
      >
        {/* Displays edited action if it exists...*/}
        <ShortcutKey sequence={action0.edited ? action0.edited.sequence : sequence1} name={name} />
      </td>
      <td
        className={
          action1.editing
            ? styles.HotkeyEditing
            : action1.edited
              ? styles.HotkeyEdited
              : styles.Hotkey
        }
        onClick={() => beginEdit(actionName, 1)}
      >
        {/* Displays edited action if it exists... */}
        <ShortcutKey sequence={action1.edited ? action1.edited.sequence : sequence2} name={name} />
      </td>
    </tr>
  );
}

// Creates the key icons to show on each row.
function ShortcutKey({ sequence, name }) {
  if (sequence === undefined) {
    sequence = "";
  } else if (typeof sequence === "object") {
    // Swap text for icons.
    let key = HotKeyInterface.replaceKeys(sequence["sequence"]);
    let action = sequence["action"] ? "+" + sequence["action"] : "";
    sequence = key + action;
  }

  let sequenceItems = sequence.split("+");

  // Adds plus signs to keys that are not the last key...
  return (
    <button aria-labelledby={name + " shortcut key"} className={styles.ShortcutKey}>
      {sequenceItems.map((key, i) => {
        return (
          <span key={"keyboard-commands-" + key + i} className={styles.ShortcutKeyIcon}>
            <kbd>{key}</kbd>
            {sequenceItems.length > i + 1 && " + "}
          </span>
        );
      })}
    </button>
  );
}
