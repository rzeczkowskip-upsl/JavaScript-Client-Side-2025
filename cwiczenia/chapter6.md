# Chapter VI

Tworzenie własnych obiektów (klasy)

1. Recap
2. Dlaczego obiekty przestają wystarczać
3. Obiekt → funkcja → klasa
4. Metody i odpowiedzialności – logika w klasie, nie w eventach
5. Mini-projekt: UserManager – Klasa zarządzająca użytkownikami

## Ćwiczenie 1 — Obiekt → funkcja → klasa

```js
// object
const user = { name: 'Ania', email: 'ania@test.pl' };

// factory
function createUser(name, email) {
  return { name, email };
}

// class
class User {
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

  get id() {
    return this.#id;
  }
}
```

## Cwiczenie 2 – metody i stan obiektu

Logika (formatowanie, walidacja) powinna żyć w klasie, nie w event handlerach.

```js
class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }

  getLabel() {
    return `${this.name} (${this.email})`;
  }
}
```

Wydziel pozostałe funkcje, które pasują do klasy User.

## Cwiczenie 3 – Mini-projekt: User Manager

Budujemy na podstawie projektu z zajęć 5.

- Zbuduj klasę do zarządzania listą użytkowników (dodawanie, usuwanie, pobieranie wszystkich, tworzenie listy).
- Podepnij klasę pod istniejący formularz. 
