import Header from "@/components/Header";
import { COLOR } from "@/constants/color";
import { Ionicons } from "@expo/vector-icons";
import axios from "axios";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

const DetailRecipe = () => {
  const { id } = useLocalSearchParams();
  const [recipe, setRecipe] = useState<Record<string, any>>();
  const getRecipe = async () => {
    const { data } = await axios.get(`https://dummyjson.com/recipe/${id}`);
    setRecipe(data);
  };

  useEffect(() => {
    getRecipe();
  }, []);
  return (
    <LinearGradient
      colors={[COLOR.background, COLOR.backgroundLight]}
      style={{ flex: 1 }}
    >
      <Header btnBack={true} />
      <ScrollView>
        {/* Image */}
        <View style={styles.container}>
          <View style={styles.card}>
            <Image source={{ uri: recipe?.image }} style={styles.imagesFull} />
            <View style={styles.overlay}>
              <Text style={styles.Title}>{recipe?.name}</Text>
            </View>
          </View>
        </View>
        {/* Content */}
        <View style={styles.containerContent}>
          {/* Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <Ionicons name="time" size={20} color={COLOR.Active} />
              <Text style={styles.statValue}>{recipe?.cookTimeMinutes}</Text>
              <Text style={styles.statLabel}> Cook time (Minutes)</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="time" size={20} color={COLOR.Active} />
              <Text style={styles.statValue}>{recipe?.prepTimeMinutes}</Text>
              <Text style={styles.statLabel}> prep time (Minutes)</Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="people" size={20} color={COLOR.Active} />
              <Text style={styles.statValue}>{recipe?.servings}</Text>
              <Text style={styles.statLabel}> servings (Minutes)</Text>
            </View>
          </View>
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <Ionicons name="bar-chart" size={20} color={COLOR.Active} />
              <Text style={styles.statValue}>{recipe?.difficulty}</Text>
              <Text style={styles.statLabel}> Difficulty </Text>
            </View>
            <View style={styles.statCard}>
              <Ionicons name="earth" size={20} color={COLOR.Active} />
              <Text style={styles.statValue}>{recipe?.cuisine}</Text>
              <Text style={styles.statLabel}> Cuisity </Text>
            </View>
          </View>
          {/* Ingredients */}
          <View style={styles.sectionContainer}>
            <View style={styles.sectionTitleRow}>
              <Ionicons name="list" color={COLOR.Active} size={16} />
              <Text style={styles.titleSection}>Ingredients</Text>
            </View>
            <View style={styles.ingredientsGrid}>
              {recipe?.ingredients &&
                recipe.ingredients.map((ingredient: any, index: number) => (
                  <View key={index} style={styles.ingredientsCard}>
                    <View style={styles.ingredientsNumber}>
                      <Text style={styles.ingredientsText}>{index + 1}</Text>
                    </View>
                    <Text style={styles.ingredientsText}>{ingredient}</Text>
                  </View>
                ))}
            </View>
          </View>
          {/* Instruction */}
          <View style={styles.sectionContainer}>
            <View style={styles.sectionTitleRow}>
              <Ionicons name="list" color={COLOR.Active} size={16} />
              <Text style={styles.titleSection}>Intructions</Text>
            </View>
            <View style={styles.ingredientsGrid}>
              {recipe?.instructions &&
                recipe.instructions.map((item: any, index: number) => (
                  <View key={index} style={styles.ingredientsCard}>
                    <View style={styles.ingredientsNumber}>
                      <Text style={styles.ingredientsText}>{index + 1}</Text>
                    </View>
                    <Text style={styles.ingredientsText}>{item}</Text>
                  </View>
                ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

export default DetailRecipe;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  ingredientsCard: {
    flexDirection: "row",
    backgroundColor: COLOR.backgroundLight,
    borderRadius: 20,
    padding: 20,
    gap: 16,
  },
  ingredientsText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 22,
  },
  ingredientsNumber: {
    width: 28,
    height: 28,
    borderRadius: 30,
    backgroundColor: COLOR.primary,
    justifyContent: "center",
    alignItems: "center",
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
  containerContent: {
    backgroundColor: COLOR.background,
    borderRadius: 30,
    marginTop: -30,
    paddingTop: 30,
    paddingHorizontal: 16,
    paddingBottom: 40,
  },
  statsContainer: {
    flexDirection: "row",
    marginBottom: 5,
  },
  statCard: {
    flex: 1,
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
  },
  statValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLOR.Active,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 10,
    color: COLOR.primary,
    textAlign: "center",
    fontWeight: "400",
  },
  sectionContainer: {
    marginBottom: 32,
  },
  sectionTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
    marginBottom: 16,
  },
  titleSection: {
    fontSize: 22,
    fontWeight: "600",
    flex: 1,
  },
  ingredientsGrid: {
    gap: 12,
  },
});
