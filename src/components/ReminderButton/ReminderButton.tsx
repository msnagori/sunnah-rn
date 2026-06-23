import { IcnNotificationBellWhite } from '@/assets/icons';
import { normalize } from '@/utils';
import { Feather } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet } from 'react-native';
import { View } from '../View/View';

const ReminderButton = ({ color, iconType = 'bell' }: { color: string; iconType?: 'bell' | 'edit' }) => {
  return (
    <View style={styles.container}>
      <View style={[styles.subContainer, { backgroundColor: color }]}>
        {iconType === 'edit' ? (
          <Feather name="edit-2" size={normalize(16)} color="#fff" />
        ) : (
          <IcnNotificationBellWhite />
        )}
      </View>
    </View>
  );
};

export default ReminderButton

const styles = StyleSheet.create({
    container:{
        height:normalize(32),
        width:normalize(32),
        alignItems:'center',
        justifyContent:'center',
        borderRadius:normalize(16),
        overflow:'hidden'
    },
    subContainer:{
        height:normalize(30.5),
        width:normalize(30.5),
        alignItems:'center',
        justifyContent:'center',
        borderRadius:normalize(15.25),
        overflow:'hidden'
    }
})