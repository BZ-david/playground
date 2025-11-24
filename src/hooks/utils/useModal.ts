import { useState, useCallback } from 'react';

export default function useModal(initialState: boolean = false) {
  const [modalState, setModalState] = useState(initialState);
  const toggleState = useCallback(() => {
    setModalState(!modalState);
  }, [modalState, setModalState]);
  return {
    modalState,
    setModalState,
    toggleState,
  };
}
