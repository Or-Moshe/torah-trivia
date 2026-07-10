import AnswerOption from "@/app/components/trivia/AnswerOption";
import React, { useCallback, useState } from "react";
import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import QuestionTimer from "../components/trivia/QuestionTimer";

const question = {
  title: "Which book comes first in the Torah?",
  answers: [
    "Shemot",
    "Bereshit",
    "Vayikra",
    "Bamidbar",
  ],
  correctAnswer: "Bereshit",
};

const QUESTION_TIME = 15;


export default function TriviaQuestionScreen() {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isTimeOver, setIsTimeOver] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);

  const isAnswered = selectedAnswer !== null;
  const isLocked = isAnswered || isTimeOver;
  const isCorrect = selectedAnswer === question.correctAnswer;

  const handleTimeOver = useCallback(() => {
    setIsTimeOver(true);
  }, []);

  const handleAnswerPress = (answer: string) => {
    if (isLocked) {
      return;
    }

    setSelectedAnswer(answer);
  };

  const handleNextQuestion = () => {
    setSelectedAnswer(null);
    setIsTimeOver(false);
    setQuestionIndex((prev) => prev + 1);

    console.log("Go to next question");
  };


  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View>
          <Text style={styles.category}>Torah Trivia</Text>

            <QuestionTimer
              duration={QUESTION_TIME}
              isRunning={!isLocked}
              onTimeOver={handleTimeOver}
              resetKey={questionIndex}
            />

          <Text style={styles.question}>{question.title}</Text>

          <View style={styles.answersContainer}>
            {question.answers.map((answer) => (
              <AnswerOption
                key={answer}
                text={answer}
                selected={selectedAnswer === answer}
                disabled={isLocked}
                onPress={() => handleAnswerPress(answer)}
              />
            ))}
          </View>

          {isAnswered && (
            <View
              style={[
                styles.resultBox,
                isCorrect ? styles.correctBox : styles.wrongBox,
              ]}
            >
              <Text style={styles.resultText}>
                {isCorrect ? "Correct!" : "Not correct"}
              </Text>

              {!isCorrect && (
                <Text style={styles.correctAnswerText}>
                  Correct answer: {question.correctAnswer}
                </Text>
              )}
            </View>
          )}

          {isTimeOver && !isAnswered && (
            <View style={[styles.resultBox, styles.wrongBox]}>
              <Text style={styles.resultText}>Time is over!</Text>
              <Text style={styles.correctAnswerText}>
                Correct answer: {question.correctAnswer}
              </Text>
            </View>
          )}
        </View>
        

        <Pressable
          style={[styles.nextButton, !isLocked && styles.nextButtonDisabled]}
          disabled={!isAnswered}
          onPress={handleNextQuestion}
        >
          <Text style={styles.nextButtonText}>Next Question</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "space-between",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  category: {
    fontSize: 14,
    fontWeight: "700",
    color: "#2563EB",
    textTransform: "uppercase",
  },
  question: {
    fontSize: 26,
    fontWeight: "800",
    color: "#111827",
    lineHeight: 34,
    marginBottom: 24,
  },
  answersContainer: {
    marginTop: 8,
  },
  resultBox: {
    marginTop: 16,
    borderRadius: 14,
    padding: 16,
  },
  correctBox: {
    backgroundColor: "#DCFCE7",
  },
  wrongBox: {
    backgroundColor: "#FEE2E2",
  },
  resultText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },
  correctAnswerText: {
    marginTop: 6,
    fontSize: 14,
    color: "#374151",
  },
  nextButton: {
    backgroundColor: "#111827",
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: "center",
  },
  nextButtonDisabled: {
    backgroundColor: "#9CA3AF",
  },
  nextButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});
