const form = document.querySelector('#contactForm');

const drawList = (items, container) => {
  container.innerHTML = `<ul>
    ${items.map((item) => `<li>${item}</li>`).join('')}
  </ul>`;
};

const isValid = (data) => {
  let isValid = true;

  const name = data.get('name');
  const nameErrorContainer = document.querySelector(
    '.errors[data-input="name"]',
  );
  const email = data.get('email');
  const emailErrorContainer = document.querySelector(
    '.errors[data-input="email"]',
  );
  const message = data.get('message');
  const messageErrorContainer = document.querySelector(
    '.errors[data-input="message"]',
  );
  const age = data.get('age');
  const ageErrorContainer = document.querySelector('.errors[data-input="age"]');
  const phone = data.get('phone');
  const phoneErrorContainer = document.querySelector(
    '.errors[data-input="phone"]',
  );

  if (name.trim() === '') {
    drawList(['Name is required.'], nameErrorContainer);
    isValid = false;
  }

  if (email.trim() === '') {
    drawList(['Email is required.'], emailErrorContainer);
    isValid = false;
  }

  if (message.trim().length < 10) {
    drawList(['Message has to be 10 chars or longer.'], messageErrorContainer);
    isValid = false;
  }

  let errors = [];
  if (age.trim() === '') {
    errors.push('Age is required.');
    isValid = false;
  } else {
    const parsedAge = Number.parseInt(age, 10);
    if (Number.isNaN(parsedAge) || parsedAge < 10 || parsedAge >= 100) {
      errors.push('Please enter between 10 and 100.');
      isValid = false;
    }
  }
  drawList(errors, ageErrorContainer);

  if (/^[0-9]{3}-?[0-9]{3}-?[0-9]{3}$/.test(phone) === false) {
    drawList(
      ['Please enter valid phone number is xxx-xxx-xxx or 9 digits format.'],
      phoneErrorContainer,
    );
    isValid = false;
  }

  return isValid;
};

const users = [];
const usersListContainer = document.querySelector('#users-list');

const createUserRow = (user) => {
  return `${user.name} <button data-action="show-user-details" data-user-id="${user.id}">details</button> <button data-action="delete-user" data-user-id="${user.id}">delete</button>`;
};

const redrawUsersList = () => {
  drawList(
    users.map((u) => createUserRow(u)),
    usersListContainer,
  );
};

const addUser = ({ name, ...rest }) => {
  if (!name) {
    return;
  }

  users.push({
    name,
    ...rest,
    id: Date.now(),
  });
};

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const data = new FormData(form);

  if (!isValid(data)) {
    return;
  }

  const name = data.get('name');
  const email = data.get('email');
  const message = data.get('message');
  const age = data.get('age');
  const phone = data.get('phone');

  addUser({ name, email, message, age, phone });
  form.reset();
  redrawUsersList();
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
  const user = users.find((u) => u.id.toString() === e.target.dataset.userId);
  if (!user) {
    return;
  }

  if (e.target.matches('button[data-action="show-user-details"]')) {
    drawList(
      Object.entries(user).map(([key, value]) => {
        return `<strong>${key}:</strong> ${value}`;
      }),
      userDetailsContainer,
    );

    userDetailsDialog.showModal();
    return;
  }

  if (e.target.matches('button[data-action="delete-user"]')) {
    users.splice(users.indexOf(user), 1);
    redrawUsersList();
  }
});

redrawUsersList();
