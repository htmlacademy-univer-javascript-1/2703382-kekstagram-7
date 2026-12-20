import { debounce } from './util.js';


const INACTIVE_FILTERS_CLASS = 'img-filters--inactive';
const ACTIVE_BUTTON_CLASS = 'img-filters__button--active';
const BUTTON_SELECTOR = '.img-filters__button';
const RANDOM_PHOTOS_COUNT = 10;
const RENDER_DELAY = 500;


const FilterId = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};


const filtersElement = document.querySelector('.img-filters');


const getShuffledPhotos = (photos) => photos
  .map((photo) => ({ photo, order: Math.random() }))
  .sort((first, second) => first.order - second.order)
  .map(({ photo }) => photo);


const getDiscussedPhotos = (photos) => [...photos]
  .sort((first, second) => second.comments.length - first.comments.length);


const initFilters = (photos, callback) => {
  const discussedPhotos = getDiscussedPhotos(photos);

  const filterIdToGetPhotos = {
    [FilterId.DEFAULT]: () => photos,
    [FilterId.RANDOM]: () => getShuffledPhotos(photos).slice(0, RANDOM_PHOTOS_COUNT),
    [FilterId.DISCUSSED]: () => discussedPhotos,
  };

  let activeButtonElement = filtersElement.querySelector(`.${ACTIVE_BUTTON_CLASS}`);

  const updatePhotos = debounce(
    (filterId) => callback(filterIdToGetPhotos[filterId]()),
    RENDER_DELAY
  );

  const onFiltersClick = (evt) => {
    const buttonElement = evt.target.closest(BUTTON_SELECTOR);

    if (!buttonElement || buttonElement === activeButtonElement) {
      return;
    }

    activeButtonElement.classList.remove(ACTIVE_BUTTON_CLASS);
    buttonElement.classList.add(ACTIVE_BUTTON_CLASS);
    activeButtonElement = buttonElement;

    updatePhotos(buttonElement.id);
  };

  filtersElement.addEventListener('click', onFiltersClick);
  filtersElement.classList.remove(INACTIVE_FILTERS_CLASS);
};


export { initFilters };
