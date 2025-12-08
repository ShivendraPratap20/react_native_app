import { View, Image, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { Feather } from '@react-native-vector-icons/feather';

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
        <Text style={styles.title}>{wallpaper.tags.split(",")[0]}</Text>
        <Text style={styles.detail}><Feather name='heart' size={20} color={'rgb(25, 72, 95)'} /> Likes {wallpaper.likes.toLocaleString()}</Text>
        <Text style={styles.detail}><Feather name='eye' size={20} color={'rgb(25, 72, 95)'} /> Views {wallpaper.views.toLocaleString()}</Text>
        <Text style={styles.detail}><Feather name='download' size={20} color={'rgb(25, 72, 95)'} /> Downloads {wallpaper.downloads.toLocaleString()}</Text>
        <Text style={styles.author}><Feather name='user' size={20} color={'rgb(25, 72, 95)'} /> by {wallpaper.user}</Text>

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