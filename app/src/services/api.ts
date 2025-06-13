const API_URL = import.meta.env.VITE_API_URL;
// console.log(API_URL);

export { getBooks };

async function getBooks() {
  const response = await fetch(`${API_URL}/api/books?order=random&count=6`);


  if (!response.ok) {
    throw new Error(response.statusText);
  }
  return await response.json();
}
