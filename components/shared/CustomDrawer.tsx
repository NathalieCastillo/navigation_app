import { View, Text } from 'react-native'
import React from 'react'
import { DrawerContentComponentProps, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer'



// Escribimos las props que nos envia el router por defecto
const CustomDrawer = (props: DrawerContentComponentProps) => {
  return (
    //envolvemos todo en el scrollview nativo del drawer
    <DrawerContentScrollView {...props} scrollEnabled={false}>
        <View className="flex justify-center items-center mx-3 p-10 mb-10 h-[150] rounded-xl bg-primary">
            <View className="flex justify-center items-center bg-white rounded-full w-24 h-24">
                <Text className="text-primary font-work-black text-3xl">
                    NW
                </Text>
            </View>
        </View>
        {/* Aqui van los items del drawer */}
        <DrawerItemList {...props} />

    </DrawerContentScrollView>
  )
}

export default CustomDrawer