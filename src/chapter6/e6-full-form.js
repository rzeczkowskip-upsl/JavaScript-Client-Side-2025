class User {
  #id;

  name;
  email;
  message;
  age;
  phone;

  constructor(name, email, message, age, phone) {
    this.#id = `user-${crypto.randomUUID()}`;

    this.name = name;
    this.email = email;
    this.message = message;
    this.age = age;
    this.phone = phone;
  }

  /**
   * @param formData FormData
   */
  static fromFormData(formData) {
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    const age = formData.get('age');
    const phone = formData.get('phone');

    return new User(name, email, message, age, phone);
  }

  get id() {
    return this.#id;
  }

  getLabel() {
    return `${this.name} (${this.email})`;
  }

  getValidationErrors() {
    const errors = [];

    if (this.name.trim() === '') {
      errors.push(['name', 'Name is required.']);
    }

    if (this.email.trim() === '') {
      errors.push(['email', 'Email is required.']);
    }

    if (this.message.trim().length < 10) {
      errors.push(['message', 'Message has to be 10 chars or longer.']);
    }

    if (this.age.trim() === '') {
      errors.push(['age', 'Age is required.']);
    } else {
      const parsedAge = Number.parseInt(this.age, 10);
      if (Number.isNaN(parsedAge) || parsedAge < 10 || parsedAge >= 100) {
        errors.push(['age', 'Please enter between 10 and 100.']);
      }
    }

    if (/^[0-9]{3}-?[0-9]{3}-?[0-9]{3}$/.test(this.phone) === false) {
      errors.push([
        'phone',
        'Please enter valid phone number is xxx-xxx-xxx or 9 digits format.',
      ]);
    }

    return errors;
  }
}

const form = document.querySelector('#contactForm');

const drawList = (items, container) => {
  container.innerHTML = `<ul>
    ${items.map((item) => `<li>${item}</li>`).join('')}
  </ul>`;
}; // draw html ul tag

const users = [new User('John', 'john@example.com', '', 100, '123123123')]; // users list
const usersListContainer = document.querySelector('#users-list');

const createUserRow = (user) => {
  return `${user.getLabel()} <button data-action="show-user-details" data-user-id="${user.id}">details</button> <button data-action="delete-user" data-user-id="${user.id}">delete</button>`;
}; // return user row html

const redrawUsersList = () => {
  drawList(
    users.map((u) => createUserRow(u)),
    usersListContainer,
  );
}; // rerender users html ul tag

const addUser = ({ name, ...rest }) => {
  if (!name) {
    return;
  }

  users.push({
    name,
    ...rest,
    id: Date.now(),
  });
}; // add user to list

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const data = new FormData(form);
  const maybeUser = User.fromFormData(data);
  const validationErrors = maybeUser.getValidationErrors();
  document
    .querySelector(`.errors[data-input]`)
    .forEach((el) => (el.innerHTML = ''));

  if (validationErrors.length === 0) {
    addUser(maybeUser);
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
  const user = users.find((u) => u.id.toString() === e.target.dataset.userId);
  if (!user) {
    return;
  }

  if (e.target.matches('button[data-action="show-user-details"]')) {
    drawList(
      Object.entries(user).map(([key, value]) => {
        return `<strong>${key}:</strong> ${value}`;
      }), // get user details html
      userDetailsContainer,
    );

    userDetailsDialog.showModal();
    return;
  }

  if (e.target.matches('button[data-action="delete-user"]')) {
    users.splice(users.indexOf(user), 1); // remove user from list
    redrawUsersList();
  }
});

redrawUsersList();
