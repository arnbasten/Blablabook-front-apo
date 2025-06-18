import axiosInstance from "./axios";
// console.log(API_URL);

export { getBooks, getUserList, handleRegister, handleLogin };

async function getBooks() {
  const response = await axiosInstance.get(`/books?order=random&count=6`);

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

async function getUserList() {
  const response = await axiosInstance.get(`/me/list`);

  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}