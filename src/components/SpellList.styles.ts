import styled from "styled-components";

export const AllSpellsDiv = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  width: 100%;
  padding: 10px;
  gap: 20px;
  background-color: #f8f3e6;
  overflow-x: hidden;
`;

export const SpellDiv = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  width: 280px;
  padding: 20px;
  background-color: #fdfaf2;
  border: 2px solid #8b4513;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  border-radius: 8px;
  text-align: center;
`;

export const Name = styled.h2`
  color: #5d4037;
  margin: 0 0 12px;
  font-size: 22px;
  font-weight: bold;
  text-shadow: 1px 1px 1px rgba(0, 0, 0, 0.1);
`;

export const Image = styled.img`
  margin: 0 auto 12px;
  border: 2px solid #a1887f;
  border-radius: 6px;
  width: 120px;
  height: 120px;
  object-fit: cover;
`;

export const Detail = styled.p`
  margin: 6px 0;
  font-size: 14px;
  color: #4e342e;
  word-wrap: break-word;
`;

export const HandMovement = styled(Detail)`
  color: #b71c1c;
  font-style: italic;
`;
