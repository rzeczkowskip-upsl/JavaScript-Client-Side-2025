const form = document.querySelector('#contactForm');

const drawErrors = (errors, container) => {
  container.innerHTML = `<ul>
    ${errors.map((e) => `<li>${e}</li>`).join('')}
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
    drawErrors(['Name is required.'], nameErrorContainer);
    isValid = false;
  }

  if (email.trim() === '') {
    drawErrors(['Email is required.'], emailErrorContainer);
    isValid = false;
  }

  if (message.trim().length < 10) {
    drawErrors(
      ['Message has to be 10 chars or longer.'],
      messageErrorContainer,
    );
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
  drawErrors(errors, ageErrorContainer);

  if (/^[0-9]{3}-[0-9]{3}-[0-9]{3}$/.test(phone) === false) {
    drawErrors(
      ['Please enter valid phone number is xxx-xxx-xxx format.'],
      phoneErrorContainer,
    );
    isValid = false;
  }

  return isValid;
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

  console.log({ name, email, message, age, phone });
});
