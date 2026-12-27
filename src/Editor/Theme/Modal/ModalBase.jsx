import { Dialog } from "@base-ui/react";
import classNames from "classnames";
import styles from "./_modal.module.scss";

export default function ModalBase({ children, className, open, toggle }) {
  return (
    <Dialog.Root open={open} onOpenChange={toggle}>
      <Dialog.Portal>
        <Dialog.Backdrop className={styles.Backdrop} />
        <Dialog.Popup className={classNames(styles.Popup, className)} initialFocus={false}>
          {children}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
