import styles from "./SectionHeading.module.css";

export function SectionHeading({
  children,
  align = "center",
  id,
}: {
  children: React.ReactNode;
  align?: "center" | "start";
  id?: string;
}) {
  return (
    <h2
      id={id}
      data-reveal
      className={`${styles.heading}${align === "center" ? ` ${styles.center}` : ""}`}
    >
      {children}
    </h2>
  );
}
