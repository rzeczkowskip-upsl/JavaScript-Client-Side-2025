import { User } from '../chapter6/user.js';
import { UserManager } from '../chapter6/user-manager.js';

const form = document.querySelector('#contactForm');
const usersListContainer = document.querySelector('#users-list');
const userDetailsDialog = document.getElementById('user-details-dialog');
const userDetailsContainer = userDetailsDialog.querySelector(
  '#user-details-dialog-container',
);

const userManager = new UserManager();

const redrawUsersList = () => {
  usersListContainer.innerHTML = userManager.getUserListHtml();
};

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const data = new FormData(form);
  const maybeUser = User.fromFormData(data);
  const validationErrors = maybeUser.getValidationErrors();
  document
    .querySelectorAll(`.errors[data-input]`)
    .forEach((el) => (el.innerHTML = ''));

  if (validationErrors.length > 0) {
    validationErrors.forEach(([input, error]) => {
      const errorContainer = document.querySelector(
        `.errors[data-input="${input}"]`,
      );
      errorContainer.innerHTML = `${errorContainer.innerHTML}<p>${error}</p>`;
    });
    return;
  }

  userManager.addUser(maybeUser);
  form.reset();
  redrawUsersList();
});

// dialog control
userDetailsDialog
  .querySelector('#user-details-dialog-close')
  .addEventListener('click', () => {
    userDetailsDialog.close();
  });

usersListContainer.addEventListener('click', (e) => {
  const user = userManager.findUserById(e.target.dataset.userId);
  if (!user) {
    return;
  }

  if (e.target.matches('button[data-action="show-user-details"]')) {
    userDetailsContainer.innerHTML = user.getDetailsListHtml();
    userDetailsDialog.showModal();
    return;
  }

  if (e.target.matches('button[data-action="delete-user"]')) {
    userManager.removeUserById(user.id);
    redrawUsersList();
  }
});
