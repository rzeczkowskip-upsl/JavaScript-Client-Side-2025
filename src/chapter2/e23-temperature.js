const result = prompt('Podaj temp');
const resultAsInt = Number.parseInt(result);

const howIsIt = (temp) => {
  if (temp < 17) {
    return 'chłodno';
  }

  if (temp < 25) {
    return 'ciepło';
  }

  return 'gorąco';
};

console.log(howIsIt(resultAsInt));
