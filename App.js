import React from 'react';
import { View, Text, Image } from 'react-native';

export default function App() {
  return (
    <View style={{ flex: 1, backgroundColor: '#f2f2f2' }}>

      {/* Header */}
      <View style={{
        backgroundColor: '#4b3ca7',
        padding: 15,
        alignItems: 'center'
      }}>
        <Text style={{
          color: 'white',
          fontSize: 20,
          fontWeight: 'bold'
        }}>
          FutScore Resultados Imediato
        </Text>
      </View>

      {/* Conteúdo */}
      <View style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
      }}>

        <Image
          source={require('./img/bola.jpg')}
          style={{
            width: 150,
            height: 150,
            borderRadius: 75,
            marginBottom: 30
          }}
        />

        <Text style={{
          fontSize: 18,
          textAlign: 'center',
          width: '70%'
        }}>
          Acompanhe resultados ao vivo, notícias do seu time
          e estatísticas dos campeonatos.
        </Text>

      </View>

      {/* Footer */}
      <View style={{
        backgroundColor: '#4b3ca7',
        height: 40
      }} />

    </View>
  );
}