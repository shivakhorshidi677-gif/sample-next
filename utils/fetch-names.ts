

type ResponseItemType = {
  id: string;
  name: string;
};

export const fetchNames = async (): Promise<ResponseItemType[]> => {
  const url = "https://www.usemodernfullstack.dev/api/v1/users";

  try {
    const response = await fetch(url);

    if (!response.ok) {
      return [];
    }

    const data = (await response.json()) as ResponseItemType[];

    return data.map((item) => ({
      id: item.id,
      name: item.name,
    }));
  } catch (error) {
    return [];
  }
};
