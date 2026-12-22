
import { fetchNames } from "../utils/fetch-names";

type ResponseItemType = {
  id: string;
  name: string;
};

type NamesISRProps = {
  names: ResponseItemType[];
};

export default function NamesISR({ names }: NamesISRProps) {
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

export async function getStaticProps() {
  const names = await fetchNames();

  return {
    props: {
      names,
    },
    revalidate: 30,
  };
}