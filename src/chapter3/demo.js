const user = {
  age: 24,
  name: 'John',
  isStudent: true,
  job: {
    title: 'CEO',
  },
};

const newUser = { ...user };

const newUser2 = {
  age: user.age,
  name: user.name,
  isStudent: user.isStudent,
  job: user.job,
};

user.job.title = 'CTO';

const newUser3 = structuredClone(user);
user.job.title = 'CTO 2';

console.log({ user, newUser, newUser2, newUser3 });
