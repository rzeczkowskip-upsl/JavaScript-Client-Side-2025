export class User {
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

  getDetailsListHtml() {
    const props = ['name', 'email', 'age', 'phone'].map((prop) => {
      return `<li><strong>${prop}:</strong> ${this[prop]}</li>`;
    });

    return `<ul>
    ${props.join('')}
</ul>
<hr>
<p>${this.message}</p>`;
  }
}
