import axiosInstance from "./axios";
// console.log(API_URL);


async function getBooks() {
  const response = await axiosInstance.get(`/books?order=random&count=6`);

  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

// GET résultats de la recherche
async function getFilteredBooks(searchTerm: string) {
  const count = 10;
  const page = 1;
  const response = await axiosInstance.get(`/books?searchTerm=${searchTerm}&count=${count}&page=${page}`);

  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

// GET details d'un livre
async function getBookDetails(bookId: string) {
  const response = await axiosInstance.get(`/books/${bookId}`)

  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}


async function handleRegister(newUser) {
  console.log(newUser);

  const response = await axiosInstance.post(`/register`, newUser);


  if (!response.status.toString().startsWith("2")) {
    throw new Error(response.statusText);
  }
  
  return response.data;
}

async function handleLogin(email: string, password: string) {
  const response = await axiosInstance.post(`/login`, { email, password });

  if (!response.status.toString().startsWith("2")) {
    throw new Error(response.statusText);
  }

  return response.data;
}

async function getUserLists() {
  const response = await axiosInstance.get(`/me/list`);

  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

async function getUserList(listId: string) {
  console.log(listId);
  
  const response = await axiosInstance.get(`/me/list/${listId}`);

   if (!response.status.toString().startsWith("2")) {
    throw new Error(response.statusText);
  }
  return response.data;
}

async function createUserList(data: string) {
  const response = await axiosInstance.post('/me/list', {name: data}, 
    { 
      headers: {
    'Content-Type': 'application/json'
  }});

   if (!response.status.toString().startsWith("2")) {
    throw new Error(response.statusText);
  }
  return response.data;
}

export { getBooks, handleRegister, handleLogin, getFilteredBooks, getUserLists, getUserList, createUserList, getBookDetails };
