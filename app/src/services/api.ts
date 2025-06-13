const API_URL = import.meta.env.VITE_API_URL;
// console.log(API_URL);

export { getBooks, handleRegister };

async function getBooks() {
  const response = await fetch(`${API_URL}/api/books?order=random&count=6`);

  if (!response.ok) {
    throw new Error(response.statusText);
  }
  return await response.json();
}

async function handleRegister(newUser) {
  console.log(newUser);
  
  const response = await fetch(`${API_URL}/api/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newUser)
  });

  if (!response.ok) {
    throw new Error(response.statusText);
  }
  return await response.json();
}