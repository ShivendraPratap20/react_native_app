import { Text, View, Image, StyleSheet, FlatList } from 'react-native';

const Header = () => {
    return (
        <View style={styles.header}>
            <Image
                source={require("../assets/wallpaper.png")}
                style={{
                    width: 41,
                    height: 41
                }}
            />
            <Text>My Wallpaper</Text>
        </View>
    )
};
const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    padding:10,
    rowGap:10
  }
})

export default Header;