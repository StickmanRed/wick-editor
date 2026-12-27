import React, { useRef, useState } from "react";
import { Popover } from "@base-ui/react";

import WickInput from "Editor/Util/WickInput/WickInput";
import ToolIcon from "Editor/Util/ToolIcon/ToolIcon";

import "Editor/styles/Panels/Toolbox/settingsnumericslider.css";

import classNames from "classnames";

export default function SettingsNumericSlider(props) {
  const [sliderOn, setSliderOn] = useState(false);
  const target = useRef(null);

  function handleOnOpenChange(open, e) {
    if (open || !target.current.contains(e.event.target)) setSliderOn(open);
  }

  return (
    <div className="settings-numeric-slider">
      <ToolIcon
        name={props.icon}
        className={classNames("settings-numeric-slider-icon", { mobile: props.isMobile })}
      />
      <div ref={target}>
        <WickInput
          type="numeric"
          className={classNames("settings-numeric-input", { mobile: props.isMobile })}
          onChange={props.onChange}
          onFocus={() => {
            setSliderOn(true);
          }}
          onBlur={() => {
            setSliderOn(false);
          }}
          onClick={() => {
            setSliderOn(true);
          }}
          value={props.value}
          {...props.inputRestrictions}
        />
      </div>
      <Popover.Root open={sliderOn} onOpenChange={handleOnOpenChange}>
        <Popover.Portal container={document.getElementById("editor")}>
          <Popover.Positioner sideOffset={8} anchor={target}>
            <Popover.Popup initialFocus={false} finalFocus={false}>
              <Popover.Arrow className="settings-numeric-slider-popover-arrow" />
              <div className="settings-numeric-slider-container">
                <WickInput
                  type="slider"
                  containerclassname="settings-slider-wick-input-container"
                  className="settings-numeric-slider"
                  onChange={props.onChange}
                  value={props.value}
                  {...props.inputRestrictions}
                />
              </div>
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
    </div>
  );
}
