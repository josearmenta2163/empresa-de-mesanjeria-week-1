import React from 'react';

import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';

import { Item } from '../types';

interface ItemCardProps {
  item: Item;
  onPress: (item: Item) => void;
}

export function ItemCard({
  item,
  onPress,
}: ItemCardProps): React.JSX.Element {

  return (
    <Pressable
      style={styles.card}
      onPress={() => onPress(item)}
    >

      <Image
        source={{ uri: item.imageUri }}
        style={styles.cardImage}
        resizeMode="cover"
      />

      <View style={styles.cardBody}>

        <Text style={styles.cardName}>
          {item.name}
        </Text>

        <Text style={styles.cardSubtitle}>
          {item.subtitle}
        </Text>

        <Text style={styles.cardInfo}>
          Driver: {item.driver}
        </Text>

        <Text style={styles.cardInfo}>
          Route: {item.route}
        </Text>

        <Text style={styles.cardStatus}>
          Status: {item.status}
        </Text>

      </View>

    </Pressable>
  );
}

const styles = StyleSheet.create({

  card: {
    backgroundColor: '#161b22',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#30363d',
  },

  cardImage: {
    width: '100%',
    height: 180,
  },

  cardBody: {
    padding: 16,
  },

  cardName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 4,
  },

  cardSubtitle: {
    fontSize: 14,
    color: '#8b949e',
    marginBottom: 10,
  },

  cardInfo: {
    fontSize: 14,
    color: '#c9d1d9',
    marginBottom: 4,
  },

  cardStatus: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: 'bold',
    color: '#58a6ff',
  },

});