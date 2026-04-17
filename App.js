import React, { useState } from "react";
import { View, Text, Pressable, ScrollView, StyleSheet } from "react-native";
import { ButtonGroup } from "@rneui/themed";

const QUESTIONS = [
  {
    prompt: "What is 2 + 2?",
    type: "multiple-choice",
    choices: ["3", "4", "5", "6"],
    correct: [1],
  },
  {
    prompt: "Select prime numbers",
    type: "multiple-answer",
    choices: ["2", "4", "3", "9"],
    correct: [0, 2],
  },
  {
    prompt: "The sky is blue.",
    type: "true-false",
    choices: ["False", "True"],
    correct: [1],
  },
  {
    prompt: "Which planet is the Red Planet?",
    type: "multiple-choice",
    choices: ["Earth", "Venus", "Mars", "Jupiter"],
    correct: [2],
  },
];

export default function App() {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState([]);
  const [showSummary, setShowSummary] = useState(false);

  const q = QUESTIONS[index];

  const handleSelect = (i) => {
    if (q.type === "multiple-answer") {
      setSelected((prev) =>
        prev.includes(i)
          ? prev.filter((x) => x !== i)
          : [...prev, i]
      );
    } else {
      setSelected([i]);
    }
  };

  const next = () => {
    const updated = [
      ...answers,
      {
        question: q.prompt,
        selected,
        correct: q.correct,
        choices: q.choices,
      },
    ];

    if (index + 1 < QUESTIONS.length) {
      setIndex(index + 1);
      setAnswers(updated);
      setSelected([]);
    } else {
      setAnswers(updated);
      setShowSummary(true);
    }
  };

  const isCorrectAnswer = (selected, correct) => {
    return (
      JSON.stringify([...selected].sort()) ===
      JSON.stringify([...correct].sort())
    );
  };

  const score = answers.reduce((acc, a) => {
    return acc + (isCorrectAnswer(a.selected, a.correct) ? 1 : 0);
  }, 0);

  if (showSummary) {
    return (
      <ScrollView style={styles.container}>
        <Text style={styles.score}>
          Score: {score} / {QUESTIONS.length}
        </Text>

        {answers.map((a, i) => {
          const correct = a.correct;
          const selectedArr = a.selected;

          const isCorrect = isCorrectAnswer(selectedArr, correct);

          return (
            <View key={i} style={styles.card}>
              <Text style={styles.question}>{a.question}</Text>
              <Text style={styles.result}>
                {isCorrect ? "Correct" : "Incorrect"}
              </Text>

              {a.choices.map((choice, idx) => {
                const wasSelected = selectedArr.includes(idx);
                const isAnswer = correct.includes(idx);

                return (
                  <Text
                    key={idx}
                    style={{
                      color: isAnswer
                        ? "green"
                        : wasSelected
                        ? "red"
                        : "black",
                      textDecorationLine:
                        wasSelected && !isAnswer ? "line-through" : "none",
                      fontWeight: isAnswer ? "bold" : "normal",
                    }}
                  >
                    {choice}
                  </Text>
                );
              })}
            </View>
          );
        })}
      </ScrollView>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.question}>{q.prompt}</Text>

      <ButtonGroup
        testID="choices"
        buttons={q.choices}
        vertical
        selectedIndexes={selected}
        onPress={handleSelect}
      />

      <Pressable
        testID="next-question"
        style={styles.button}
        onPress={next}
        disabled={selected.length === 0}
      >
        <Text style={styles.buttonText}>Next</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  question: {
    fontSize: 18,
    marginBottom: 20,
    fontWeight: "600",
  },
  button: {
    marginTop: 20,
    backgroundColor: "black",
    padding: 12,
    alignItems: "center",
    borderRadius: 8,
  },
  buttonText: {
    color: "white",
  },
  score: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  card: {
    marginBottom: 20,
    padding: 10,
    borderWidth: 1,
    borderRadius: 8,
  },
  result: {
    marginBottom: 8,
    fontWeight: "600",
  },
});