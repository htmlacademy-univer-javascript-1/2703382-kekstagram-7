const IMAGE_TYPE_PREFIX = 'image/';

const previewElement = document.querySelector('.img-upload__preview img');
const effectPreviewElements = document.querySelectorAll('.effects__preview');

let previewUrl;

const isImageFile = (file) => file.type.startsWith(IMAGE_TYPE_PREFIX);

const showPreview = (file) => {
  previewUrl = URL.createObjectURL(file);
  previewElement.src = previewUrl;

  effectPreviewElements.forEach((effectPreviewElement) => {
    effectPreviewElement.style.backgroundImage = `url(${previewUrl})`;
  });
};

const resetPreview = () => {
  URL.revokeObjectURL(previewUrl);
};

export { isImageFile, showPreview, resetPreview };
