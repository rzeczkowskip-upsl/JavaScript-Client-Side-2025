// potwierdzanie wieku
// czy masz 18? y/n
// na pewno? "tak"
// alert nie wierzę

const confirmAge = () => {
  const answer = confirm('Czy masz 18 lat?');

  if (!answer) {
    console.log('Get out!');
    return;
  }

  const youSureAnswer = prompt('Are you sure?');
  if (youSureAnswer !== 'yes') {
    console.log('nope');
    return;
  }

  alert('No wai');
};

const ageConfirmationButton = document.querySelector('#confirm-age');
ageConfirmationButton.addEventListener('click', (event) => {
  confirmAge();
});
