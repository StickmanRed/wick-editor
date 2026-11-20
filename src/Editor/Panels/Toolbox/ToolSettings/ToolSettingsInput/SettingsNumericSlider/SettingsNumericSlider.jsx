import React, { useRef, useState } from 'react';
//import { Popover } from 'reactstrap';

import WickInput from 'Editor/Util/WickInput/WickInput';
import ToolIcon from 'Editor/Util/ToolIcon/ToolIcon';

import 'Editor/styles/Panels/Toolbox/settingsnumericslider.css';

import classNames from 'classnames';

export default function SettingsNumericSlider (props) {

  const [sliderOn, setSliderOn] = useState(false);
  const target = useRef(null);
  
  return (
    <div className="settings-numeric-slider">
      <ToolIcon 
        name={props.icon} 
        className={classNames("settings-numeric-slider-icon", {mobile: props.isMobile})}/>
      <div ref={target}><WickInput
        type="numeric"
        className={classNames("settings-numeric-input", {"mobile": props.isMobile})}
        onChange={props.onChange}
        onFocus={() => {setSliderOn(true)}}
        onBlur={() => {setSliderOn(false)}}
        onClick={() => {setSliderOn(true)}}
        value={props.value}
        {...props.inputRestrictions}
      /></div>
      {/*<Popover
        className="settings-numeric-slider-popover"
        isOpen={sliderOn}
        toggle={() => {setSliderOn(!sliderOn)}}
        placement="bottom"
        target={target}
        container={document.getElementById('editor')}
      >
        <div className="settings-numeric-slider-container">
          <WickInput
            type="slider"
            containerclassname="settings-slider-wick-input-container"
            className="settings-numeric-slider"
            onChange={props.onChange}
            value={props.value}
            {...props.inputRestrictions} />
        </div>
      </Popover>*/}
    </div>
  )
}
