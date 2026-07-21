import Header from "@/components/Header";
import RecipeItem from "@/components/RecipeItem";
import { COLOR } from "@/constants/color";
import axios from "axios";
import { LinearGradient } from "expo-linear-gradient";
import React, { useEffect, useState } from "react";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";

export interface recipeData {
  id: number;
  name: string;
  cookTimeMinutes: number;
  image: string;
}

const HomeScreen = () => {
  // Random 1 - 30
  const random = Math.floor(Math.random() * 30) + 1;

  const [randomRecipe, setRandomRecipe] = useState<recipeData[]>([]);
  const [recipes, setRecipes] = useState<Record<string, any>>([]);
  const getRecipes = async () => {
    const recipe = await axios.get(`https://dummyjson.com/recipes/${random}`);
    setRecipes(recipe.data);
  };

  const getRandomRecipe = async () => {
    const { data } = await axios.get(
      `https://dummyjson.com/recipes?limit=10&skip=${random}&select=id,name,image,cookTimeMinutes`,
    );

    setRandomRecipe(data.recipes);
  };

  useEffect(() => {
    getRecipes();
    getRandomRecipe();
  }, []);
  return (
    <LinearGradient
      colors={[COLOR.background, COLOR.backgroundLight]}
      style={{ flex: 1 }}
      // rrr
    >
      <Header />
      <View style={styles.container}>
        <View style={styles.card}>
          <Image source={{ uri: recipes.image }} style={styles.imagesFull} />
          <View style={styles.overlay}>
            <Text style={styles.Title}>{recipes.name}</Text>
            <Text
              style={{
                color: COLOR.white,
                textShadowColor: COLOR.primary,
                textShadowOffset: { width: 1, height: 1 },

                textShadowRadius: 3,
              }}
            >
              {recipes.cookTimeMinutes} Minutes
            </Text>
          </View>
        </View>
        <Text style={styles.randomText}>Random Recipe</Text>
        <FlatList
          data={randomRecipe}
          renderItem={({ item }) => (
            <RecipeItem
              id={item.id}
              name={item.name}
              cookTimeMinutes={item.cookTimeMinutes}
              image={item.image}
            />
          )}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          contentContainerStyle={{ gap: 8 }}
          style={{ marginTop: 10 }}
        />
      </View>
    </LinearGradient>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imagesFull: {
    width: "100%",
    height: 400,
    borderRadius: 25,
    elevation: 15,
  },
  card: {
    position: "relative",
    marginBottom: 20,
    borderRadius: 12,
  },
  overlay: {
    position: "absolute",
    bottom: 5,
    left: 16,
  },
  Title: {
    fontSize: 23,
    fontWeight: "600",
    color: COLOR.white,
    marginBottom: 8,
    textShadowColor: COLOR.primary,
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  randomText: {
    fontSize: 20,
    color: COLOR.primary,
    paddingHorizontal: 15,
    letterSpacing: 5,
  },
});
