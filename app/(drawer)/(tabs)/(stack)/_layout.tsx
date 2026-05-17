import { router, Stack, useNavigation } from "expo-router";
import { DrawerActions } from "@react-navigation/native";
import { canGoBack } from "expo-router/build/global-state/routing";
import { Ionicons } from "@expo/vector-icons";

const StackLayout = () => {


  const navigation = useNavigation();
  
  const onHederLeftClick = (canGoBack: boolean) => {
    if (canGoBack) {
      router.back();
      return;
    }
    //sino
    navigation.dispatch(DrawerActions.toggleDrawer);
  }

  return (
    <Stack
      screenOptions={{
        //headerShown: false,
        headerShadowVisible: false,
        contentStyle: { backgroundColor: "white" },
        headerLeft: ({ tintColor, canGoBack }) => (
          <Ionicons 
          name={canGoBack ? "arrow-back": "grid-outline" }
          className="mr-5"
          size={20}
          onPress={() => onHederLeftClick(canGoBack ?? false)}
          />
        )
      }}
    >
      <Stack.Screen name="home/index" options={{ title: "Inicio" }} />
      <Stack.Screen name="products/index" options={{ title: "Productos" }} />
      <Stack.Screen name="profile/index" options={{ title: "Perfil" }} />
      <Stack.Screen name="settings/index" options={{ title: "Ajustes" }} />
      <Stack.Screen name="products/[id]" options={{ title: "Detalle" }} />
    </Stack>
  );
};

export default StackLayout;
