import css from './Modal.module.css';

import { createPortal } from 'react-dom';
import { useEffect } from 'react';

import NoteForm from '../NoteForm/NoteForm';

interface ModalProps {
  onClose: () => void;
}

function Modal({ onClose }: ModalProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);
  return createPortal(
    <div
      className={css.backdrop}
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div className={css.modal} onClick={(e) => e.stopPropagation()}>
        <NoteForm onCancel={onClose} />
      </div>
    </div>,
    document.getElementById('modal-root') as HTMLDivElement
  );
}
export default Modal;
