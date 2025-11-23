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

  if (/^[0-9]{3}-[0-9]{3}-[0-9]{3}$/.test(phone) === false) {
    drawList(
      ['Please enter valid phone number is xxx-xxx-xxx format.'],
      phoneErrorContainer,
    );
    isValid = false;
  }

  return isValid;
};

const users = [];
const usersListContainer = document.querySelector('#e34UserGenerator-list');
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
  // form.reset();
  drawList(
    users.map((u) => {
      return `${u.id}: ${u.name} ${JSON.stringify(u)}`;
    }),
    usersListContainer,
  );
});
