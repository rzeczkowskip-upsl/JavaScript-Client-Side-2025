const game = () => {
  // wybrac liczbe (wylosowac)
  const secret = Number.parseInt((Math.random() * 10).toString());
  let counter = 0;

  while (true) {
    const guess = Number.parseInt(prompt('Zgadnij liczbę od 0 do 9:'));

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
