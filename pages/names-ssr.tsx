

import { fetchNames } from "../utils/fetch-names";

type ResponseItemType = {
  id: string;
  name: string;
};

type NamesSSRProps = {
  names: ResponseItemType[];
};

export default function NamesSSR({ names }: NamesSSRProps) {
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

export async function getServerSideProps() {
  const names = await fetchNames();

  return {
    props: {
      names,
    },
  };
}
