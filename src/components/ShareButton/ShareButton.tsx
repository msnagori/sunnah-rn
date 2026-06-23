import { IcnShare } from '@/assets/icons'
import { normalize } from '@/utils'
import React from 'react'
import { StyleSheet } from 'react-native'
import { View } from '../View/View'

const ShareButton = ({ color }: { color: string }) => {
  return (
    <View style={styles.container}>
      <View style={[styles.subContainer, { backgroundColor: color }]}>
        <IcnShare width={normalize(16)} height={normalize(16)} />
      </View>
    </View>
  )
}

export default ShareButton

const styles = StyleSheet.create({
  container: {
    height: normalize(32),
    width: normalize(32),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: normalize(16),
    overflow: 'hidden'
  },
  subContainer: {
    height: normalize(30.5),
    width: normalize(30.5),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: normalize(15.25),
    overflow: 'hidden'
  }
})