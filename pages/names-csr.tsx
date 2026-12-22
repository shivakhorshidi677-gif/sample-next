
import { useEffect, useState } from "react";
import { fetchNames } from "../utils/fetch-names";

type ResponseItemType = {
  id: string;
  name: string;
};

export default function NamesCSR() {
  const [names, setNames] = useState<ResponseItemType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadNames = async () => {
      const data = await fetchNames();
      setNames(data);
      setLoading(false);
    };

    loadNames();
  }, []);

  if (loading) {
    return <p>Loading names...</p>;
  }

  return (
    <ul>
      {names.map((item, index) => (
        <li key={`name-${index}`}>
          {item.id} : {item.name}
        </li>
      ))}
    </ul>
  );
}