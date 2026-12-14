import ActionButton from "Editor/Util/ActionButton/ActionButton";
import styles from "./_modal.module.scss";

export default function ModalCloseButton({ toggle }) {
  return (
    <div className={styles.CloseIcon}>
      <ActionButton color="tool" icon="cancel-white" action={toggle} />
    </div>
  );
}
