
import { fetchNames } from "../utils/fetch-names";

type ResponseItemType = {
  id: string;
  name: string;
};

type NamesSSGProps = {
  names: ResponseItemType[];
};

export default function NamesSSG({ names }: NamesSSGProps) {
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
  };
}