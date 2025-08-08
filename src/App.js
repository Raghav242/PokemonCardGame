import React, { useState } from "react";
import shuffle from "lodash.shuffle";
import "./App.css";

// image for the pokemon
// https://assets.pokemon.com/assets/cms2/img/pokedex/full/${pokemon.id}.png

export const pokemons = [
  { id: "004", name: "charizard" },
  { id: "010", name: "caterpie" },
  { id: "077", name: "ponyta" },
  { id: "108", name: "lickitung" },
  { id: "132", name: "ditto" },
  { id: "133", name: "eevee" },
];

const doublePokemon = shuffle([...pokemons, ...pokemons]);

export default function App() {
  const [flippedCardsIndexes, setFlippedCardsIndexes] = useState([]); // Max 2 items
  const [moves, setMoves] = useState(0);
  const [matchedCards, setmatchedCard] = useState([]);

  function flipCard(index) {
    if (flippedCardsIndexes.includes(index) || matchedCards.includes(index)) return;

    const newFlipped = [...flippedCardsIndexes, index];
    setFlippedCardsIndexes(newFlipped);
    setMoves((prev) => prev + 1);

    if (newFlipped.length === 2) {
      const [firstIndex, secondIndex] = newFlipped;

      if (doublePokemon[firstIndex].id === doublePokemon  [secondIndex].id) {
        setmatchedCard((prev) => {
          const updatedMatches = [...prev, firstIndex, secondIndex];

          // Check for a win
          if (updatedMatches.length === doublePokemon.length) {
            setTimeout(() => {
              alert("You won!");
            }, 500);
          }

          return updatedMatches;
        });
      }

      setTimeout(() => {
        setFlippedCardsIndexes([]);
      }, 500);
    }
  }

  return (
    <div className="app">
      <p data-testid="moves-count">
        {moves} <strong>moves</strong>
      </p>

      <div className="cards">
        {doublePokemon.map((pokemon, index) => {
          let isFlipped = flippedCardsIndexes.includes(index) || matchedCards.includes(index);

          return (
            <PokemonCard
              key={index}
              index={index}
              pokemon={pokemon}
              isFlipped={isFlipped}
              flipCard={flipCard}
            />
          );
        })}
      </div>
    </div>
  );
}

export function PokemonCard({ index, pokemon, isFlipped, flipCard }) {
  return (
    <button
      className={`pokemon-card ${isFlipped ? "flipped" : ""}`}
      onClick={() => flipCard(index)}
      aria-label={`pokemon-card-${pokemon.name}`}
      disabled={isFlipped} 
    >
      <div className="inner">
        <div className="front">
          <img
            src={`https://assets.pokemon.com/assets/cms2/img/pokedex/full/${pokemon.id}.png`}
            alt={pokemon.name}
            width="100"
          />
        </div>
        <div className="back">?</div>
      </div>
    </button>
  );
}
