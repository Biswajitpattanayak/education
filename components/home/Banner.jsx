// Banner.jsx
// ✅ Same data, same auto-slide, same float animation
// FIX: getItemLayout + onScrollToIndexFailed added for scrollToIndex

import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Dimensions,
  StyleSheet,
  Animated,
  Easing,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');
const HORIZONTAL_PADDING = 16;
const CARD_WIDTH = width - HORIZONTAL_PADDING * 2;

const banners = [
  { id: '1', title: 'Learn Courses', subtitle: 'Interactive lessons for Classes 6th to 10th', icon: '📚', colors: ['#2563EB', '#4F46E5'] },
  { id: '2', title: 'Questions & Answers', subtitle: 'Practice solved questions chapter-wise', icon: '❓', colors: ['#F59E0B', '#F97316'] },
  { id: '3', title: 'Mock Exams', subtitle: 'Take chapter-wise and full syllabus tests', icon: '📝', colors: ['#10B981', '#0D9488'] },
  { id: '4', title: 'Smart Notes', subtitle: 'Quick revision notes and formulas', icon: '📖', colors: ['#EC4899', '#8B5CF6'] },
  { id: '5', title: 'Track Progress', subtitle: 'Check your scores and performance', icon: '📊', colors: ['#06B6D4', '#2563EB'] },
  { id: '6', title: 'Ask Doubts', subtitle: 'Clear your doubts with expert support', icon: '💬', colors: ['#6366F1', '#8B5CF6'] },
];

export default function HomeBannerSlider() {
  const flatListRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const floatAnim = useRef(new Animated.Value(0)).current;

  // ✅ EXISTING LOGIC — float animation same
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: 1,
          duration: 1600,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 1600,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const translateY = floatAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -6],
  });

  // ✅ EXISTING LOGIC — auto slide same
  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex =
        activeIndex === banners.length - 1 ? 0 : activeIndex + 1;

      // ✅ FIX: safe scroll call with try/catch
      try {
        flatListRef.current?.scrollToIndex({
          index: nextIndex,
          animated: true,
        });
      } catch (e) {
        // ignore, onScrollToIndexFailed handle karega
      }

      setActiveIndex(nextIndex);
    }, 3000);

    return () => clearInterval(interval);
  }, [activeIndex]);

  const onScroll = (event) => {
    const index = Math.round(
      event.nativeEvent.contentOffset.x / width
    );
    setActiveIndex(index);
  };

  const renderBanner = ({ item }) => {
    return (
      <View style={styles.slideWrapper}>
        <LinearGradient
          colors={item.colors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.banner}
        >
          <View style={styles.decorCircle1} />
          <View style={styles.decorCircle2} />

          <View style={styles.leftContent}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.subtitle}>{item.subtitle}</Text>
          </View>

          <Animated.View
            style={[
              styles.iconBox,
              { transform: [{ translateY }] },
            ]}
          >
            <View style={styles.iconGlow} />
            <Text style={styles.icon}>{item.icon}</Text>
          </Animated.View>
        </LinearGradient>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>Explore Courses</Text>
        <TouchableOpacity activeOpacity={0.7}>
          <Text style={styles.seeAll}>See All ›</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        ref={flatListRef}
        data={banners}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        renderItem={renderBanner}
        onScroll={onScroll}
        scrollEventThrottle={16}
        // ✅ FIX: har item ki width = screen width (pagingEnabled)
        getItemLayout={(data, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
        // ✅ FIX: agar offscreen index pe scroll fail ho to recovery
        onScrollToIndexFailed={(info) => {
          const wait = new Promise((resolve) => setTimeout(resolve, 500));
          wait.then(() => {
            try {
              flatListRef.current?.scrollToIndex({
                index: info.index,
                animated: true,
              });
            } catch (e) {
              // last resort: scroll to offset manually
              flatListRef.current?.scrollToOffset({
                offset: info.index * width,
                animated: true,
              });
            }
          });
        }}
      />

      <View style={styles.dotsContainer}>
        {banners.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              activeIndex === index && styles.activeDot,
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 26 },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: HORIZONTAL_PADDING,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 19,
    fontFamily: 'roboto-bold',
    color: '#0F172A',
  },
  seeAll: {
    fontSize: 12.5,
    fontFamily: 'roboto-bold',
    color: '#2563EB',
  },
  slideWrapper: {
    width: width,
    paddingHorizontal: HORIZONTAL_PADDING,
  },
  banner: {
    width: CARD_WIDTH,
    height: 170,
    borderRadius: 24,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.22,
    shadowRadius: 14,
    elevation: 6,
  },
  decorCircle1: {
    position: 'absolute',
    top: -60,
    right: -40,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255,255,255,0.14)',
  },
  decorCircle2: {
    position: 'absolute',
    bottom: -70,
    left: -50,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.10)',
  },
  leftContent: {
    width: '65%',
    justifyContent: 'center',
    zIndex: 2,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontFamily: 'roboto-bold',
    lineHeight: 28,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.92)',
    fontSize: 13,
    marginTop: 8,
    lineHeight: 19,
    fontFamily: 'roboto',
  },
  iconBox: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: 'rgba(255,255,255,0.20)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    zIndex: 2,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.35)',
  },
  iconGlow: {
    position: 'absolute',
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  icon: {
    fontSize: 48,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 10,
    backgroundColor: '#CBD5E1',
    marginHorizontal: 4,
  },
  activeDot: {
    width: 22,
    backgroundColor: '#2563EB',
  },
});