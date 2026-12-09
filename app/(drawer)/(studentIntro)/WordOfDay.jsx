import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  ActivityIndicator,
  Alert,
  ScrollView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Animatable from "react-native-animatable";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Feather } from "@expo/vector-icons";
import * as Speech from "expo-speech";

// APIs
import {
  fetchSentenceOfTheDay,
  postWordReaction,
  postWordComment,
  fetchWordComments,
} from "../../../constants/api/apiHome";

const { width, height } = Dimensions.get("window");

const STATIC_WORDS = [
  {
    word: "Wisdom",
    partOfSpeech: "noun",
    meaning: "The quality of having experience, knowledge, and good judgment.",
    sentence:
      "Wisdom is not a product of schooling but of the lifelong attempt to acquire it.",
  },
  // ... (baaki static words)
];

export default function WordOfDay() {
  const [sentenceData, setSentenceData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Reactions states
  const [reaction, setReaction] = useState(null);
  const [likeCount, setLikeCount] = useState(0);
  const [dislikeCount, setDislikeCount] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Comment states
  const [comment, setComment] = useState("");
  const [isPostingComment, setIsPostingComment] = useState(false);
  const [commentsList, setCommentsList] = useState([]);
  const [isLoadingComments, setIsLoadingComments] = useState(false);

  const getStaticWordForToday = () => {
    const today = new Date();
    const dayOfYear = Math.floor(
      (today - new Date(today.getFullYear(), 0, 0)) / 86400000,
    );
    return STATIC_WORDS[dayOfYear % STATIC_WORDS.length];
  };

  const loadSlokaData = async () => {
    try {
      setLoading(true);
      // 👇 API call bina kisi date ke karenge, toh ye default aaj ki date lega
      const data = await fetchSentenceOfTheDay();

      // 👇 API response check (title hona chahiye)
      if (data && data.title) {
        setSentenceData({
          id: data.id,
          word: data.title,
          partOfSpeech: data.part_of_speech,
          meaning: data.description,
          sentence: data.sentence || "",
          image: data.image,
        });
        setLikeCount(data.like_count || 0);
        setDislikeCount(data.dislike_count || 0);
        setReaction(data.user_reaction || null);
      } else {
        setSentenceData(getStaticWordForToday());
      }
    } catch (error) {
      console.error("❌ Error fetching sentence:", error);
      setSentenceData(getStaticWordForToday());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSlokaData();
  }, []);

  const handlePronunciation = async () => {
    if (!sentenceData?.word) return;
    await Speech.stop();
    Speech.speak(sentenceData.word, {
      language: "en-GB",
      pitch: 1.0,
      rate: 0.85,
      volume: 1.0,
    });
  };

  const handleContinue = async () => {
    const today = new Date().toDateString();
    await AsyncStorage.setItem("lastWordOfDayVisit", today);
    router.push("/(drawer)/(studentIntro)/SpecialDay");
  };

  const loadComments = async () => {
    if (!sentenceData?.id) return;
    setIsLoadingComments(true);
    try {
      const res = await fetchWordComments(sentenceData.id);
      const list = res?.data ?? [];
      setCommentsList(list);
    } catch (error) {
      console.error("Failed to load comments", error);
    } finally {
      setIsLoadingComments(false);
    }
  };

  const handleReaction = async (type) => {
    if (type === "comment") {
      const isOpening = reaction !== "comment";
      setReaction(isOpening ? "comment" : null);
      if (isOpening) {
        loadComments();
      }
      return;
    }

    if (!sentenceData?.id || isSubmitting) return;

    const prevReaction = reaction;
    setReaction(type === prevReaction ? null : type);
    setIsSubmitting(true);

    try {
      const res = await postWordReaction(sentenceData.id, type);
      if (res?.data) {
        setLikeCount(res.data.like_count || 0);
        setDislikeCount(res.data.dislike_count || 0);
        setReaction(res.data.user_reaction);
      }
    } catch (error) {
      setReaction(prevReaction);
      Alert.alert(
        "Error",
        error.response?.data?.detail || error.message || "Reaction failed.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSendComment = async () => {
    const trimmed = comment.trim();
    if (!trimmed || !sentenceData?.id) return;

    setIsPostingComment(true);
    try {
      await postWordComment(sentenceData.id, trimmed);
      setComment("");
      Alert.alert("Success", "Your comment has been added!");
      loadComments();
    } catch (error) {
      Alert.alert(
        "Error",
        error.response?.data?.detail || error.message || "Comment failed.",
      );
    } finally {
      setIsPostingComment(false);
    }
  };

  const renderContent = () => {
    if (!sentenceData) {
      return (
        <View style={styles.centerBox}>
          <Text style={styles.errorText}>No data available</Text>
          <TouchableOpacity style={styles.retryButton} onPress={loadSlokaData}>
            <Text style={styles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return (
      <>
        <Animatable.View
          animation="bounceIn"
          delay={300}
          style={styles.imageContainer}
        >
          <Image
            source={
              sentenceData.image
                ? { uri: sentenceData.image }
                : require("../../../assets/images/Isolation_Mode.png")
            }
            style={styles.image}
            resizeMode="contain"
          />
        </Animatable.View>

        <Animatable.View
          animation="fadeInUp"
          delay={500}
          style={styles.glassCard}
        >
          <View style={styles.wordRow}>
            <Text style={styles.wordText}>{sentenceData.word}</Text>
            {sentenceData.partOfSpeech ? (
              <Text style={styles.posText}>({sentenceData.partOfSpeech})</Text>
            ) : null}

            {/* 👇 Naya Sound Button */}
            <TouchableOpacity
              style={styles.voiceButton}
              onPress={handlePronunciation}
            >
              <Feather name="volume-2" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          <View style={styles.divider} />

          {/* MEANING with Quotes & Same Style */}
          {sentenceData.meaning ? (
            <View style={styles.section}>
              <Text style={styles.sectionLabel}>MEANING :</Text>
              <Text style={styles.meaningText}>"{sentenceData.meaning}"</Text>
            </View>
          ) : null}

          {/* SENTENCE with Quotes & Same Style */}
          {sentenceData.sentence ? (
            <View style={styles.section}>
              <Text style={styles.sectionLabel}>SENTENCE :</Text>
              <Text style={styles.meaningText}>"{sentenceData.sentence}"</Text>
            </View>
          ) : null}
        </Animatable.View>
      </>
    );
  };

  return (
    <LinearGradient colors={["#89f7fe", "#66a6ff"]} style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* HEADING */}
          <Animatable.View
            animation="fadeInDown"
            delay={200}
            style={styles.headingContainer}
          >
            <Text style={styles.headingText}>Word of the Day</Text>
          </Animatable.View>

          {loading ? (
            <View style={styles.centerBox}>
              <ActivityIndicator size="large" color="#003096" />
              <Text style={styles.loadingText}>Loading today's wisdom...</Text>
            </View>
          ) : (
            renderContent()
          )}

          {/* COMMENT SECTION */}
          {!loading && sentenceData && reaction === "comment" ? (
            <Animatable.View
              animation="fadeInUp"
              duration={300}
              style={styles.commentSection}
            >
              <View style={styles.commentsContainer}>
                {isLoadingComments ? (
                  <ActivityIndicator size="small" color="#003096" />
                ) : commentsList.length > 0 ? (
                  commentsList.map((c, index) => (
                    <View key={c.id || index} style={styles.commentBubble}>
                      <Text style={styles.commentUser}>
                        {c.user_name || "Student"}
                      </Text>
                      <Text style={styles.commentBody}>{c.comment}</Text>
                    </View>
                  ))
                ) : (
                  <Text style={styles.noCommentsText}>
                    No comments yet. Be the first!
                  </Text>
                )}
              </View>

              <View style={styles.inputRow}>
                <TextInput
                  style={styles.input}
                  placeholder="Write your thoughts..."
                  placeholderTextColor="#64748B"
                  value={comment}
                  onChangeText={setComment}
                  multiline
                  maxLength={500}
                  editable={!isPostingComment}
                />
                <TouchableOpacity
                  style={[
                    styles.sendBtn,
                    (!comment.trim() || isPostingComment) &&
                      styles.sendBtnDisabled,
                  ]}
                  onPress={handleSendComment}
                  disabled={!comment.trim() || isPostingComment}
                >
                  {isPostingComment ? (
                    <ActivityIndicator size="small" color="#FFF" />
                  ) : (
                    <Feather name="send" size={17} color="#FFFFFF" />
                  )}
                </TouchableOpacity>
              </View>
            </Animatable.View>
          ) : null}

          {/* LIKE, DISLIKE & COMMENT BUTTONS */}
          {!loading && sentenceData ? (
            <Animatable.View
              animation="fadeInUp"
              delay={700}
              style={styles.reactionContainer}
            >
              <TouchableOpacity
                style={[
                  styles.reactionButton,
                  reaction === "like" && styles.selectedReaction,
                ]}
                onPress={() => handleReaction("like")}
                disabled={isSubmitting}
              >
                <Text style={styles.reactionText}>
                  👍 Like {likeCount > 0 ? `(${likeCount})` : ""}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.reactionButton,
                  reaction === "dislike" && styles.selectedReaction,
                ]}
                onPress={() => handleReaction("dislike")}
                disabled={isSubmitting}
              >
                <Text style={styles.reactionText}>
                  👎 Dislike {dislikeCount > 0 ? `(${dislikeCount})` : ""}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.reactionButton,
                  reaction === "comment" && styles.selectedReaction,
                ]}
                onPress={() => handleReaction("comment")}
              >
                <Text style={styles.reactionText}>💬 Comment</Text>
              </TouchableOpacity>
            </Animatable.View>
          ) : null}

          {/* CONTINUE BUTTON */}
          <Animatable.View
            animation="fadeInUp"
            delay={800}
            style={styles.buttonContainer}
          >
            <TouchableOpacity
              style={styles.continueButton}
              onPress={handleContinue}
            >
              <Text style={styles.continueText}>CONTINUE</Text>
            </TouchableOpacity>
          </Animatable.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollView: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: width * 0.05,
    paddingTop: Math.max(height * 0.065, 24),
    paddingBottom: 20,
  },
  headingContainer: { alignItems: "center", marginBottom: height * 0.005 },
  headingText: {
    fontSize: Math.min(width * 0.085, 36),
    fontWeight: "900",
    color: "#003096",
    letterSpacing: 0.5,
    textAlign: "center",
    textShadowColor: "rgba(0, 48, 150, 0.15)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  imageContainer: { marginTop: height * 0.015, alignItems: "center" },
  image: {
    width: Math.min(width * 0.6, 250),
    height: Math.min(height * 0.18, 155),
    borderRadius: 10,
  },
  glassCard: {
    marginTop: height * 0.025,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    borderRadius: 20,
    paddingHorizontal: width * 0.06,
    paddingVertical: Math.min(height * 0.025, 20),
    borderWidth: 1.5,
    borderColor: "rgba(255, 255, 255, 0.65)",
    shadowColor: "#003096",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 4,
  },
  wordRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  wordText: {
    fontSize: Math.min(width * 0.085, 34),
    fontWeight: "900",
    color: "#003096",
    marginRight: 8,
    textAlign: "center",
  },
  posText: {
    fontSize: Math.min(width * 0.04, 17),
    color: "#1E3A8A",
    fontStyle: "italic",
    fontWeight: "700",
    marginBottom: 5,
  },

  // 👇 NAYA SOUND BUTTON STYLE (Blue Background, bada size)
  voiceButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#003096",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginLeft: 10,
    borderWidth: 1.5,
    borderColor: "rgba(255, 255, 255, 0.5)",
    shadowColor: "#003096",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 4,
  },

  divider: {
    height: 1.2,
    backgroundColor: "rgba(0, 48, 150, 0.25)",
    marginVertical: height * 0.015,
    borderRadius: 2,
  },
  section: { marginTop: height * 0.01 },

  sectionLabel: {
    fontSize: Math.min(width * 0.045, 22),
    fontWeight: "900",
    color: "#003096",
    marginBottom: height * 0.008,
    letterSpacing: 1.5,
  },
  meaningText: {
    fontSize: Math.min(width * 0.048, 22),
    color: "#1E3A8A",
    fontStyle: "italic",
    fontWeight: "600",
    lineHeight: Math.max(height * 0.032, 26),
  },
  commentSection: { width: "100%", marginTop: height * 0.02 },
  inputRow: { flexDirection: "row", alignItems: "center", gap: 9 },
  input: {
    flex: 1,
    minHeight: 44,
    maxHeight: 100,
    backgroundColor: "rgba(255,255,255,0.7)",
    borderRadius: 13,
    paddingHorizontal: 13,
    paddingVertical: 10,
    fontSize: Math.min(width * 0.034, 14),
    color: "#003096",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.95)",
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#003096",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#003096",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 3,
  },
  sendBtnDisabled: { opacity: 0.5 },
  reactionContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    marginTop: height * 0.08,
    marginBottom: 4,
    gap: 8,
  },
  reactionButton: {
    backgroundColor: "rgba(255, 255, 255, 0.55)",
    paddingVertical: 10,
    paddingHorizontal: Math.min(width * 0.035, 14),
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "rgba(0, 48, 150, 0.18)",
  },
  selectedReaction: {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    borderColor: "#003096",
    borderWidth: 1.5,
  },
  reactionText: {
    fontSize: Math.min(width * 0.033, 14),
    color: "#003096",
    fontWeight: "700",
  },
  buttonContainer: {
    marginTop: 8,
    paddingTop: 0,
    paddingBottom: 8,
    alignItems: "center",
  },
  continueButton: {
    width: Math.min(width * 0.72, 300),
    backgroundColor: "#003096",
    paddingVertical: 13,
    paddingHorizontal: 24,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.65)",
    shadowColor: "#003096",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 7,
    elevation: 4,
  },
  continueText: {
    color: "#fff",
    fontSize: Math.min(width * 0.045, 18),
    fontWeight: "bold",
    textAlign: "center",
    letterSpacing: 1,
  },
  centerBox: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    minHeight: height * 0.25,
  },
  loadingText: {
    marginTop: height * 0.02,
    fontSize: Math.min(width * 0.04, 17),
    color: "#003096",
  },
  errorText: {
    fontSize: Math.min(width * 0.04, 17),
    color: "#ff0000",
    textAlign: "center",
    marginBottom: height * 0.02,
  },
  retryButton: {
    backgroundColor: "#003096",
    paddingVertical: height * 0.015,
    paddingHorizontal: width * 0.1,
    borderRadius: 8,
  },
  retryText: {
    color: "#fff",
    fontSize: Math.min(width * 0.04, 17),
    fontWeight: "bold",
  },
  commentsContainer: {
    marginBottom: 15,
    backgroundColor: "rgba(255, 255, 255, 0.4)",
    borderRadius: 12,
    padding: 10,
    maxHeight: 200,
  },
  commentBubble: {
    backgroundColor: "#ffffff",
    padding: 10,
    borderRadius: 10,
    marginBottom: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  commentUser: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#003096",
    marginBottom: 4,
  },
  commentBody: {
    fontSize: 14,
    color: "#333",
  },
  noCommentsText: {
    textAlign: "center",
    color: "#64748B",
    fontStyle: "italic",
    paddingVertical: 10,
  },
});
