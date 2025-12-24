import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { MoviesScreen } from "../../screens/movies/MoviesScreen";
import { MovieDetailScreen } from "../../screens/movies/MovieDetailScreen";

export type MoviesStackParamList = {
  MoviesHome: undefined;
  MovieDetail: { movieId: string };
};

const Stack = createNativeStackNavigator<MoviesStackParamList>();

export function MoviesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="MoviesHome" component={MoviesScreen} options={{ headerShown: false }} />
      <Stack.Screen
        name="MovieDetail"
        component={MovieDetailScreen}
        options={{ title: "Movie", headerTransparent: true, headerTintColor: "#F5F3EF" }}
      />
    </Stack.Navigator>
  );
}
