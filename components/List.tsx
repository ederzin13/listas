import { View, Text, StyleSheet, FlatList, SectionList } from "react-native";
import React from "react";
import { MOTORCYCLES } from "../mocks/motorcycles";

type Motorcycle = {
  id: string;
  brand: string;
  model: string;
  year: number;
  category: string;
};

type CategorySection = {
  title: string;
  data: Motorcycle[];
};

// let data = MOTORCYCLES;

function groupByCategory(motorcycles: Motorcycle[]): CategorySection[] {
  //acc = acumulador --> começa como um array vazio
  //motorcycle = cada item do array / moto atual

  const grouped = motorcycles.reduce<CategorySection[]>((acc, motorcycle) => {
    const category = motorcycle.category;

    const section = acc.find((item) => item.title === category);

    if (section) {
      section.data.push(motorcycle);
    } else {
      acc.push({
        title: category,
        data: [motorcycle],
      });
    }

    return acc;
  }, []);

  return grouped;
}

export default function List() {
  const sections = groupByCategory(MOTORCYCLES);

  return (
    // <FlatList
    //   data={data}
    //   initialNumToRender={10}
    //   maxToRenderPerBatch={10}
    //   windowSize={10}
    //   renderItem={({ item }) => (
    //     <View style={style.container}>
    //       <Text style={style.brand}>{item.brand}</Text>
    //       <Text>{item.category}</Text>
    //       <Text>{item.model}</Text>
    //       <Text>{item.year}</Text>
    //     </View>
    //   )}
    // />

    <SectionList
      sections={sections}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={style.container}>
          <Text style={style.brand}>{item.brand}</Text>
          <Text>{item.category}</Text>
          <Text>{item.model}</Text>
          <Text>{item.year}</Text>
        </View>
      )}
      stickySectionHeadersEnabled={true}
      renderSectionHeader={({ section: { title } }) => (
        <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 10 }}>
          {title}
        </Text>
      )}
    />
  );
}

const style = StyleSheet.create({
  container: {
    height: "auto",
    width: 300,
    backgroundColor: "#f0f0f0",
    marginBottom: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 20,
  },

  brand: {
    fontSize: 18,
    fontWeight: "bold",
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    marginBottom: 10,
  },
});
