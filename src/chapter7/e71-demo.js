// syntax
try {
  JSON.parse('not json');
} catch (error) {
  console.error(error);
}

// runtime
try {
  const user = null;
  console.log(user.name);
} catch (error) {
  console.error(error);
}

try {
  parseAge('abc');
} catch (error) {
  console.error(error);
}

// logical
const isAdult = (age) => age > 18;
console.log('Logical error example (isAdult(18)):', isAdult(18));

const add = (a, b) => {
  const result = a + b;
  return result;
};
console.log('add(2, "3"):', add(2, '3'));

let demoUsers = [
  { id: 1, name: 'John' },
  { id: 2, name: 'Jane' },
];
const removeUserBroken = (id) => {
  demoUsers.filter((u) => u.id !== id);
};
removeUserBroken(1);
console.log('Broken removeUser length:', demoUsers.length);
demoUsers = demoUsers.filter((u) => u.id !== 1);
console.log('Fixed removeUser length:', demoUsers.length);

// uncaught
null.foo;
