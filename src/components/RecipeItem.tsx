import { recipeData } from "@/app/(tabs)";
import { COLOR } from "@/constants/color";
import { useRouter } from "expo-router";
import { FC } from "react";
import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const RecipeItem: FC<recipeData> = ({ id, name, cookTimeMinutes, image }) => {
  const router = useRouter();
  return (
    <TouchableOpacity
      style={style.container}
      onPress={() => router.push(`/recipe/${id}`)}
    >
      <View style={style.imageContainer}>
        <Image source={{ uri: image }} style={style.image} />
      </View>
      <View style={style.content}>
        <Text style={style.name}>{name}</Text>
        <Text style={style.time}>{cookTimeMinutes} Minutes</Text>
      </View>
    </TouchableOpacity>
  );
};

export default RecipeItem;

const { width } = Dimensions.get("window");
const cardWidth = (width - 48) / 2;

const style = StyleSheet.create({
  image: {
    width: "100%",
    height: "100%",
  },
  imageContainer: {
    height: 140,
  },
  container: {
    width: cardWidth,
    backgroundColor: COLOR.Active,
    borderRadius: 16,
    marginBottom: 16,
    elevation: 4,
  },
  content: {
    padding: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
    color: COLOR.white,
    marginBottom: 6,
    lineHeight: 20,
  },
  time: {
    color: COLOR.white,
  },
});
