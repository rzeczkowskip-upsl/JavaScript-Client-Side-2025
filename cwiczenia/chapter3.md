# Chapter III

**Obiekty i funkcje**

1. Recap
2. Obiekty
3. Funkcje
4. Obiekty i funkcje
5. Mini projekt

## Ćwiczenie 1 – Obiekty

**Tworzenie obiektu**

```js
const user = {
  name: 'John',
  age: 22,
  isStudent: true,
};
```

**Odczyt właściwości obiektu**

```js
console.log(user.name);
console.log(user['age']);

const prop = 'isStudent';
console.log(user[prop]);
```

```js
console.log(user?.name?.firstName);
```

**Mutacje**

```js
user.age = 23;
user.city = 'Gdańsk';
```

```js
delete user.isStudent;
```

**Pass as ref**

```js
const a = { x: 10 };
const b = a;
b.x = 99;

console.log(a.x);
```

## Ćwiczenie 2 – Funkcje

**Deklaracja funkcji**

```js
function greet(name) {
  console.log('Cześć ' + name + '!');
}
```

**Arrow function**

```js
const sum = (a, b) => a + b;

const sub = (a, b) => {
  return a - b;
};
```

**Wartości domyślne atrybutów**

```js
const hello = (name = 'Anonim') => {
  console.log('Hej ' + name);
};
```

---

Funkcja obliczająca wartość z ciągu Fibonacciego

## Ćwiczenie 3 – Obiekty i funkcje

**Metoda w obiekcie**

```js
const car = {
  brand: 'Toyota',
  drive() {
    console.log('Wrrrum!');
  },
  startEngine: () => 'wawawa',
};
```

**Modyfikacja obiektu za pomocą funkcji**

```js
function birthday(user) {
  user.age += 1;
}
```

**Kopiowanie obiektu**

```js
const newUser = { ...user };
```

## Ćwiczenie 4 – Mini-projekt: Generator użytkowników

- pobiera nazwę użytkownika (prompt),
- tworzy z niej obiekt user `{ id: number, user: ... }`,
- zapisuje użytkownika do tablicy users,
- wyświetla aktualną listę w konsoli.
