import type { CSSProperties, ReactNode } from "react";
import styles from "./Viewfinder.module.css";

/** Two corners around something, as in the viewfinder of a camera: the signature of Fotoreisshop. */
export function Viewfinder({
  className,
  style,
  children,
}: {
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  return (
    <div className={`${styles.viewfinder}${className ? ` ${className}` : ""}`} style={style}>
      {children}
    </div>
  );
}
