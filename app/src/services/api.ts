import axiosInstance from "./axios";
// console.log(API_URL);

export { getBooks, handleRegister };

async function getBooks() {
  const response = await axiosInstance.get(`/api/books?order=random&count=6`);

  if (response.status !== 200) {
    throw new Error(response.statusText);
  }
  return response.data;
}

async function handleRegister(newUser) {
  console.log(newUser);

  const response = await axiosInstance.post(`/api/register`, newUser);


  if (!response.status.toString().startsWith("2")) {
    throw new Error(response.statusText);
  }
  
  return response.data;
}