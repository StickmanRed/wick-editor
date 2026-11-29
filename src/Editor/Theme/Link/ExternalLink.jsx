import classNames from "classnames";
import styles from "./_link.module.scss";

export default function ExternalLink({ children, className, href }) {
  return (
    <a
      className={classNames(styles.External, className)}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}
