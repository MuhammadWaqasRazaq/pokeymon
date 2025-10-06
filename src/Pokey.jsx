import { useEffect, useState } from "react";
import React from "react";
import PokemonCard from "./PokemonCard";

function Pokey() {
  const [pokeymon, setPokeymon] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const Apikey = "https://pokeapi.co/api/v2/pokemon?limit=124";

  const fetchpokemon = async () => {
    try {
      let res = await fetch(Apikey);
      let data = await res.json();

      const detailedOkeymonData = data.results.map(async (currpoky) => {
        const res = await fetch(currpoky.url);
        const data = await res.json();
        return data;
      });

      const detailedResponse = await Promise.all(detailedOkeymonData);

      setPokeymon(detailedResponse);
      setLoading(false);
    } catch (error) {
      setError(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchpokemon();
  }, []);

  if (error)
    return (
      <div className="flex justify-center items-center h-screen text-[30px] text-red-500 font-bold">
        <h1>Error:{error.message}</h1>
      </div>
    );
  //search functionality
  const searchData = pokeymon.filter((curpokemon) =>
    curpokemon.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading)
    return (
      <div>
        <h1>Loading....</h1>
      </div>
    );

  return (
    <div className="bg-gradient-to-t from-yellow-400 to-indigo-100 min-h-screen w-screen">
      <h1 className="p-2 md:text-5xl text-3xl font-bold text-blue-500 flex justify-center items-center">
        Lets Catch pokeymon
      </h1>
      <div className="flex justify-center items-center mt-2">
        <input
          type="search"
          placeholder="Type name.."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-white p-2 rounded-xl md:w-[390px] outline-blue-300"
        />
      </div>
      <div className="ml-5">



        {search.trim() !== "" &&
          searchData.length === 0 &&
        (
            <div className="flex justify-center items-center mt-6 text-xl text-red-500 font-semibold">
              No such data found for {search}
            </div>
          )}

        <ul className="flex flex-wrap ml-10">
          {searchData.map((curPokemon) => {
            return <PokemonCard key={curPokemon.id} pokemonData={curPokemon} />;
          })}
        </ul>
    
      </div>
    </div>
  );
}

export default Pokey;
