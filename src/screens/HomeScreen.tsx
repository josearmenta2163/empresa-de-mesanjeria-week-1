import React from 'react';

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';

import { Item } from '../types';
import { ItemCard } from '../components/ItemCard';
import { MOCK_ITEMS } from '../data/mockData';

export function HomeScreen(): React.JSX.Element {

  const DOMAIN_TITLE = 'FastCourier';
  const DOMAIN_SUBTITLE = 'Courier & Delivery Services';

  function handleItemPress(item: Item): void {

    Alert.alert(
      'Package Selected',
      `You selected ${item.name}`
    );

    console.log('Item seleccionado:', item.name);
  }

  return (

    <SafeAreaView style={styles.safeArea}>

      <StatusBar
        barStyle="light-content"
        backgroundColor="#0d1117"
      />

      <View style={styles.header}>

        <Text style={styles.headerTitle}>
          {DOMAIN_TITLE}
        </Text>

        <Text style={styles.headerSubtitle}>
          {DOMAIN_SUBTITLE}
        </Text>

      </View>

      <ScrollView
        style={styles.listContainer}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >

        {MOCK_ITEMS.map((item) => (

          <ItemCard
            key={item.id}
            item={item}
            onPress={handleItemPress}
          />

        ))}

      </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: '#0d1117',
  },

  header: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#30363d',
  },

  headerTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#ffffff',
  },

  headerSubtitle: {
    fontSize: 15,
    color: '#8b949e',
    marginTop: 6,
  },

  listContainer: {
    flex: 1,
  },

  listContent: {
    padding: 16,
  },

});