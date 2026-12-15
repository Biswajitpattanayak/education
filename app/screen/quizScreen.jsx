import { useNavigation, useRoute } from '@react-navigation/native';
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
  useWindowDimensions,
} from 'react-native';

import { AnimatedCircularProgress } from 'react-native-circular-progress';
import { fetchQuiz } from '../../constants/api/apiHome';

import {
  submitQuizWithAuth,
  getLastQuizAttempt,
} from '../../constants/api/apiScore';

import { COLOR } from '../../constants/Colors';
import AsyncStorage from '@react-native-async-storage/async-storage';

const QuizScreen = () => {
  const navigation = useNavigation();
  const router = useRoute();
  const { id } = router.params || {};

  const { width, fontScale } = useWindowDimensions();

  const isSmallScreen = width < 360;
  const compactLayout = isSmallScreen || fontScale > 1.3;

  const MAX_FONT_SCALE = 1.3;

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [questions, setQuestions] = useState([]);
  const [allQuestions, setAllQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timer, setTimer] = useState(30);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [locked, setLocked] = useState(false);
  const [lockInfo, setLockInfo] = useState(null);
  const [noQuestions, setNoQuestions] = useState(false);

  // ✅ Chapter name state
  const [chapterName, setChapterName] = useState('');

  const batchSize = 20;
  const [batchNumber, setBatchNumber] = useState(1);
  const [totalBatches, setTotalBatches] = useState(0);

  useEffect(() => {
    if (id) {
      checkLockAndStart();
    }
  }, [id]);

  const checkLockAndStart = async () => {
    try {
      setLoading(true);

      const lockData = await AsyncStorage.getItem(`quiz_lock_${id}`);

      if (lockData) {
        const parsed = JSON.parse(lockData);
        const unblockTime = new Date(parsed.unblockAt);
        const now = new Date();

        if (now < unblockTime) {
          setLocked(true);

          setLockInfo({
            title: '⏳ Quiz Locked',
            message: parsed.message || 'Please wait for cooldown period',
            subjectName: '',
            score: 0,
            totalMarks: 20,
            attemptNo: 3,
            unblockAt: parsed.unblockAt,
          });

          setLoading(false);
          return;
        } else {
          await AsyncStorage.removeItem(`quiz_lock_${id}`);
        }
      }

      const attemptResponse = await getLastQuizAttempt();
      const last = attemptResponse.data?.data;

      console.log('🔍 LAST QUIZ ATTEMPT:', last);

      if (last && Number(last.subject_id) === Number(id)) {

        const createdAt = new Date(last.created_at.replace(' ', 'T'));

        console.log('📅 Created At:', createdAt);
        console.log('📅 Now:', new Date());

        if (last.passed === true) {
          const unblockAt = new Date(
            createdAt.getTime() + 24 * 60 * 60 * 1000
          );

          const now = new Date();

          console.log('📅 Unblock At:', unblockAt);

          if (now < unblockAt) {
            setLocked(true);

            setLockInfo({
              title: '🎉 Quiz Completed',
              message:
                'You already passed this quiz today. Next round will unlock tomorrow.',
              subjectName: last.subject_name,
              score: last.score,
              totalMarks: last.total_marks,
              attemptNo: last.attempt_no,
              unblockAt: unblockAt.toISOString(),
            });

            await AsyncStorage.setItem(
              `quiz_lock_${id}`,
              JSON.stringify({
                unblockAt: unblockAt.toISOString(),
                message:
                  'You already passed this quiz today. Next round will unlock tomorrow.',
              })
            );

            setLoading(false);
            return;
          }
        }

        if (
          last.passed === false &&
          Number(last.attempt_no) >= 3
        ) {
          const unblockAt = new Date(
            createdAt.getTime() + 24 * 60 * 60 * 1000
          );

          const now = new Date();

          if (now < unblockAt) {
            setLocked(true);

            setLockInfo({
              title: '⏳ Attempts Finished',
              message:
                'You have failed 3 attempts. Please try again after 24 hours.',
              subjectName: last.subject_name,
              score: last.score,
              totalMarks: last.total_marks,
              attemptNo: last.attempt_no,
              unblockAt: unblockAt.toISOString(),
            });

            await AsyncStorage.setItem(
              `quiz_lock_${id}`,
              JSON.stringify({
                unblockAt: unblockAt.toISOString(),
                message:
                  'You have failed 3 attempts. Please try again after 24 hours.',
              })
            );

            setLoading(false);
            return;
          }
        }
      }

      await fetchQuestions();
    } catch (error) {
      console.log('Check lock error:', error);
      await fetchQuestions();
    }
  };

  const checkAttemptAndStart = async () => {
    try {
      setLoading(true);
      setLocked(false);
      setLockInfo(null);
      setNoQuestions(false);

      const response = await fetchQuiz(id);

      let data = [];

      if (Array.isArray(response.data)) {
        data = response.data;
      } else if (Array.isArray(response.data?.data)) {
        data = response.data.data;
      }

      if (!data || data.length === 0) {
        setNoQuestions(true);
        setLoading(false);
        return;
      }

      // ✅ Extract chapter name
      if (data[0]?.chapter_name) {
        setChapterName(data[0].chapter_name);
      }

      setAllQuestions(data);
      setTotalBatches(Math.ceil(data.length / batchSize));

      if (data.length > 0) {
        loadBatch(1, data);
      } else {
        setNoQuestions(true);
        setLoading(false);
      }
    } catch (error) {
      console.log(
        'Attempt check error:',
        error.response?.data || error.message
      );

      setNoQuestions(true);
      setLoading(false);
    }
  };

  const fetchQuestions = async () => {
    try {
      const response = await fetchQuiz(id);

      let data = [];

      if (Array.isArray(response.data)) {
        data = response.data;
      } else if (Array.isArray(response.data?.data)) {
        data = response.data.data;
      }

      if (!data || data.length === 0) {
        setNoQuestions(true);
        setLoading(false);
        return;
      }

      // ✅ Extract chapter name from first question
      console.log('🔍 FIRST QUESTION CHAPTER:', data[0]?.chapter_name);
      if (data[0]?.chapter_name) {
        setChapterName(data[0].chapter_name);
      }

      setAllQuestions(data);
      setTotalBatches(Math.ceil(data.length / batchSize));

      if (data.length > 0) {
        loadBatch(1, data);
      } else {
        setNoQuestions(true);
        setLoading(false);
      }
    } catch (error) {
      console.log(
        'QUIZ ERROR:',
        error.response?.data || error.message
      );

      setNoQuestions(true);
      setLoading(false);

      Alert.alert('Error', 'Failed to load questions');
    }
  };

  const loadBatch = (batchNum, questionsData = allQuestions) => {
    const start = (batchNum - 1) * batchSize;

    const end = Math.min(
      start + batchSize,
      questionsData.length
    );

    const batch = questionsData.slice(start, end);

    setQuestions(batch);
    setBatchNumber(batchNum);
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setTimer(30);
    setNoQuestions(false);
    setLoading(false);
  };

  useEffect(() => {
    if (
      loading ||
      locked ||
      questions.length === 0 ||
      isSubmitting ||
      noQuestions
    ) {
      return;
    }

    if (timer > 0) {
      const intervalId = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);

      return () => clearInterval(intervalId);
    }

    setSelectedAnswer((prev) => prev ?? '');

    setTimeout(() => {
      handleAnswer();
    }, 100);

  }, [timer, loading, locked, questions, isSubmitting, noQuestions]);

  const handleAnswer = async () => {
    if (
      isSubmitting ||
      locked ||
      questions.length === 0
    ) {
      return;
    }

    const currentQuestion = questions[currentQuestionIndex];

    const isCorrect =
      selectedAnswer !== null &&
      selectedAnswer === currentQuestion.correct_answer;

    const newScore = isCorrect ? score + 1 : score;

    setScore(newScore);
    setTimer(30);
    setSelectedAnswer(null);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      await handleQuizComplete(newScore);
    }
  };

  const handleQuizComplete = async (finalScore) => {
    try {
      setIsSubmitting(true);

      const response = await submitQuizWithAuth({
        subjectId: id,
        score: finalScore,
      });

      const data = response.data || {};

      if (data.passed === true && data.passed_at) {
        const passedAt = new Date(data.passed_at);

        const unblockAt = new Date(
          passedAt.getTime() + 24 * 60 * 60 * 1000
        );

        await AsyncStorage.setItem(
          `quiz_lock_${id}`,
          JSON.stringify({
            unblockAt: unblockAt.toISOString(),
            message:
              'You already passed this quiz today. Next round will unlock tomorrow.',
          })
        );
      }

      navigation.replace('screen/resultScreen', {
        subject: id,
        score: data.score ?? finalScore,
        totalMarks: data.total_marks ?? 20,
        passed: data.passed ?? false,
        message: data.message ?? '',
        remainingAttempts: data.remaining_attempts ?? 0,
        attemptNo: data.attempt_no ?? 1,
      });

    } catch (error) {
      const errorData = error.response?.data || {};

      console.log('Quiz submit error:', errorData);

      if (
        errorData.status === false &&
        errorData.unblock_at
      ) {
        setLocked(true);

        setLockInfo({
          title: '⏳ Quiz Locked',
          message:
            errorData.message || 'Try again after cooldown period',
          subjectName: '',
          score: finalScore,
          totalMarks: 20,
          attemptNo: 3,
          unblockAt: errorData.unblock_at,
        });

        await AsyncStorage.setItem(
          `quiz_lock_${id}`,
          JSON.stringify({
            unblockAt: errorData.unblock_at,
            message:
              errorData.message || 'Try again after cooldown period',
          })
        );

      } else {
        setLocked(true);

        setLockInfo({
          title: 'Quiz Locked 🔒',
          message:
            errorData.message ||
            errorData.detail ||
            'You cannot start this quiz now. Please try again later.',
          subjectName: '',
          score: finalScore,
          totalMarks: 20,
          attemptNo: 3,
        });
      }

      setLoading(false);

    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFinishBatch = () => {
    if (selectedAnswer !== null) {
      handleAnswer();
    } else {
      Alert.alert(
        '⚠️ No Answer Selected',
        'You have not selected an answer.',
        [
          {
            text: 'Select Answer',
          },
          {
            text: 'Finish Anyway',
            onPress: () => {
              setSelectedAnswer('');

              setTimeout(() => handleAnswer(), 100);
            },
          },
        ]
      );
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>

        <ActivityIndicator
          size="large"
          color={COLOR.background}
        />

        <Text
          style={styles.loadingText}
          maxFontSizeMultiplier={MAX_FONT_SCALE}
        >
          Checking quiz status...
        </Text>

      </View>
    );
  }

  if (noQuestions) {
    return (
      <ScrollView
        style={styles.screen}
        contentContainerStyle={[
          styles.lockContainer,
          {
            paddingHorizontal: compactLayout ? 12 : 20,
          },
        ]}
      >
        <View style={styles.lockCard}>

          <Text
            style={styles.lockIcon}
            maxFontSizeMultiplier={MAX_FONT_SCALE}
          >
            📝
          </Text>

          <Text
            style={styles.lockTitle}
            maxFontSizeMultiplier={MAX_FONT_SCALE}
          >
            No Questions Available
          </Text>

          <Text
            style={styles.lockMessage}
            maxFontSizeMultiplier={MAX_FONT_SCALE}
          >
            There are currently no questions available for this
            subject. Please check back later or contact your
            instructor.
          </Text>

          <TouchableOpacity
            style={styles.homeButton}
            onPress={() => navigation.navigate('(drawer)')}
          >
            <Text
              style={styles.homeButtonText}
              maxFontSizeMultiplier={MAX_FONT_SCALE}
            >
              Go To Home
            </Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    );
  }

  if (locked || !allQuestions.length) {
    let remainingTime = '';
    let progressPercent = 0;
    let isCooldown = false;

    if (lockInfo?.unblockAt) {
      const unblockTime = new Date(lockInfo.unblockAt);
      const now = new Date();

      const diffMs = unblockTime - now;

      if (diffMs > 0) {
        isCooldown = true;

        const diffHrs = Math.floor(
          diffMs / (1000 * 60 * 60)
        );

        const diffMins = Math.floor(
          (diffMs % (1000 * 60 * 60)) / (1000 * 60)
        );

        const diffSecs = Math.floor(
          (diffMs % (1000 * 60)) / 1000
        );

        remainingTime = `${diffHrs}h ${diffMins}m ${diffSecs}s`;

        const totalLockTime = 24 * 60 * 60 * 1000;
        const elapsed = totalLockTime - diffMs;

        progressPercent = Math.min(
          (elapsed / totalLockTime) * 100,
          100
        );
      }
    }

    return (
      <ScrollView
        style={styles.screen}
        contentContainerStyle={[
          styles.lockContainer,
          {
            paddingHorizontal: compactLayout ? 12 : 20,
          },
        ]}
      >
        <View style={styles.lockCard}>

          <Text
            style={styles.lockIcon}
            maxFontSizeMultiplier={MAX_FONT_SCALE}
          >
            🔒
          </Text>

          <Text
            style={styles.lockTitle}
            maxFontSizeMultiplier={MAX_FONT_SCALE}
          >
            {lockInfo?.title || 'Attempts Finished 😔'}
          </Text>

          <Text
            style={styles.lockMessage}
            maxFontSizeMultiplier={MAX_FONT_SCALE}
          >
            {lockInfo?.message ||
              'You have failed 3 attempts today. Please attempt again next day.'}
          </Text>

          {isCooldown && (
            <View style={styles.cooldownContainer}>

              <Text
                style={styles.cooldownLabel}
                maxFontSizeMultiplier={MAX_FONT_SCALE}
              >
                ⏳ Time Remaining
              </Text>

              <Text
                style={styles.cooldownTime}
                maxFontSizeMultiplier={MAX_FONT_SCALE}
              >
                {remainingTime}
              </Text>

              <View style={styles.cooldownProgressBar}>
                <View
                  style={[
                    styles.cooldownProgressFill,
                    {
                      width: `${Math.min(progressPercent, 100)}%`,
                    },
                  ]}
                />
              </View>

            </View>
          )}

          <View style={styles.lockInfoBox}>

            <Text
              style={styles.lockInfoText}
              maxFontSizeMultiplier={MAX_FONT_SCALE}
            >
              Subject: {lockInfo?.subjectName || '-'}
            </Text>

            <Text
              style={styles.lockInfoText}
              maxFontSizeMultiplier={MAX_FONT_SCALE}
            >
              Last Score: {lockInfo?.score || 0}/
              {lockInfo?.totalMarks || 20}
            </Text>

            <Text
              style={styles.lockInfoText}
              maxFontSizeMultiplier={MAX_FONT_SCALE}
            >
              Attempt: {lockInfo?.attemptNo || 3}/3
            </Text>

            <Text
              style={styles.lockInfoText}
              maxFontSizeMultiplier={MAX_FONT_SCALE}
            >
              Pass Mark: 18/20
            </Text>

          </View>

          <TouchableOpacity
            style={styles.homeButton}
            onPress={() => navigation.navigate('(drawer)')}
          >
            <Text
              style={styles.homeButtonText}
              maxFontSizeMultiplier={MAX_FONT_SCALE}
            >
              Go To Home
            </Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  const isLastQuestion =
    currentQuestionIndex === questions.length - 1;

  const progress =
    ((currentQuestionIndex + 1) / questions.length) * 100;

  // ✅ Chapter name display (Direct from current question or state)
  const displayChapter = currentQuestion?.chapter_name || chapterName;

  return (

    <ScrollView
      style={styles.screen}
      contentContainerStyle={[
        styles.container,
        {
          paddingHorizontal: compactLayout ? 12 : 20,
          paddingBottom: 30,
        },
      ]}
      showsVerticalScrollIndicator={true}
    >

      <View style={styles.headerContainer}>

        <Text
          style={styles.batchText}
          maxFontSizeMultiplier={MAX_FONT_SCALE}
        >
          Test {batchNumber} of {totalBatches}
        </Text>

        <Text
          style={styles.scoreText}
          maxFontSizeMultiplier={MAX_FONT_SCALE}
        >
          Score: {score}/20
        </Text>

      </View>

      {/* ✅ CHAPTER NAME: Pass Mark box ke andar */}
      <View style={styles.nextDayBox}>

        <Text
          style={styles.nextDayTitle}
          maxFontSizeMultiplier={MAX_FONT_SCALE}
        >
          🎯 Pass Mark: 18/20
        </Text>

        {/* ✅ Chapter name yahan add kiya */}
        {/* {displayChapter ? (
          <View style={styles.chapterInBox}>
            <Text
              style={styles.chapterInBoxText}
              maxFontSizeMultiplier={MAX_FONT_SCALE}
            >
              📖 Chapter: {displayChapter}
            </Text>
          </View>
        ) : null} */}

        <Text
          style={styles.nextDayText}
          maxFontSizeMultiplier={MAX_FONT_SCALE}
        >
          If you pass, next round will unlock tomorrow.
          If you fail, you can try 3 times in a day.
        </Text>

      </View>

      <View style={styles.progressContainer}>

        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${progress}%`,
              },
            ]}
          />
        </View>

        <Text
          style={styles.progressText}
          maxFontSizeMultiplier={MAX_FONT_SCALE}
        >
          {currentQuestionIndex + 1}/{questions.length}
        </Text>

      </View>

      <Text
        style={styles.questionText}
        maxFontSizeMultiplier={MAX_FONT_SCALE}
      >
        Question {currentQuestionIndex + 1} / {questions.length}
      </Text>

      {/* ✅ CHAPTER BADGE: Question ke neeche */}
      {displayChapter ? (
        <View style={styles.chapterPill}>
          <Text
            style={styles.chapterPillText}
            maxFontSizeMultiplier={MAX_FONT_SCALE}
          >
            Chapter : {displayChapter}
          </Text>
        </View>
      ) : null}

      <View
        style={[
          styles.timerContainer,
          {
            padding: compactLayout ? 14 : 20,
            minHeight: compactLayout ? 170 : 200,
          },
        ]}
      >

        <AnimatedCircularProgress
          size={65}
          width={5}
          fill={(timer / 30) * 100}
          tintColor={
            timer < 10 ? '#ff6b6b' : COLOR.background
          }
          backgroundColor="#d9f7f4"
          style={styles.timer}
        >
          {() => (
            <Text
              allowFontScaling={false}
              style={[
                styles.timerText,
                timer < 10 && styles.timerWarning,
              ]}
            >
              {timer}
            </Text>
          )}
        </AnimatedCircularProgress>

        <View style={styles.questionWrapper}>
          <ScrollView
            style={[
              styles.questionScroll,
              { maxHeight: compactLayout ? 150 : 180 },
            ]}
            contentContainerStyle={styles.questionScrollContent}
            nestedScrollEnabled
            showsVerticalScrollIndicator
          >
            <Text
              style={styles.question}
              allowFontScaling={true}
              maxFontSizeMultiplier={MAX_FONT_SCALE}
            >
              Q.{currentQuestion.question}
            </Text>
          </ScrollView>
        </View>

      </View>

      <View style={styles.optionsContainer}>
        {[
          currentQuestion.option1,
          currentQuestion.option2,
          currentQuestion.option3,
          currentQuestion.option4,
        ].map(
          (option, index) =>
            option && (
              <TouchableOpacity
                key={index}
                style={[
                  styles.option,
                  {
                    padding: compactLayout ? 12 : 15,
                  },
                  selectedAnswer === option && {
                    backgroundColor: COLOR.background,
                  },
                ]}
                onPress={() => setSelectedAnswer(option)}
                disabled={isSubmitting}
                accessibilityRole="radio"
                accessibilityState={{
                  checked: selectedAnswer === option,
                  disabled: isSubmitting,
                }}
              >

                <Text
                  allowFontScaling={true}
                  maxFontSizeMultiplier={MAX_FONT_SCALE}
                  style={[
                    styles.optionText,
                    selectedAnswer === option && {
                      color: COLOR.white,
                    },
                  ]}
                >
                  {index + 1}. {option}
                </Text>

              </TouchableOpacity>
            )
        )}
      </View>

      <TouchableOpacity
        style={[
          styles.submitButton,
          (!selectedAnswer || isSubmitting) &&
            styles.disabledButton,
        ]}
        onPress={handleFinishBatch}
        disabled={!selectedAnswer || isSubmitting}
      >

        <Text
          style={styles.submitButtonText}
          maxFontSizeMultiplier={MAX_FONT_SCALE}
        >
          {isSubmitting
            ? 'Submitting...'
            : isLastQuestion
              ? 'FINISH TEST'
              : 'ANSWER'}
        </Text>

      </TouchableOpacity>

      <View style={styles.passInfo}>

        <Text
          style={styles.passText}
          maxFontSizeMultiplier={MAX_FONT_SCALE}
        >
          ✅ Need 18/20 to PASS
        </Text>

        <Text
          style={styles.passText}
          maxFontSizeMultiplier={MAX_FONT_SCALE}
        >
          📊 Score: {score}/20
        </Text>

      </View>

    </ScrollView>
  );
};

const styles = StyleSheet.create({

  screen: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },

  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },

  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    flexWrap: 'wrap',
    gap: 8,
  },

  batchText: {
    fontSize: 16,
    fontFamily: 'roboto-bold',
    color: COLOR.background,
    flexShrink: 1,
  },

  scoreText: {
    fontSize: 16,
    fontFamily: 'roboto-bold',
    color: COLOR.background,
    flexShrink: 1,
  },

  nextDayBox: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
  },

  nextDayTitle: {
    fontSize: 15,
    fontFamily: 'roboto-bold',
    color: COLOR.background,
    marginBottom: 4,
    flexShrink: 1,
  },

  // ✅ Naya Style: Pass Mark box ke andar Chapter Name
  chapterInBox: {
    backgroundColor: '#EEF2FF',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginVertical: 6,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#C7D2FE',
  },

  chapterInBoxText: {
    fontSize: 13,
    fontFamily: 'roboto-bold',
    color: '#4F46E5',
  },

  // ✅ Naya Style: Question ke neeche Chapter Pill
  chapterPill: {
    alignSelf: 'center',
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#C7D2FE',
  },

  chapterPillText: {
    fontSize: 14,
    fontFamily: 'roboto-bold',
    color: '#4F46E5',
  },

  nextDayText: {
    fontSize: 13,
    fontFamily: 'roboto',
    color: '#666',
    lineHeight: 18,
    flexShrink: 1,
  },

  progressContainer: {
    marginBottom: 15,
  },

  progressBar: {
    height: 6,
    backgroundColor: '#e0e0e0',
    borderRadius: 3,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    backgroundColor: COLOR.background,
    borderRadius: 3,
  },

  progressText: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
    textAlign: 'right',
    fontFamily: 'roboto',
  },

  passInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
    paddingHorizontal: 10,
    flexWrap: 'wrap',
    gap: 8,
  },

  passText: {
    fontSize: 14,
    fontFamily: 'roboto',
    color: '#666',
    marginBottom: 5,
    flexShrink: 1,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },

  loadingText: {
    marginTop: 10,
    fontSize: 16,
    fontFamily: 'roboto',
    color: '#666',
    textAlign: 'center',
  },

  lockContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },

  lockCard: {
    width: '100%',
    backgroundColor: COLOR.white,
    borderRadius: 18,
    padding: 24,
    alignItems: 'center',
    elevation: 5,
  },

  lockIcon: {
    fontSize: 50,
    marginBottom: 12,
  },

  lockTitle: {
    fontSize: 24,
    fontFamily: 'roboto-bold',
    color: COLOR.background,
    textAlign: 'center',
    marginBottom: 8,
    width: '100%',
    flexShrink: 1,
  },

  lockMessage: {
    fontSize: 15,
    fontFamily: 'roboto-medium',
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 16,
    width: '100%',
    flexShrink: 1,
  },

  lockInfoBox: {
    width: '100%',
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    gap: 8,
  },

  lockInfoText: {
    fontSize: 15,
    fontFamily: 'roboto-medium',
    color: COLOR.background,
    textAlign: 'center',
    flexShrink: 1,
  },

  homeButton: {
    backgroundColor: COLOR.background,
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
    maxWidth: '100%',
    minHeight: 48,
    justifyContent: 'center',
  },

  homeButtonText: {
    color: COLOR.white,
    fontSize: 16,
    fontFamily: 'roboto-bold',
    textAlign: 'center',
    flexShrink: 1,
  },

  questionText: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 10,
    fontWeight: 'bold',
    fontFamily: 'roboto-bold',
    width: '100%',
    flexShrink: 1,
  },

  timerContainer: {
    width: '100%',
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    marginTop: 20,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    borderRadius: 15,
    minHeight: 200,
    padding: 20,
  },

  timer: {
    marginBottom: 8,
    marginStart: -10,
  },

  timerText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLOR.background,
  },

  timerWarning: {
    color: '#ff6b6b',
  },

  questionWrapper: {
    width: '100%',
    alignSelf: 'stretch',
    flexShrink: 1,
  },

  questionScroll: {
    width: '100%',
    marginTop: 10,
  },

  questionScrollContent: {
    paddingVertical: 4,
    paddingHorizontal: 2,
    flexGrow: 1,
    justifyContent: 'center',
  },

  question: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 10,
    fontFamily: 'roboto-medium',
    width: '100%',
    flexShrink: 1,
  },

  optionsContainer: {
    marginTop: 20,
    width: '100%',
  },

  option: {
    width: '100%',
    minHeight: 48,
    justifyContent: 'center',
    padding: 15,
    marginVertical: 5,
    borderRadius: 10,
    backgroundColor: COLOR.white,
    borderWidth: 1,
    borderColor: '#ddd',
  },

  optionText: {
    fontFamily: 'roboto-medium',
    fontSize: 16,
    width: '100%',
    flexShrink: 1,
  },

  submitButton: {
    backgroundColor: COLOR.background,
    borderRadius: 10,
    padding: 14,
    marginTop: 20,
    width: '100%',
    minHeight: 48,
    justifyContent: 'center',
  },

  disabledButton: {
    opacity: 0.5,
  },

  submitButtonText: {
    color: COLOR.white,
    fontSize: 17,
    textAlign: 'center',
    fontFamily: 'roboto-bold',
    flexShrink: 1,
  },

  cooldownContainer: {
    width: '100%',
    backgroundColor: '#f0f8ff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#d0e8ff',
  },

  cooldownLabel: {
    fontSize: 14,
    fontFamily: 'roboto-medium',
    color: '#666',
    marginBottom: 4,
    textAlign: 'center',
    flexShrink: 1,
  },

  cooldownTime: {
    fontSize: 28,
    fontFamily: 'roboto-bold',
    color: COLOR.background,
    marginBottom: 8,
    textAlign: 'center',
    width: '100%',
    flexShrink: 1,
  },

  cooldownProgressBar: {
    width: '100%',
    height: 6,
    backgroundColor: '#e0e0e0',
    borderRadius: 3,
    overflow: 'hidden',
  },

  cooldownProgressFill: {
    height: '100%',
    backgroundColor: COLOR.background,
    borderRadius: 3,
  },

});

export default QuizScreen;