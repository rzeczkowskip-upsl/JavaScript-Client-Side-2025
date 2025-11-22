```js
console.log('Hello from DevTools!');
```
1. Dodaj zmienną `name` z dowolnym imieniem.
2. Wyświetl powitanie dla wpisanej osoby.

```js
const name = 'John';
console.log(`Hello ${name}`);
```
1. Zdefiniuj funkcję witającą.
2. Wywołaj funkcję z dowolną wartością

```js
export function greet(user) {
  console.log('Hello ' + userName);
}
greet('John');
```
Zamiast przekazywać parametr, pobierz dane od użytkownika za pomocą `prompt`.

```js
export function askAndGreet() {
  const name = prompt('Who are you?');
  console.log(`Hello ${name}!`);
}
askAndGreet();
```
Zdefiniuj funkcję witającą, która pobierze od użytkownika imię i wyświetli je na stronie.

```js
export function askAndPrint() {
  const name = prompt('Who are you?');
  document.querySelector('#greeting').innerText = `Hello ${name}.`;
}
askAndPrint();
```
