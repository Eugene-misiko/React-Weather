import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Characters() {
    const [characters, setCharacters] = useState([])
    const [loading, setLoading] = useState(true);
    const url = 'https://rickandmortyapi.com/api/character'
    useEffect(()=> {
        const fetchCharacters = async () => {
                try {
                    const response = await axios.get(url)
                    setCharacters(response.data.results);
                }catch (error){
                    console.error('Fetchng failed',error)
                }finally{
                    setLoading(false)
                }
        }
        fetchCharacters();
    }, []);
    if (loading) {
        return (
            <>
            <Navbar />
            <div className="flex items-center justify">
                <p className="text-lg text-gray-400 animate-pulse">Loading...</p>
            </div>
            <div className="min-h-screen bg-gray-100 py-10 px-4">
      <h2 className="text-3xl font-bold text-center text-green-700 mb-10">
        Rick and Morty Characters
      </h2>
      <ul className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {characters.map((character) => (
          <li
            key={character.id}
            className="bg-white shadow-md rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-300 transform hover:-translate-y-1"
          >
            <img
              src={character.image}
              alt={character.name}
              className="w-full h-56 object-cover"
            />
            <div className="p-4 text-center">
              <p className="text-lg font-semibold text-gray-800">{character.name}</p>
              <p className="text-sm text-gray-500 italic">{character.species}</p>
              <p
                className={`mt-1 inline-block px-2 py-1 rounded-full text-xs font-medium ${
                  character.status === "Alive"
                    ? "bg-green-100 text-green-700"
                    : character.status === "Dead"
                    ? "bg-red-100 text-red-700"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                {character.status}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
    <Footer />
    </>
        )
    }
    
    
}

export default Characters
