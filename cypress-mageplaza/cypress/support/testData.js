const DEFAULT_PASSWORD = 'Password1!!!';
const EMAIL_DOMAIN = 'gmail.com';

const firstNames = ['John', 'Mary', 'David', 'Sarah', 'Michael', 'Grace'];
const lastNames = ['Smith', 'Johnson', 'Brown', 'Davis', 'Wilson', 'Taylor'];

const randomItem = (items) => items[Math.floor(Math.random() * items.length)];

export const uniqueEmail = (firstName, lastName) => {
  const time = Date.now();
  const number = Math.floor(Math.random() * 1000);

  return `${firstName}.${lastName}.${time}${number}@${EMAIL_DOMAIN}`.toLowerCase();
};

export const randomUser = () => {
  const firstName = randomItem(firstNames);
  const lastName = randomItem(lastNames);

  return {
    firstName,
    lastName,
    email: uniqueEmail(firstName, lastName),
    password: DEFAULT_PASSWORD,
  };
};

export { DEFAULT_PASSWORD };
