import classNames from "classnames";
import styles from "./_modal.module.scss";

export default function ModalContainer({ className, children }) {
  return <div className={classNames(styles.Container, className)}>{children}</div>;
}
