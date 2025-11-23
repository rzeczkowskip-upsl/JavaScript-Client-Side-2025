const ageConfirmationButton = document.querySelector('#confirm-age');
const dialog = document.querySelector('#age-dialog');
const closeButton = dialog.querySelector('button');

closeButton.addEventListener('click', () => {
  dialog.close();
});

ageConfirmationButton.addEventListener('click', (event) => {
  confirmAge();
});
