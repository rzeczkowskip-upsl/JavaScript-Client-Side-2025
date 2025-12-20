# Chapter VII

Obsługa wyjątków i diagnozowanie problemów

1. Rodzaje błędów – składniowe, runtime, logiczne
2. Czytanie błędów – stack trace, linia, plik
3. try / catch / throw – obsługa wyjątków
4. Debugowanie w DevTools – Breakpoints, watch, step
5. Naprawianie zepsutego kodu


## Ćwiczenie 1 — Rodzaje błędów
 
Syntax error (błąd składniowy)

```js
if (true {
  console.log("oops");
}
```

Runtime error (błąd wykonania)

```js
const user = null;
console.log(user.name);

// TypeError: Cannot read properties of null
```

Logical error (błąd logiczny)

```js
function isAdult(age) {
  return age > 18; // i'm 18!
}
```

## Ćwiczenie 2 — Czytanie błędów w konsoli

Przykład:

```text
Uncaught TypeError: Cannot read properties of null (reading 'foo')
    at e71-demo.js:45:6
```

`[file]:[line]:[column] -> e71-demo.js:45:6`

⸻

## Ćwiczenie 3 — try / catch

```js
try {
  const data = JSON.parse("nie json");
} catch (error) {
  console.error("Błąd parsowania:", error.message);
}
```

```js
function createUser(name) {
  if (!name) {
    throw new Error('Name is required.');
  }
  return { name };
}

try {
  createUser("");
} catch (e) {
  alert(e.message);
}
```

Dlaczego throw jest ważne?
- zatrzymuje wykonanie,
- jasno komunikuje problem,
- upraszcza walidację w klasach.

## Ćwiczenie 4 — Debugowanie w Chrome DevTools

1. Sources
2. click on line number → breakpoint
3. refresh (rerun code)
4. Step over, Step into

See variables, `this`, scope

## Ćwiczenie 5 – Mini-projekt: obsługa walidacji formularza na wyjątkach

Budujemy na podstawie projektu z zajęć 6.

- Stwórz nową klasę `ValidationError`, która dziedziczy po klasie `Error`.
- Jeżeli `user.getValidationErrors()` zwraca błędy, rzuć wyjątek `ValidationError`.
- Obsłuż prezentację błędów za pomocą powyższego wyjątku. 
