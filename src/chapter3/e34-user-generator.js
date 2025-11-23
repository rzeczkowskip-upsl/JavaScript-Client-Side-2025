const users = [];

const getUserName = () => {
  return prompt('Name?');
};

const addUser = () => {
  const name = getUserName();
  if (!name) {
    return;
  }

  users.push({
    id: Date.now(),
    name,
  });
};

const printUsers = () => console.table(users);

addUser();
addUser();
addUser();
printUsers();
