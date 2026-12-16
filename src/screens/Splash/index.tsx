import React, { useEffect } from 'react'
import { Text, View } from 'react-native'

const Splash = ({navigation}: any) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            navigation.navigate('Parent')
        }, 2000)
        return () => clearTimeout(timer)
    }, [navigation])
  return (
    <View>
      {/* Splash Screen */}
      <Text>Splash Screen</Text>
    </View>
  )
}

export default Splash
