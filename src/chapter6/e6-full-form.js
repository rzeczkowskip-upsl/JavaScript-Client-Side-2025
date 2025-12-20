import { User } from './user.js';
import { UserManager } from './user-manager.js';

const form = document.querySelector('#contactForm');

const userManager = new UserManager();
userManager.addUser(new User('John', 'john@example.com', '', 100, '123123123'));

const usersListContainer = document.querySelector('#users-list');

const redrawUsersList = () => {
  usersListContainer.innerHTML = userManager.getUserListHtml();
}; // rerender users html ul tag

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const data = new FormData(form);
  const maybeUser = User.fromFormData(data);
  const validationErrors = maybeUser.getValidationErrors();
  document
    .querySelectorAll(`.errors[data-input]`)
    .forEach((el) => (el.innerHTML = ''));

  if (validationErrors.length === 0) {
    userManager.addUser(maybeUser);
    form.reset();
    redrawUsersList();
    return;
  }

  validationErrors.forEach(([input, error]) => {
    const errorContainer = document.querySelector(
      `.errors[data-input="${input}"]`,
    );
    errorContainer.innerHTML = `${errorContainer.innerHTML}<p>${error}</p>`;
  });
});

const userDetailsDialog = document.getElementById('user-details-dialog');
const userDetailsContainer = userDetailsDialog.querySelector(
  '#user-details-dialog-container',
);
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

redrawUsersList();
