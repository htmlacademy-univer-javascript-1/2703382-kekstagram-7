const HIDDEN_CLASS = 'hidden';
const MODAL_OPEN_CLASS = 'modal-open';
const ESCAPE_KEY = 'Escape';


const isEscapeKey = (evt) => evt.key === ESCAPE_KEY;


const checkStringLength = (string, maxLength) => string.length <= maxLength;


const showModal = (modalElement) => {
  modalElement.classList.remove(HIDDEN_CLASS);
  document.body.classList.add(MODAL_OPEN_CLASS);
};


const hideModal = (modalElement) => {
  modalElement.classList.add(HIDDEN_CLASS);
  document.body.classList.remove(MODAL_OPEN_CLASS);
};


const debounce = (callback, timeoutDelay) => {
  let timeoutId;

  return (...parameters) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...parameters), timeoutDelay);
  };
};


export { HIDDEN_CLASS, isEscapeKey, checkStringLength, showModal, hideModal, debounce };
