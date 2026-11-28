const url = "https://dummyjson.com/products/search?q";

export const fetchProductResults = async (
  query: string,
  controller: AbortController,
) => {
  try {

    const response = await fetch(`${url}=${encodeURIComponent(query)}`, {
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error("Something went Wrong..!");
    }

    const data = await response.json();

    return data?.products;
  } catch (error: any) {
    if (error.name !== "AbortError") {
      console.error(error.name);
    }
  }
};
