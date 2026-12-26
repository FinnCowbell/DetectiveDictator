import React, { useRef, useState } from "react";
import eye from "../../media/eye.png";
import { css } from "../../helpers/css";

export const Eye: React.FC<{ toggle: (arg: boolean) => void }> = ({ toggle }) => {
  const [pressed, setPressed] = useState(false);
  const [holding, setHolding] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const start = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || event.button !== 0 || timeout.current !== null) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setPressed(true);
    timeout.current = setTimeout(() => {
      setHolding(true);
      toggle(true);
    }, 400);
  };
  const release = React.useCallback(() => {
    if (timeout.current === null) return;
    clearTimeout(timeout.current);
    timeout.current = null;
    toggle(false);
    setPressed(false);
    setHolding(false);
  }, [toggle]);

  React.useEffect(() => {
    window.addEventListener("blur", release);
    document.addEventListener("visibilitychange", release);
    return () => {
      window.removeEventListener("blur", release);
      document.removeEventListener("visibilitychange", release);
      release();
    };
  }, [release]);

  return (
    <div
      className={css('eye', { 'holding': holding, 'pressed': !holding && pressed })}
      onPointerDown={start}
      onPointerUp={release}
      onPointerCancel={release}
      onLostPointerCapture={release}
    >
      <div>
        <img draggable={false} src={eye} alt="Hold to reveal roles" />
      </div>
    </div>
  );
};