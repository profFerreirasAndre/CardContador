import { Button, StyleSheet, Text, View } from 'react-native';
import CardDeInteracao from './scr/components/CardDeInteracao';
import React, { useState } from 'react';

export default function App() {
  const[contador, setContador] = useState(0);
   let subtitulo = "Você interagiu " + contador + " vezes";
  return (
    <View style={styles.container}>
      <CardDeInteracao 
          bordaView={'#1E90FF'}
          titulo={"Contador de Interações"} corTitulo={'white'}
          subtitulo={subtitulo} bordaSub={'#1E90FF'}/>

          <View style = {styles.ViewButton}>
            <Button onPress={()=>setContador(contador+1)} title='incrementar'></Button>
          </View>
          
          <view style = {styles.ViewButton}>
          <Button title='zerar' onPress={()=>setContador(0)}></Button>
          </view >
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent:  'center',
    alignItems: 'center'
 
  },

  ViewButton:{
    marginTop: 10
  }
});
