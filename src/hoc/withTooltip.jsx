import React, { useState } from "react";

const withTooltip = (WrappedComponent, tooltipText, position = "top") => {
  return (props) => {
    const [visible, setVisible] = useState(false);

    const positions = {
      top: "bottom-full left-1/2 transform -translate-x-1/2 mb-2",
      bottom: "top-full left-1/2 transform -translate-x-1/2 mt-2",
      left: "right-full top-1/2 transform -translate-y-1/2 mr-2",
      right: "left-full top-1/2 transform -translate-y-1/2 ml-2",
    };

    return (
      <div
        className="relative inline-block"
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
      >
        <WrappedComponent {...props} />
        {visible && (
          <div
            className={`absolute ${positions[position]} bg-gray-800 text-white text-sm px-2 py-1 rounded shadow-lg whitespace-nowrap z-10`}
          >
            {tooltipText}
          </div>
        )}
      </div>
    );
  };
};

export default withTooltip;
