// form has beed developed during e41-e43

const form = document.querySelector('#contactForm');
const isValidButton = document.querySelector('#is-valid-button');

isValidButton.addEventListener('click', (event) => {
  if (!form.checkValidity()) {
    console.log('Something is not yes.');
  }
});

const isValid = (data) => {
  let isValid = true;

  const name = data.get('name');
  const email = data.get('email');
  const message = data.get('message');
  const age = data.get('age');

  if (name.trim() === '') {
    console.log('Please enter a valid name.');
    isValid = false;
  }

  if (email.trim() === '') {
    console.log('Email is required.');
    isValid = false;
  }

  if (message.trim().length < 10) {
    console.log('Message has to be 10 chars or longer.');
    isValid = false;
  }

  if (age.trim() === '') {
    console.log('Please enter a valid age.');
    isValid = false;

    const parsedAge = Number.parseInt(age, 10);
    if (Number.isNaN(parsedAge) || parsedAge < 10 || parsedAge >= 100) {
      console.log('Please enter between 10 and 100.');
    }
  }

  const phone = data.get('phone');
  if (/^[0-9]{3}-[0-9]{3}-[0-9]{3}$/.test(phone) === false) {
    console.log('Please enter valid phone number is xxx-xxx-xxx format.');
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
