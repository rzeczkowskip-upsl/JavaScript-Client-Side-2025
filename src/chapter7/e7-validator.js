import { User } from '../chapter6/user.js';
import { UserManager } from '../chapter6/user-manager.js';

class ValidationError extends Error {
  constructor(errors) {
    super('Validation failed');
    this.name = 'ValidationError';
    this.errors = errors;
  }
}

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

const clearErrors = () => {
  document
    .querySelectorAll('.errors[data-input]')
    .forEach((el) => (el.innerHTML = ''));
};

const renderValidationErrors = (errors) => {
  clearErrors();
  errors.forEach(([input, error]) => {
    const errorContainer = document.querySelector(
      `.errors[data-input="${input}"]`,
    );
    if (!errorContainer) {
      return;
    }
    errorContainer.innerHTML = `${errorContainer.innerHTML}<p>${error}</p>`;
  });
};

const assertUserIsValid = (user) => {
  const errors = user.getValidationErrors();
  if (errors.length > 0) {
    throw new ValidationError(errors);
  }
};

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const data = new FormData(form);
  const user = User.fromFormData(data);

  try {
    assertUserIsValid(user);
    userManager.addUser(user);
    form.reset();
    clearErrors();
    redrawUsersList();
  } catch (error) {
    if (error instanceof ValidationError) {
      renderValidationErrors(error.errors);
      return;
    }
    console.error('Unexpected error while saving user:', error);
    alert('Something bad happened. Check console.');
  }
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
