import { isEscapeKey, showModal, hideModal, HIDDEN_CLASS } from './util.js';


const COMMENT_AVATAR_SIZE = 35;
const COMMENTS_STEP = 5;
const COUNTER_SEPARATOR_TEXT = ' из ';
const COUNTER_SUFFIX_TEXT = ' комментариев';
const SHOWN_COUNT_CLASS = 'social__comment-shown-count';
const TOTAL_COUNT_CLASS = 'social__comment-total-count';


const bigPictureElement = document.querySelector('.big-picture');
const bigPictureImageElement = bigPictureElement.querySelector('.big-picture__img img');
const likesCountElement = bigPictureElement.querySelector('.likes-count');
const totalCountElement = bigPictureElement.querySelector('.comments-count');
const captionElement = bigPictureElement.querySelector('.social__caption');
const commentsListElement = bigPictureElement.querySelector('.social__comments');
const commentCounterElement = bigPictureElement.querySelector('.social__comment-count');
const commentsLoaderElement = bigPictureElement.querySelector('.comments-loader');
const cancelButtonElement = bigPictureElement.querySelector('.big-picture__cancel');
const shownCountElement = document.createElement('span');


let currentComments = [];
let shownCommentsCount = 0;


const initCommentCounter = () => {
  shownCountElement.classList.add(SHOWN_COUNT_CLASS);
  totalCountElement.classList.add(TOTAL_COUNT_CLASS);
  commentCounterElement.replaceChildren(
    shownCountElement,
    COUNTER_SEPARATOR_TEXT,
    totalCountElement,
    COUNTER_SUFFIX_TEXT
  );
};


initCommentCounter();


const createCommentElement = ({ avatar, name, message }) => {
  const commentElement = document.createElement('li');
  commentElement.classList.add('social__comment');


  const avatarElement = document.createElement('img');
  avatarElement.classList.add('social__picture');
  avatarElement.src = avatar;
  avatarElement.alt = name;
  avatarElement.width = COMMENT_AVATAR_SIZE;
  avatarElement.height = COMMENT_AVATAR_SIZE;


  const textElement = document.createElement('p');
  textElement.classList.add('social__text');
  textElement.textContent = message;


  commentElement.append(avatarElement, textElement);


  return commentElement;
};


const updateCommentCounter = () => {
  shownCountElement.textContent = shownCommentsCount;
  totalCountElement.textContent = currentComments.length;
};


const renderNextComments = () => {
  const nextComments = currentComments.slice(shownCommentsCount, shownCommentsCount + COMMENTS_STEP);
  const fragment = document.createDocumentFragment();


  nextComments.forEach((comment) => {
    fragment.append(createCommentElement(comment));
  });


  commentsListElement.append(fragment);
  shownCommentsCount += nextComments.length;


  updateCommentCounter();
  commentsLoaderElement.classList.toggle(HIDDEN_CLASS, shownCommentsCount >= currentComments.length);
};


const onCommentsLoaderClick = () => {
  renderNextComments();
};


function closeBigPicture() {
  hideModal(bigPictureElement);
  document.removeEventListener('keydown', onDocumentKeydown);
  cancelButtonElement.removeEventListener('click', onCancelButtonClick);
  commentsLoaderElement.removeEventListener('click', onCommentsLoaderClick);
}


function onDocumentKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeBigPicture();
  }
}


function onCancelButtonClick() {
  closeBigPicture();
}


const openBigPicture = ({ url, description, likes, comments }) => {
  bigPictureImageElement.src = url;
  bigPictureImageElement.alt = description;
  likesCountElement.textContent = likes;
  captionElement.textContent = description;


  currentComments = comments;
  shownCommentsCount = 0;
  commentsListElement.replaceChildren();
  renderNextComments();


  showModal(bigPictureElement);
  document.addEventListener('keydown', onDocumentKeydown);
  cancelButtonElement.addEventListener('click', onCancelButtonClick);
  commentsLoaderElement.addEventListener('click', onCommentsLoaderClick);
};


export { openBigPicture };
