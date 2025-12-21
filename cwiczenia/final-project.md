# Projekt zaliczeniowy — Prosta aplikacja TODO

Twoim zadaniem jest stworzenie prostej aplikacji TODO w czystym JavaScript (bez frameworków).
Aplikacja ma umożliwiać zarządzanie listą zadań wraz z datą utworzenia, statusem wykonania oraz opcjonalnym opisem.

**Termin złożenia pracy:** 4 lutego 2025 23:59:59.

## Wymagania funkcjonalne

1. **CRUD (Create, Read, Update, Delete)**
   - Dodawanie nowego zadania.
   - Wyświetlanie listy zadań.
   - Edycja istniejącego zadania (opcjonalnie).
   - Usuwanie zadania.

2. **Struktura zadania**
   Każde zadanie (ticket) musi zawierać:
   - id (automatycznie generowane),
   - tytuł (wymagany),
   - opis (niewymagany),
   - status: `todo` lub `done`,
   - datę utworzenia (generowaną automatycznie).

3. **Sortowanie**
   - Lista zadań musi być sortowana rosnąco po dacie utworzenia (od najstarszego do najnowszego).

4. **Zmiana statusu**
   - Użytkownik musi mieć możliwość oznaczenia zadania jako `done` lub przywrócenia do `todo`.

5. **Walidacja**
   - Tytuł nie może być pusty.
   - Długość tytułu i opisu powinna być ograniczona (ustal własne limity i opisz je w projekcie).
   - Walidacja powinna działać przy dodawaniu oraz (jeśli edycja jest zaimplementowana) przy edycji zadania.

6. **Obsługa błędów**
   - Aplikacja powinna obsługiwać błędy w sposób kontrolowany (np. komunikaty przy niepoprawnych danych).
   - W przypadku błędów interfejs ma informować użytkownika, co należy poprawić.

## Wymagania interfejsu

- Formularz do dodawania zadania powinien zawierać pola:
  - tytuł (wymagany),
  - opis,
  - przycisk dodawania.
- Każde zadanie na liście powinno wyświetlać:
  - tytuł,
  - datę utworzenia,
  - status,
  - przyciski akcji (szczegóły, edycja, usuwanie, zmiana statusu).
- Opis i szczegóły zadania powinny być prezentowane w oknie `dialog` (HTML), otwieranym z poziomu listy (np. przycisk „szczegóły”).

## Wymagania techniczne

- Aplikacja w HTML, CSS i JavaScript (bez frameworków).
- Logika w JavaScript oparta o manipulację DOM.
- Dane mogą być przechowywane w pamięci (tablica obiektów). Persystencja (np. `localStorage`) jest opcjonalna, ale mile widziana.
- Walidatory i obsługa błędów powinny być zgodne z materiałem z chapter7.

## Opcjonalne dodatki (nieobowiązkowe)

- Filtrowanie listy po statusie (`todo` / `done`).
- Dodatkowe reguły walidacji (np. minimalna długość tytułu).
- Prosta stylizacja (czytelny layout).

## Kryteria oceny

- Poprawne działanie operacji CRUD.
- Poprawne przechowywanie i wyświetlanie daty utworzenia.
- Poprawne sortowanie po dacie.
- Poprawna walidacja danych i obsługa błędów.
- Czytelny i zrozumiały kod.

## Punktacja

- Maksymalnie: **20 pkt** (możliwe połówki punktów).
- Wymagania podstawowe (łącznie 20 pkt):
  - CRUD (dodawanie, wyświetlanie, usuwanie): 5.0 pkt
  - Struktura zadania: 3.0 pkt
  - Sortowanie po dacie utworzenia: 2.0 pkt
  - Zmiana statusu `todo` / `done`: 2.0 pkt
  - Walidacja: 3.0 pkt
  - Obsługa błędów: 2.0 pkt
  - Wymagania interfejsu (formularz, lista, `dialog`): 2.0 pkt
  - Wymagania techniczne (DOM, brak frameworków): 1.0 pkt
- Wymagania opcjonalne są punktami **bonusowymi** i nie są wymagane do oceny 5.0. Bonus może podnieść wynik, ale **nie przekracza 20 pkt**:
  - Edycja zadania: +1.0 pkt
  - Persystencja (np. `localStorage`): +1.0 pkt
  - Opcjonalne dodatki: +0.5 pkt za każdy dodatek

**Kara za spóźnienie:** -1.0 pkt za każdy dzień opóźnienia.
