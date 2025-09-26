import type { Spell } from "../interfaces/Spell.ts";
import {
  AllSpellsDiv,
  SpellDiv,
  Name,
  Image,
  Detail,
  HandMovement
} from "./SpellList.styles.ts";


export default function SpellList(props: { data: Spell[] }) {
  const valid = props.data
    .filter(spell => {
      return spell.attributes.image && spell.attributes.name.toLowerCase() !== "atmospheric charm";
    }); // removing the atmospheric charm spell because its long and only choosing the spells that have an image for proper display

  return (
    <AllSpellsDiv>
      {valid.map(spell => (

        <SpellDiv key={spell.id}>
          <Name>{spell.attributes.name}</Name>

          <Image
            src={spell.attributes.image}
            alt={`Image of ${spell.attributes.name}`}
          />

          <Detail>
            <strong>Category:</strong> {spell.attributes.category ? spell.attributes.category : "Unknown"}
          </Detail>

          <Detail>
            <strong>Effect:</strong> {spell.attributes.effect ? spell.attributes.effect : "None"}
          </Detail>

          <HandMovement>
            <strong>Wand Motion:</strong> {spell.attributes.hand ? spell.attributes.hand : "Unknown"}
          </HandMovement>

        </SpellDiv>

      ))}
    </AllSpellsDiv>
  );
}
