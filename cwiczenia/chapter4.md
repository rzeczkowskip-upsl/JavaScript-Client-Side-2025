# Chapter IV

**Obsługa formularzy**

1. Recap
2. Formularze – podstawy
3. Walidacja HTML5 + własna walidacja
4. Wyświetlanie błędów i UX
5. Mini projekt

## Ćwiczenie 1 — Obsługa formularza

Zdarzenie submit, pobieranie danych, FormData.

```html
<form id="contactForm">
  <label>
    Imię:
    <input type="text" name="name" required />
  </label>

  <label>
    Email:
    <input type="email" name="email" required />
  </label>

  <label>
    Wiadomość:
    <textarea name="message" required minlength="10"></textarea>
  </label>

  <button type="submit">Wyślij</button>
</form>
```

```js
const form = document.querySelector('#contactForm');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const data = new FormData(form);

  const name = data.get('name');
  const email = data.get('email');
  const message = data.get('message');

  console.log(name, email, message);
});
```

## Ćwiczenie 2 — Walidacja HTML5

`required`, `pattern`, `min`, `max`, `type=email`

```html
<input type="email" required />
<input type="number" min="0" max="100" />
<input type="text" pattern="[A-Za-z]+" />
<textarea minlength="10"></textarea>
```

```js
if (!form.checkValidity()) {
  console.log('Something is not yes.');
  return;
}
```

## Ćwiczenie 3 — Własna walidacja

```js
if (!!email || !email.includes('@')) {
  errors.push("Email has to include '@'");
}
```

```js
const parsedNumber = Number.parseInt(number, 10);
if (Number.isNaN(parsedNumber) || parsedNumber < 0 || parsedNumber >= 100) {
  console.log('Number has to be in 0-100 range.');
}
```

```js
if (text.trim().test(/[A-Za-z]+/)) {
  console.log('Invalid text format. Only letters are allowed.');
}
```

```js
if (message.trim().length < 10) {
  console.log('Message has to be at least 10 chars.');
}
```

## Ćwiczenie 4 — Wyświetlanie błędów

Generowanie HTML vs React

```js
if (errors.length > 0) {
  errorsBox.innerHTML = "<ul>" + errors.map(e => `<li>${e}</li>`).join("") + "</ul>";
  return;
}
```

## Ćwiczenie 5 – Mini-projekt: Generator użytkowników v2

Nowa wersja generatora użytkowników:

**Było:**

- pobiera nazwę użytkownika (prompt),
- tworzy z niej obiekt user `{ id: number, user: ... }`,
- zapisuje użytkownika do tablicy users,
- wyświetla aktualną listę w konsoli.

```js
const users = [];

const getUserName = () => {
  return prompt('Name?');
};

const addUser = () => {
  const name = getUserName();
  if (!name) {
    return;
  }

  users.push({
    id: Date.now(),
    name,
  });
};

const printUsers = () => console.table(users);

addUser();
addUser();
addUser();
printUsers();
```

**Do zrobienia:**

- pobiera nazwę użytkownika przez formularz,
  - nie pozwala przesłać pustej wartości (pokazuje błąd)
- tworzy z niej obiekt user `{ id: number, user: ... }`,
- zapisuje użytkownika do tablicy users,
- wyświetla aktualną listę na stronie po każdej zmianie.
