import { Fragment, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import modalService from "../../services/modal/modalService";

export default function ModalHost() {
  const entry = useSyncExternalStore(
    modalService.subscribe,
    modalService.getSnapshot
  );

  if (entry === null) return null;

  return createPortal(
    <Fragment key={entry.id}>{entry.content}</Fragment>,
    document.body
  );
}
