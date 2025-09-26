import { useEffect, useState } from "react";
import { ParentDiv, Title } from "./App.styles.ts";
import SpellList from "./components/SpellList.tsx";
import type { Spell } from "./interfaces/Spell.ts";

export default function App() {
  const [data, setData] = useState<Spell[]>([]);

  useEffect(() => {
    async function fetchData(): Promise<void> {
      const rawData = await fetch("https://api.potterdb.com/v1/spells");
      const response = await rawData.json();
      setData(response.data);
    }
    fetchData()
      .then(() => console.log("Data Fetch Successful!"))
      .catch((e: Error) => console.log("Error! - " + e));
    }, [data.length]);

  return (
    <ParentDiv>
      <Title>🪄 The Book of Spells 🪄</Title>
      <SpellList data={data} />
    </ParentDiv>
  );
}
