// featuredCourse.jsx
// ✅ Same data, same auto-slide, same scale animation
// FIX: getItemLayout + onScrollToIndexFailed added for scrollToIndex

import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Dimensions,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AntDesign } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const HORIZONTAL_PADDING = 16;
const CARD_WIDTH = width - HORIZONTAL_PADDING * 2;

const classBanners = [
  { id: '6', className: 'CLASS 6', title: 'Build Strong Fundamentals', subtitle: 'CBSE • ICSE • Odisha Board', subjects: ['Maths', 'Science', 'English', 'SST'], features: ['NCERT', 'Notes', 'Tests'], icon: '📚', colors: ['#2563EB', '#4F46E5'] },
  { id: '7', className: 'CLASS 7', title: 'Learn Beyond Books', subtitle: 'All subjects in one place', subjects: ['Maths', 'Science', 'English', 'SST'], features: ['MCQ', 'Q&A', 'Practice'], icon: '📝', colors: ['#1D4ED8', '#06B6D4'] },
  { id: '8', className: 'CLASS 8', title: 'Prepare For Higher Classes', subtitle: 'Strong concepts for future', subjects: ['Maths', 'Science', 'English', 'History'], features: ['Revision', 'Mock Test', 'Solved Q&A'], icon: '🎯', colors: ['#0EA5E9', '#14B8A6'] },
  { id: '9', className: 'CLASS 9', title: 'Start Board Preparation', subtitle: 'Concept learning with practice', subjects: ['Physics', 'Chemistry', 'Biology', 'Maths'], features: ['PYQ', 'NCERT', 'Doubts'], icon: '🚀', colors: ['#6366F1', '#8B5CF6'] },
  { id: '10', className: 'CLASS 10', title: 'Ace Your Boards', subtitle: 'Board exam ready learning', subjects: ['Science', 'Maths', 'SST', 'English'], features: ['Sample Paper', 'Full Test', 'Board Qs'], icon: '🏆', colors: ['#F97316', '#EF4444'] },
];

