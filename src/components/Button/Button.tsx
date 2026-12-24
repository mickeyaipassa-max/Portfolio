import { PillLayers } from "@/components/Glass/Glass";
import styles from "./Button.module.css";

type ButtonState = "default" | "hover" | "pressed" | "disabled";

type ButtonProps = {
  type: "primary" | "secondary";
  size: "s" | "m" | "l";
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  /**
   * Forces a specific visual state regardless of real interaction —
   * used only by the component library showcase to demo Hover/Pressed
   * states statically. Live usage should omit this and rely on real
   * :hover/:active/:disabled.
   */
  forceState?: ButtonState;
  /** Fills the width of its parent instead of hugging its own content. */
  fill?: boolean;
  /** Submits the form it sits in. */
  submit?: boolean;
};

const STATE_CLASS: Record<ButtonState, string> = {
  default: "",
  hover: styles.hover,
  pressed: styles.pressed,
  disabled: styles.disabled,
};

export function Button({
  type,
  size,
  children,
  href,
  onClick,
  disabled,
  forceState,
  fill = false,
  submit = false,
}: ButtonProps) {
  const state: ButtonState = forceState ?? (disabled ? "disabled" : "default");
  const className = [
    styles.button,
    styles[type],
    styles[size],
    fill ? styles.fill : "",
    forceState === undefined ? styles.live : "",
    STATE_CLASS[state],
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <PillLayers tone={type} />
      {children}
    </>
  );

  if (href && state !== "disabled") {
    return (
      <a href={href} className={className} onClick={onClick}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={submit ? "submit" : "button"}
      className={className}
      onClick={onClick}
      disabled={state === "disabled"}
    >
      {content}
    </button>
  );
}
