import { useEffect, useRef } from "react";

const OutsideClickHandler = ({ children, onOutsideClick, enabled = true }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (!enabled) return;

    const handleClick = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        onOutsideClick?.(event);
      }
    };

    document.addEventListener("mousedown", handleClick);
    document.addEventListener("touchstart", handleClick);

    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("touchstart", handleClick);
    };
  }, [onOutsideClick, enabled]);

  return <div ref={ref}>{children}</div>;
};

export default OutsideClickHandler;