export default function FeaturedCourse({ onPressClass }) {
  const flatListRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  // ✅ EXISTING LOGIC — auto slide same
  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex =
        activeIndex === classBanners.length - 1 ? 0 : activeIndex + 1;

      // ✅ FIX: safe scroll call
      try {
        flatListRef.current?.scrollToIndex({
          index: nextIndex,
          animated: true,
        });
      } catch (e) {
        // ignore, onScrollToIndexFailed handle karega
      }

      setActiveIndex(nextIndex);
    }, 3500);

    return () => clearInterval(interval);
  }, [activeIndex]);

  const onScroll = (event) => {
    const index = Math.round(
      event.nativeEvent.contentOffset.x / width
    );
    setActiveIndex(index);
  };

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.97,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const renderBanner = ({ item }) => {
    return (
      <View style={styles.slideWrapper}>
        <TouchableOpacity
          activeOpacity={0.95}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={() => onPressClass?.(item)}
        >
          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <LinearGradient
              colors={item.colors}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.banner}
            >
              <View style={styles.decorCircleOne} />
              <View style={styles.decorCircleTwo} />
              <View style={styles.decorCircleThree} />

              <View style={styles.topRow}>
                <View style={styles.leftContent}>
                  <View style={styles.classPill}>
                    <Text style={styles.classPillText}>
                      {item.className}
                    </Text>
                  </View>

                  <Text style={styles.title} numberOfLines={2}>
                    {item.title}
                  </Text>

                  <Text style={styles.subtitle} numberOfLines={1}>
                    {item.subtitle}
                  </Text>
                </View>

                <View style={styles.iconBox}>
                  <View style={styles.iconGlow} />
                  <Text style={styles.icon}>{item.icon}</Text>
                </View>
              </View>

              <View style={styles.chipWrap}>
                {item.subjects.slice(0, 3).map((subject, index) => (
                  <View key={index} style={styles.chip}>
                    <Text style={styles.chipText}>{subject}</Text>
                  </View>
                ))}
                {item.subjects.length > 3 && (
                  <View style={styles.moreChip}>
                    <Text style={styles.moreChipText}>
                      +{item.subjects.length - 3} more
                    </Text>
                  </View>
                )}
              </View>

              <View style={styles.bottomRow}>
                <View style={styles.featurePills}>
                  {item.features.slice(0, 2).map((feature, index) => (
                    <View key={index} style={styles.featureItem}>
                      <AntDesign name="check" size={10} color="#fff" />
                      <Text style={styles.featureText}>{feature}</Text>
                    </View>
                  ))}
                </View>

                <View style={styles.exploreBtn}>
                  <Text style={styles.exploreText}>Explore</Text>
                  <AntDesign name="arrowright" size={14} color="#fff" />
                </View>
              </View>
            </LinearGradient>
          </Animated.View>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>Choose Your Class</Text>
        <TouchableOpacity activeOpacity={0.7}>
          <Text style={styles.seeAll}>See All ›</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        ref={flatListRef}
        data={classBanners}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        renderItem={renderBanner}
        onScroll={onScroll}
        scrollEventThrottle={16}
        decelerationRate="fast"
        snapToInterval={width}
        snapToAlignment="start"
        // ✅ FIX: har item ki width = screen width
        getItemLayout={(data, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
        // ✅ FIX: offscreen index pe scroll fail ho to recovery
        onScrollToIndexFailed={(info) => {
          const wait = new Promise((resolve) => setTimeout(resolve, 500));
          wait.then(() => {
            try {
              flatListRef.current?.scrollToIndex({
                index: info.index,
                animated: true,
              });
            } catch (e) {
              flatListRef.current?.scrollToOffset({
                offset: info.index * width,
                animated: true,
              });
            }
          });
        }}
      />

      <View style={styles.dotsContainer}>
        {classBanners.map((_, index) => (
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
    minHeight: 250,
    borderRadius: 26,
    padding: 20,
    overflow: 'hidden',
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 14,
    elevation: 7,
  },
  decorCircleOne: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255,255,255,0.14)',
    right: -40,
    top: -40,
  },
  decorCircleTwo: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.10)',
    left: -30,
    bottom: -30,
  },
  decorCircleThree: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.08)',
    right: 30,
    bottom: -20,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  leftContent: { width: '68%' },
  classPill: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 30,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  classPillText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontFamily: 'roboto-bold',
    letterSpacing: 1.2,
  },
  title: {
    marginTop: 12,
    color: '#FFFFFF',
    fontSize: 21,
    fontFamily: 'roboto-bold',
    lineHeight: 27,
  },
  subtitle: {
    color: '#FFFFFF',
    fontSize: 13,
    marginTop: 6,
    opacity: 0.92,
    fontFamily: 'roboto',
  },
  iconBox: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.4)',
    position: 'relative',
  },
  iconGlow: {
    position: 'absolute',
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: 'rgba(255,255,255,0.16)',
  },
  icon: { fontSize: 44 },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 18,
  },
  chip: {
    backgroundColor: 'rgba(255,255,255,0.22)',
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  chipText: {
    color: '#FFFFFF',
    fontSize: 11.5,
    fontFamily: 'roboto-medium',
  },
  moreChip: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
    borderStyle: 'dashed',
  },
  moreChipText: {
    color: '#FFFFFF',
    fontSize: 11.5,
    fontFamily: 'roboto-bold',
    opacity: 0.9,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
  },
  featurePills: {
    flexDirection: 'row',
    gap: 8,
    flex: 1,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 4,
  },
  featureText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontFamily: 'roboto-medium',
  },
  exploreBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.28)',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    gap: 5,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  exploreText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontFamily: 'roboto-bold',
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 14,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#CBD5E1',
    marginHorizontal: 3,
  },
  activeDot: {
    width: 22,
    backgroundColor: '#2563EB',
  },
});