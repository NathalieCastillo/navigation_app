import { View, Text, Image, TouchableOpacity } from 'react-native';

const ProfileScreen = () => {
  return (
    <View className="flex-1 bg-gray-100">
      {/* Header */}
      <View className="bg-blue-500 h-52 rounded-b-[40px] items-center justify-center">
        <Image
          source={{
            uri: 'https://i.pravatar.cc/300',
          }}
          className="w-28 h-28 rounded-full border-4 border-white"
        />

        <Text className="text-white text-2xl font-work-black mt-4">
          Wilmara Castillo
        </Text>

        <Text className="text-blue-100 text-base">
          Desarrolladora & Creativa
        </Text>
      </View>

  
      <View className="px-6 mt-8 gap-4">
        <View className="bg-white p-5 rounded-3xl shadow">
          <Text className="text-gray-400 text-sm">Correo</Text>
          <Text className="text-lg font-semibold text-gray-800">
            wilmara@email.com
          </Text>
        </View>

        <View className="bg-white p-5 rounded-3xl shadow">
          <Text className="text-gray-400 text-sm">Teléfono</Text>
          <Text className="text-lg font-semibold text-gray-800">
            +505 8651 5052
          </Text>
        </View>

        <View className="bg-white p-5 rounded-3xl shadow">
          <Text className="text-gray-400 text-sm">Ubicación</Text>
          <Text className="text-lg font-semibold text-gray-800">
            Managua, Nicaragua
          </Text>
        </View>
      </View>

          {/* Boton de adorno */}
      <View className="px-6 mt-8">
        <TouchableOpacity className="bg-blue-500 py-4 rounded-2xl items-center">
          <Text className="text-white text-lg font-bold">
            Editar Perfil
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};


export default ProfileScreen;
