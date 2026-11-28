const dataApiUrl = "https://dummyjson.com/users?limit=200";
const searchApiUrl = "https://dummyjson.com/users/search";

export const fetchUserData = async () => {
  try {
    const response = await fetch(dataApiUrl);

    if (!response.ok) throw new Error("No Data found....");

    const data = await response.json();
    return data?.users;
  } catch (error) {
    console.log(error);
  }
};

export const searchUserData = async (searchTerm: string) => {
  try {
    const response = await fetch(`${searchApiUrl}?q=${searchTerm}`);

    if (!response.ok) throw new Error("No Data found....");

    const data = await response.json();
    return data?.users;
  } catch (error) {
    console.log(error);
  }
};
