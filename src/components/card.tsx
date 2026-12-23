import { Image, StyleSheet, Text, View } from 'react-native'
type CardProps = {
    id: number,
    name: string,
    image: string,
    price: number
}

export default function Card({ id, name, image }: CardProps) {
    return (
        <View style={cardStyle.box}>
            <Image source={{ uri: image }} style={cardStyle.image} />
            <Text>{name}</Text>
        </View>
    )
}

const cardStyle = StyleSheet.create({
    box: {
        backgroundColor: "lightblue",
        gap: 10,
        margin: 10,
        borderRadius: 16,
        padding: 10
    },
    image: {
        width: 100,
        height: 100,
        borderRadius: 12,
        backgroundColor: "#444444"
    },
    name: {
        flex: 1,
        fontSize: 18,
        fontWeight: "bold",
        color: "ffffff"
    },
    priceBox: {
        backgroundColor: "#e0e0e0",
        borderRadius: 12,
        paddingVertical: 6,
        paddingHorizontal: 10
    },
    price: {
        color: "#111111",
        fontWeight: "bold"
    }

})