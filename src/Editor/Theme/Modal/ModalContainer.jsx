import styles from "./_modal.module.scss";

export default function ModalContainer({ children }) {
  return <div className={styles.Container}>{children}</div>;
}
