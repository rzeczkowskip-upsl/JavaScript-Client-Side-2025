import './style.css';

//## Gra: Zgadnij liczbę
//
// - losowanie liczb,
// - porównania,
// - pętle i zakończenie programu po trafieniu.

const game = () => {
  // wybrac liczbe (wylosowac)
  const secret = Number.parseInt(Math.random() * 10);
  let counter = 0;

  while (true) {
    const guess = Number.parseInt(prompt('Zgadnij liczbe od 0 do 9:'));

    if (Number.isNaN(guess)) {
      console.log('Popraw się');
    }

    counter += 1;
    if (secret === guess) {
      break;
    }
  }

  console.log(`Win in ${counter} tries`);
};
game();
// //`for`, `while`, `do...while`
// //
// // `forEach`, `map`
//
// // break;
// // continue;
//
// const results = [];
// for (let i = 1; i <= 10; i += 1) {
//   const row = [];
//
//   for (let j = 1; j < 11; j += 1) {
//     row.push(i * j);
//   }
//
//   results.push(row);
// }
//
// console.log(results);
// //
// const loopfunc = () => {
//   for (let i = 0; i < 10; i += 1) {
//     if (i === 2) {
//       continue;
//     }
//
//     if (i === 5) {
//       return;
//     }
//
//     if (i === 8) {
//       break;
//     }
//
//     console.log(i);
//   }
//
//   console.log('asd');
// };
//
// loopfunc();
// //
// // for (let i = 0; i < 10; i += 1) {
// //   if (i === 2) {
// //     continue;
// //   }
// //
// //   if (i === 5) {
// //     // return;
// //   }
// //
// //   if (i === 8) {
// //     break;
// //   }
// //
// //   console.log(i);
// // }
// //
// // console.log('asd');
// //`if`, `else if`, `else`
// //
//
// // Skrypt pobierania temperatury – chłodno, ciepło, gorąco.
//
// // const result = prompt('Podaj temp');
// // const resultAsInt = Number.parseInt(result);
// //
// // const howisit = (temp) => {
// //   if (temp < 17) {
// //     return 'chłodno';
// //   }
// //
// //   if (temp < 25) {
// //     return 'ciepło';
// //   }
// //
// //   return 'gorąco';
// // };
// //
// // console.log(howisit(resultAsInt));
//
// // console.log(resultAsInt);
// // return;
//
// // const myfunc = (a) => {
// //   let result = false;
// //   if (a > 4) {
// //     return true;
// //   }
// //
// //   // condition ? ifTrue : ifFalse;
// //   return a % 2 === 0;
// //   // if (a % 2 === 0) {
// //   //   return true;
// //   // }
// //   // return false;
// // };
