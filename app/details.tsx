// by Kritsana Phromlao (15/12/68)-(27/12/68)
import React, { useCallback, useMemo, useRef, useEffect, useState } from "react";
import { View, Text, StyleSheet, Image, ActivityIndicator } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import BottomSheet, { BottomSheetView, BottomSheetBackdrop } from "@gorhom/bottom-sheet";
import { GestureHandlerRootView } from "react-native-gesture-handler";

// กำหนด Interface สำหรับประเภทของโปเกมอน
interface PokemonType {
  type: { name: string; url: string };
}
// กำหนด Interface สำหรับข้อมูลโปเกมอน
interface Pokemon {
  name: string;
  weight: number;
  height: number;
  sprites: {
    front_default: string;
    back_default: string;
    front_shiny: string;
    back_shiny: string;
  };
  types: PokemonType[];
  abilities: {
    ability: { name: string };
  }[]; // เป็น Array ของความสามารถ
}
// คือ คอมโพเนนต์ Details สำหรับแสดงรายละเอียดโปเกมอน
export default function Details() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);

  // จุดที่ลิ้นชักจะหยุด: 50% (ครึ่งจอ) และ 90% (เกือบเต็มจอ)
  const snapPoints = useMemo(() => ["50%", "90%"], []);
  const bottomSheetRef = useRef<BottomSheet>(null);

  useEffect(() => {
    if (params?.name) fetchPokemonDetails(String(params.name));
  }, [params]);

  async function fetchPokemonDetails(name: string) {
    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
      const data = await res.json();
      setPokemon(data);
    } catch (e) {
      console.log("Error fetching details:", e);
    }
  }

  // ฟังก์ชันสร้างฉากหลัง (Backdrop) ที่ช่วยให้หน้าแรกดูมืดลงเล็กน้อย
  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        opacity={0.5} // ความเข้มของพื้นหลังที่บังหน้าแรก
        onPress={() => router.back()} // กดพื้นที่ว่างเพื่อปิดและกลับไปหน้าแรก
      />
    ),
    []
  );

  return (
    // กำหนดพื้นหลังของ View นอกสุดให้โปร่งใส (transparent) เพื่อให้เห็นหน้า Index
    <GestureHandlerRootView style={styles.root}>
      <BottomSheet
        ref={bottomSheetRef}
        index={0} // เปิดมาที่ 50% ทันที
        snapPoints={snapPoints}
        enablePanDownToClose={true} // ลากลงเพื่อปิดลิ้นชัก
        onClose={() => router.back()} // เมื่อปิดลิ้นชักให้กลับไปหน้าแรก
        backdropComponent={renderBackdrop}
        handleIndicatorStyle={styles.sheetHandle}
        backgroundStyle={styles.sheetBackground}
      >
        <BottomSheetView style={styles.contentContainer}>
          {pokemon ? (
            <View style={styles.pokemonInfo}>
              <Text style={styles.name}>{pokemon.name}</Text>
              {/* ส่วนข้อมูล Weight และ Height */}
                <View style={styles.statsContainer}>
                  <Text>Weight: {pokemon.weight / 10} kg</Text>
                  <Text>Height: {pokemon.height / 10} m</Text>
                </View>
                {/* ส่วนความสามารถ (Abilities) */}
              <Text style={styles.sectionTitle}>Abilities</Text>
              <View style={styles.abilityRow}>
                {pokemon.abilities.map((item, index) => (
                  <View key={index} style={styles.abilityTag}>
                    {/* เติมคำในช่องว่าง: property ไหนใน item ที่เก็บชื่อ ability ไว้? */}
                    <Text style={styles.abilityText}>{item.ability.name}</Text>
                  </View>
                ))}

              </View>
              <View style={styles.typeBadge}>
                <Text style={styles.typeText}>
                  {pokemon.types?.[0]?.type?.name}
                </Text>
              </View>

              <View style={styles.imageGrid}>
                {/* แถวที่ 1: ร่างปกติ */}
                <View style={styles.imageGrid}>
                  <Image source={{ uri: pokemon.sprites?.front_default }} style={styles.pokemonImage} />
                  <Image source={{ uri: pokemon.sprites?.back_default }} style={styles.pokemonImage} />
                </View>
                {/* แถวที่ 2: ร่าง Shiny */}
                <View style={styles.imageGrid}>
                  <Image source={{ uri: pokemon.sprites?.front_shiny }} style={styles.pokemonImage} />
                  <Image source={{ uri: pokemon.sprites?.back_shiny }} style={styles.pokemonImage} />
                </View>
              </View>

              {/* คุณคิวสามารถเพิ่มรายละเอียดเพิ่มเติมตรงนี้ได้ เช่น Stats */}
              <View style={styles.detailsPlaceholder}>
                <Text style={styles.description}>
                  {/* This is a detailed view of {pokemon.name}. You can pull up the sheet to see more information! */}
                </Text>
              </View>
            </View>
          ) : (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#000" />
              <Text style={styles.loadingText}>Loading Pokemon...</Text>
            </View>
          )}
        </BottomSheetView>
      </BottomSheet>
    </GestureHandlerRootView>
  );
}
// สไตล์สำหรับคอมโพเนนต์
const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "transparent", // สำคัญมาก เพื่อให้มองทะลุไปหน้าแรกได้
  },
  contentContainer: {
    padding: 24,
    alignItems: "center",
  },
  sheetBackground: {
    backgroundColor: "#fff",
    borderRadius: 30,
  },
  sheetHandle: {
    backgroundColor: "#E0E0E0",
    width: 50,
  },
  pokemonInfo: {
    width: "100%",
    alignItems: "center",
  },
  name: {
    fontSize: 32,
    fontWeight: "800",
    textTransform: "capitalize",
    color: "#333",
    marginBottom: 8,
  },
  typeBadge: {
    backgroundColor: "#f0f0f0",
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginBottom: 16,
  },
  typeText: {
    fontSize: 16,
    color: "#666",
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  imageGrid: {
    marginVertical: 10,
    alignItems: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginVertical: 20,
    backgroundColor: '#F5F5F5',
    borderRadius: 15,
    padding: 15,
  },
  statBox: {
    alignItems: 'center',
  },
  statLabel: {
    color: '#888',
    fontSize: 14,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 10,
    alignSelf: 'flex-start',
  },
  abilityRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    width: '100%',
  },
  abilityTag: {
    backgroundColor: '#6390F0',
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 20,
  },
  abilityText: {
    color: '#fff',
    textTransform: 'capitalize',
    fontWeight: '600',
  },
  loadingContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  description: {
    fontSize: 16,
    color: "#444",
    textAlign: "center",
    marginTop: 10,
  },
  detailsPlaceholder: {
    width: '100%',
    marginTop: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pokemonImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    margin: 5,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 10,
  },
  abilityContainer: {
    width: '100%',
    marginBottom: 10,
  },
});