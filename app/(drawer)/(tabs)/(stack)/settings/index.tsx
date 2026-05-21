import { useState } from "react";
import { ScrollView, Switch, Text, TouchableOpacity, View } from "react-native";

const SettingsScreen = () => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <ScrollView className="flex-1 bg-purple-900">
      <View className="bg-gray-500 rounded-b-[40px] px-6 py-14">
        <Text className="text-white text-4xl font-work-black">Ajustes</Text>

        <Text className="text-pink-100 mt-2 text-base">
          Personaliza tu aplicación
        </Text>
      </View>

      <View className="px-6 mt-8 gap-5">
        <View className="bg-purple-800 p-5 rounded-3xl flex-row items-center justify-between">
          <View>
            <Text className="text-white text-lg font-bold">Notificaciones</Text>

            <Text className="text-purple-200 text-sm mt-1">
              Recibir alertas y mensajes
            </Text>
          </View>

          <Switch
            value={notifications}
            onValueChange={setNotifications}
            thumbColor="#fff"
            trackColor={{ true: "#ec4899", false: "#9ca3af" }}
          />
        </View>

        <View className="bg-purple-800 p-5 rounded-3xl flex-row items-center justify-between">
          <View>
            <Text className="text-white text-lg font-bold">Modo Oscuro</Text>

            <Text className="text-purple-200 text-sm mt-1">
              Cambiar apariencia
            </Text>
          </View>

          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            thumbColor="#fff"
            trackColor={{ true: "#ec4899", false: "#9ca3af" }}
          />
        </View>

        <TouchableOpacity className="bg-purple-800 p-5 rounded-3xl">
          <Text className="text-white text-lg font-bold">Cuenta</Text>

          <Text className="text-purple-200 text-sm mt-1">
            Gestionar información personal
          </Text>
        </TouchableOpacity>

        <TouchableOpacity className="bg-purple-800 p-5 rounded-3xl">
          <Text className="text-white text-lg font-bold">Privacidad</Text>

          <Text className="text-purple-200 text-sm mt-1">
            Configuración de seguridad
          </Text>
        </TouchableOpacity>

        {/* Boton d adorno*/}
        <TouchableOpacity className="bg-gray-500 py-4 rounded-2xl items-center mt-6 mb-10">
          <Text className="text-white text-lg font-bold">Guardar Cambios</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default SettingsScreen;
