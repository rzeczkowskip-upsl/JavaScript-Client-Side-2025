# Chapter V

Obsługa zdarzeń i okien dialogowych.

## Ćwiczenie 1 — Podstawy `addEventListener`

**Kliknięcie przycisku**

```js
const btn = document.querySelector('#btn');

btn.addEventListener('click', () => {
  console.log('Button clicked!');
});
```

**Pobranie wartości z inputa**

## Ćwiczenie 2 — Zdarzenia i event.target

```js
const box = document.querySelector('#box');

box.addEventListener('click', (event) => {
  event.target.textContent = "I've been clicked!";
});
```

## Ćwiczenie 3 — Propagacja zdarzeń

```html
<div id="parent">
  <button id="child">Kliknij</button>
</div>
```

```js
parent.addEventListener('click', () => {
  console.log('Click parent');
});

child.addEventListener('click', () => {
  console.log('Click child');
});
```

```js
list.addEventListener('click', (e) => {
  if (e.target.matches('button.delete')) {
    console.log('Remove user ', e.target.dataset.id);
  }
});
```

## Ćwiczenie 4 — Okna dialogowe

`alert`, `prompt`, `confirm`
`<dialog>`

https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog

```html
<dialog>
  <button autofocus>Close</button>
  <p>This modal dialog has a groovy backdrop!</p>
</dialog>
<button>Show the dialog</button>
```

```css
::backdrop {
  background-image: linear-gradient(
    45deg,
    magenta,
    rebeccapurple,
    dodgerblue,
    green
  );
  opacity: 0.75;
}
```

```js
const dialog = document.querySelector('dialog');
const showButton = document.querySelector('dialog + button');
const closeButton = document.querySelector('dialog button');

showButton.addEventListener('click', () => {
  dialog.showModal();
});

closeButton.addEventListener('click', () => {
  dialog.close();
});
```

## Ćwiczenie 5 – Mini-projekt: Generator użytkowników v2.1

Budujemy na podstawie projektu z zajęć 4.

Dodać możliwość:

- usuwania użytkownika (z potwierdzeniem confirm/dialog)
- kliknięcia elementu, by pokazać szczegóły (ID, email)

Opcja

- dodania wizualnego feedbacku (hover, active)
