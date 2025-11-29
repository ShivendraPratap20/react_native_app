import { useRoute } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { api_call } from '../api';
import {WCard} from './WCardHolder';

const Search = () => {
  const route = useRoute();
  const searchTxt = route.params?.searchTxt || 'wallpaper';

  const [imgData, setImgData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchImages();
  }, [searchTxt]); 

  const fetchImages = async () => {
    try {
      setLoading(true);
      const res = await api_call(`&q=${encodeURIComponent(searchTxt)}&per_page=30`);
      setImgData(res.data.hits || []);
    } catch (error) {
      console.error('Search API error:', error);
      setImgData([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="rgb(25, 72, 95)" />
        <Text style={styles.loadingText}>Searching for "{searchTxt}"...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Results for "{searchTxt}" ({imgData.length})
      </Text>

      {imgData.length === 0 ? (
        <Text style={styles.noResult}>No wallpapers found</Text>
      ) : (
        <FlatList
          data={imgData}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.list}
          columnWrapperStyle={styles.row} 
          renderItem={({ item }) => <WCard item={item} />}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 18,
    color: '#555',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    padding: 16,
    color: '#222',
    backgroundColor: '#fff',
    elevation: 2,
  },
  list: {
    padding: 8,
  },
  row: {
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    marginBottom: 12,
  },
  noResult: {
    textAlign: 'center',
    fontSize: 18,
    color: '#888',
    marginTop: 50,
  },
});

export default Search;