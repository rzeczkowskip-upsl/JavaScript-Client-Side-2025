# Chapter 1 

Narzędzia przydatne w pracy programisty web po stronie klienckiej.

```js
console.log('Hello from DevTools!');
```

## Ćwiczenie 1 – wyświetlanie zmiennych w tekście

1. Dodaj zmienną `name` z dowolnym imieniem.
2. Wyświetl powitanie dla wpisanej osoby.

```js
const name = 'John';
console.log(`Hello ${name}`);
```

## Ćwiczenie 2 – przekazywanie parametrów

1. Zdefiniuj funkcję witającą.
2. Wywołaj funkcję z dowolną wartością

```js
export function greet(user) {
  console.log('Hello ' + userName);
}
greet('John');
```

## Ćwiczenie 3 – pobieranie danych od użytkownika

Zamiast przekazywać parametr, pobierz dane od użytkownika za pomocą `prompt`.

```js
export function askAndGreet() {
  const name = prompt('Who are you?');
  console.log(`Hello ${name}!`);
}
askAndGreet();
```

## Ćwiczenie 4 – wyświetlanie na stronie

Zdefiniuj funkcję witającą, która pobierze od użytkownika imię i wyświetli je na stronie.

```js
export function askAndPrint() {
  const name = prompt('Who are you?');
  document.querySelector('#greeting').innerText = `Hello ${name}.`;
}
askAndPrint();
```
