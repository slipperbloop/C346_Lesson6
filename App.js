import React, { useState } from "react";
import {StyleSheet, Text, View, Image, Button, Alert, ScrollView,} from "react-native";
import { Picker } from "@react-native-picker/picker";

function Question({ imageSource, options, selectedValue, onChange }) {
    return (
        <View style={styles.card}>
            <Image source={imageSource} style={styles.image} resizeMode="cover" />
            <Text style={styles.questionText}>Which Pokémon is this?</Text>

            <View style={styles.pickerWrapper}>
                <Picker
                    selectedValue={selectedValue}
                    onValueChange={onChange}
                    style={styles.picker}
                >
                    <Picker.Item label="Select a Pokémon..." value="" />
                    {options.map((opt) => (
                        <Picker.Item key={opt} label={opt} value={opt} />
                    ))}
                </Picker>
            </View>
        </View>
    );
}

export default function App() {
    const [answer1, setAnswer1] = useState("");
    const [answer2, setAnswer2] = useState("");
    const [answer3, setAnswer3] = useState("");

    const correctAnswers = {
        q1: "Pikachu",
        q2: "Charizard",
        q3: "Squirtle",
    };

    const handleSubmit = () => {
        let score = 0;
        if (answer1 === correctAnswers.q1) score++;
        if (answer2 === correctAnswers.q2) score++;
        if (answer3 === correctAnswers.q3) score++;

        let message = `You have ${score} correct answer(s).`;

        // Enhancement: different messages based on score
        if (score === 0) {
            message = "0/3… You can do better next time, Trainer!";
        } else if (score === 1) {
            message = "1/3. Not bad, keep training!";
        } else if (score === 2) {
            message = "2/3. Nice! You’re almost a Pokémon Pro!";
        } else if (score === 3) {
            message = "3/3! Well done, you’re a Pokémon Master!";
        }

        Alert.alert("Quiz Result", message);
    };

    return (
        <View style={styles.container}>
            {/* App title bar */}
            <View style={styles.header}>
                <Text style={styles.headerIcon}>⚡</Text>
                <Text style={styles.headerTitle}>Pokémon Quiz</Text>
                <Text style={styles.headerIcon}>⚡</Text>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Question
                    imageSource={require("./assets/pikachu.png")}
                    options={["Pikachu", "Eevee", "Bulbasaur"]}
                    selectedValue={answer1}
                    onChange={setAnswer1}
                />

                <Question
                    imageSource={require("./assets/charizard.png")}
                    options={["Charizard", "Charmander", "Squirtle"]}
                    selectedValue={answer2}
                    onChange={setAnswer2}
                />

                <Question
                    imageSource={require("./assets/squirtle.png")}
                    options={["Squirtle", "Totodile", "Piplup"]}
                    selectedValue={answer3}
                    onChange={setAnswer3}
                />
            </ScrollView>

            {/* Submit button at bottom */}
            <View style={styles.buttonContainer}>
                <Button title="SUBMIT ANSWERS" onPress={handleSubmit} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#ffe6f2",
    },
    header: {
        paddingTop: 40,
        paddingBottom: 10,
        paddingHorizontal: 16,
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#ff66b2",
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 5,
    },
    headerIcon: {
        fontSize: 24,
        marginRight: 8,
        color: "white",
    },
    headerTitle: {
        fontSize: 20,
        color: "white",
        fontWeight: "bold",
    },
    scrollContent: {
        padding: 10,
        paddingBottom: 80,
    },
    card: {
        backgroundColor: "#fff",
        marginBottom: 12,
        borderRadius: 10,
        overflow: "hidden",
        borderColor: "#ffb3d9",
        borderWidth: 2,
        shadowColor: "#ff80c1",
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 3,
    },
    image: {
        width: "100%",
        height: 350,
        borderBottomColor: "#ffd6eb",
    },
    questionText: {
        paddingHorizontal: 10,
        paddingTop: 8,
        fontSize: 16,
        fontWeight: "500",
        color: "#cc0066",
    },
    pickerWrapper: {
        borderTopWidth: 1,
        borderTopColor: "#ffe6f7",
        marginTop: 8,
    },
    picker: {
        width: "100%",
    },
    buttonContainer: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        padding: 8,
        backgroundColor: "pink",
    },
});
