import { View, Image, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRoute } from '@react-navigation/native';

const WalDetails = () => {
  const route = useRoute();
  const { wallpaper } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: wallpaper.largeImageURL || wallpaper.webformatURL }}
        style={styles.fullImage}
        resizeMode="contain"
      />

      <View style={styles.infoCard}>
        <Text style={styles.title}>{wallpaper.tags}</Text>
        <Text style={styles.detail}>Likes {wallpaper.likes.toLocaleString()}</Text>
        <Text style={styles.detail}>Views {wallpaper.views.toLocaleString()}</Text>
        <Text style={styles.detail}>Downloads {wallpaper.downloads.toLocaleString()}</Text>
        <Text style={styles.author}>by {wallpaper.user}</Text>

        <TouchableOpacity style={styles.downloadBtn}>
          <Text style={styles.downloadText}>Download</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  fullImage: { width: '100%', height: 500 },
  infoCard: {
    backgroundColor: '#fff',
    margin: 16,
    borderRadius: 16,
    padding: 20,
    elevation: 5,
  },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  detail: { fontSize: 16, color: '#444', marginVertical: 4 },
  author: { fontSize: 15, color: '#666', marginTop: 10 },
  downloadBtn: {
    backgroundColor: '#1976d2',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  downloadText: { color: '#fff', fontSize: 18, fontWeight: '600' },
});

export default WalDetails;