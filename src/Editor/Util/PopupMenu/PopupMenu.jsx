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

import { Popover } from "@base-ui/react";
import "./_popupmenu.scss";

import classNames from "classnames";

export default function PopupMenu(props) {
  let target = document.getElementById(props.target);
  return (
    <Popover.Root
      open={props.isOpen}
      onOpenChange={(open, e) => {
        if (!target.contains(e.event.target)) props.toggle(open);
      }}
    >
      <Popover.Portal>
        <Popover.Positioner sideOffset={props.mobile ? 2 : 8} anchor={target}>
          <Popover.Popup className={classNames("popup-menu-popover", props.mobile && "mobile")}>
            {!props.mobile && <Popover.Arrow className="popup-menu-popover-arrow" />}
            {props.children}
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
