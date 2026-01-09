// by Kritsana Phromlao (15/12/68)-(27/12/68)
import { useEffect, useState } from "react";
import { Image, ScrollView, Text, View, StyleSheet, TouchableOpacity } from "react-native"; // Fixed import statement
import { Link } from "expo-router";
import { GestureHandlerRootView } from 'react-native-gesture-handler';
// กำหนด Interface สำหรับข้อมูลโปเกมอน
interface Pokemon {
  name: string;
  imageFront: string;
  imageBack: string;
  imageFrontShiny: string;
  imageBackShiny: string;
  types: PokemonType[];
  sprites: {
    front_default: string;
    back_default: string;
    front_shiny: string;
    back_shiny: string;
  };
  weight: number;
  height: number;
  abilities: Array<{
    ability: {
      name: string;
      url: string;
    };
    is_hidden: boolean;
    slot: number;
  }>;
}
// กำหนด Interface สำหรับประเภทของโปเกมอน
interface PokemonType { // Fixed interface declaration
  type: {
    name: string;
    url: string;
  }
}
// กำหนดสีพื้นหลังตามประเภทของโปเกมอน
const colorsByType: Record<string, string> = { // Fixed variable name
  grass: "#7AC74C",
  fire: "#EE8130",
  water: "#6390F0",
  bug: "#A6B91A",
  normal: "#A8A77A",
  electric: "#F7D02C",
  ice: "#96D9D6",
  fighting: "#C22E28",
  poison: "#A33EA1",
  ground: "#E2BF65",
  flying: "#A98FF3",
  psychic: "#F95587",
  rock: "#B6A136",
  ghost: "#735797",
  dragon: "#6F35FC",
  steel: "#B7B7CE",
  dark: "#705746",
  fairy: "#D685AD",
}
// คอมโพเนนต์หลักของหน้า Index
export default function Index() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]); // Fixed state initialization

  console.log(JSON.stringify(pokemons[0], null, 2)); // Fixed method name
  // คือ useEffect เพื่อดึงข้อมูลโปเกมอนเมื่อคอมโพเนนต์ถูกเรนเดอร์ครั้งแรก
  useEffect(() => {
    // fetch pokemons
    fetchPokemons(); // Fixed function call

  }, [])
// ฟังก์ชันดึงข้อมูลโปเกมอนจาก API
async function fetchPokemons() {
  try {
    const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
    const data = await response.json();

    // Fetch detailed info for each Pokemon in parallel
    const detailedPokemons = await Promise.all(
      data.results.map(async (pokemon: any) => {
        const res = await fetch(pokemon.url);
        const details = await res.json();
        return {
          name: pokemon.name,
          sprites: details.sprites,
          imageFront: details.sprites.front_default,
          imageBack: details.sprites.back_default,
          imageFrontShiny: details.sprites.front_shiny,
          imageBackShiny: details.sprites.back_shiny,
          types: details.types,
          weight: details.weight,
          height: details.height,
          abilities: details.abilities,
        };
      })
    );
    // อัปเดตสถานะด้วยข้อมูลโปเกมอนที่ดึงมาได้
    setPokemons(detailedPokemons);
  } catch (e) {
    console.log(e);
  }
}
return (
  <GestureHandlerRootView style={{ flex: 1 }}>
    <ScrollView // Fixed component name
      contentContainerStyle={{
        gap: 16,
        padding: 16,
      }}
    >
      {pokemons.map((pokemon) => (
        <Link key={pokemon.name}
          href={{ pathname: "/details", params: { name: pokemon.name } }}
          asChild
          style={{
            backgroundColor: colorsByType[pokemon.types[0].type.name] + "50", // Fixed color calculation
            padding: 20,
            borderRadius: 20,
            marginBottom: 16,
          }}
        >
          <TouchableOpacity>
            <View>
              <Text style={style.name}>{pokemon.name}</Text>
              <Text style={style.type}>{pokemon.types[0].type.name}</Text>
              <View style={style.imageGrid}>
                <Image source={{ uri: pokemon.sprites?.front_default }} style={style.pokemonImage} />
                <Image source={{ uri: pokemon.sprites?.back_default }} style={style.pokemonImage} />
              </View>
            </View>
          </TouchableOpacity>
        </Link>
      ))}
     </ScrollView>  {/* Fixed component name */}
  </GestureHandlerRootView>
  );
}
// สไตล์สำหรับคอมโพเนนต์
const style = StyleSheet.create({
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    textTransform: 'capitalize',
  },
  type: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'gray',
    textAlign: 'center',
  },
  pokemonImage: {
    width: 150,
    height: 150,
  },
  imageGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 16,
  },
});