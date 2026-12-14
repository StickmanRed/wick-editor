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
import classNames from "classnames";
import ToolIcon from "Editor/Util/ToolIcon/ToolIcon";

import styles from "./_objectinfo.module.scss";

export default function MakeAnimated({ className, title, rows }) {
  function renderRow(rowInfo, i) {
    const text = rowInfo.text;
    const icon = rowInfo.icon;
    return (
      <div key={i} className={styles.Row}>
        <div className={styles.RowIcon}>
          <ToolIcon name={icon} />
        </div>
        <div className={styles.RowText}>{text}</div>
      </div>
    );
  }

  return (
    <div className={classNames(styles.Container, className)}>
      <div className={styles.Title}>{title}</div>
      {rows.map(renderRow)}
    </div>
  );
}
