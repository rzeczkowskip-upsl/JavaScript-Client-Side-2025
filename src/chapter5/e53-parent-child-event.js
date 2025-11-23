const userListContainer = document.querySelector('#e34UserGenerator-list');

userListContainer.addEventListener('click', (e) => {
  if (e.target.matches('button[data-id]')) {
    console.log('Remove user ', e.target.dataset.id);
  }
  console.log(e);
});
