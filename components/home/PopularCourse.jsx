import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Image,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import React, { useState, useEffect } from 'react';
import { COLOR } from '../../constants/Colors';
import { getTopStudents } from '../../constants/api/apiClass';
import { router } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function PopularCourse() {
  const [popularCourse, setPopularCourse] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ EXISTING LOGIC — same API call, same formatting
  const fetchTopStudents = async () => {
    try {
      setLoading(true);
      const response = await getTopStudents();
      console.log('Popular Course Data:', response);

      const studentsArray = response?.data || response?.students || [];

      if (studentsArray.length > 0) {
        const formattedData = studentsArray.map((student, index) => ({
          id: student.student_id || student.id || index,
          name: student.student_name || student.name || 'Unknown',
          img:
            student.image ||
            student.avatar ||
            'https://img.freepik.com/free-photo/young-student-woman-wearing-denim-jacket-eyeglasses-holding-colorful-folders-showing-thumb-up-pink_176532-13861.jpg',
          rank: student.rank || student.score || index + 1,
        }));
        setPopularCourse(formattedData);
      } else {
        setPopularCourse([]);
      }
    } catch (error) {
      console.error('Error:', error);
      setPopularCourse([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTopStudents();
  }, []);

  const rankColors = ['#F59E0B', '#94A3B8', '#B45309'];

  return (
    <View style={styles.container}>
      {/* 🔝 Section Header */}
      <View style={styles.headerRow}>
        <Text style={styles.sectionTitle}>🏆 Top Students</Text>
        <TouchableOpacity
          onPress={() => router.push('/TopScorersPage')}
          activeOpacity={0.7}
        >
          <Text style={styles.seeAll}>See all</Text>
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.loaderBox}>
          <ActivityIndicator size="small" color="#38BDF8" />
        </View>
      ) : popularCourse.length === 0 ? (
        <View style={styles.emptyBox}>
          <MaterialCommunityIcons
            name="account-search-outline"
            size={28}
            color="#64748B"
          />
          <Text style={styles.emptyText}>No students found</Text>
        </View>
      ) : (
        <FlatList
          data={popularCourse}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingRight: 20 }}
          renderItem={({ item, index }) => {
            const medalColor = rankColors[index] || '#38BDF8';
            return (
              <TouchableOpacity
                key={item.id || index}
                style={styles.card}
                activeOpacity={0.85}
              >
                {/* 🏅 Rank Badge */}
                <View style={[styles.rankBadge, { backgroundColor: medalColor }]}>
                  <Text style={styles.rankText}>{item.rank}</Text>
                </View>

                {/* 👤 Avatar */}
                <View style={styles.avatarWrap}>
                  <Image source={{ uri: item.img }} style={styles.avatar} />
                </View>

                {/* 📝 Name */}
                <Text style={styles.name} numberOfLines={1}>
                  {item.name}
                </Text>

                {/* 📚 Class placeholder */}
                <Text style={styles.subText} numberOfLines={1}>
                  {item.class || 'Student'}
                </Text>
              </TouchableOpacity>
            );
          }}
          ItemSeparatorComponent={() => <View style={{ width: 12 }} />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 28,
    paddingLeft: 20,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 20,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'roboto-bold',
    color: '#F1F5F9',
  },
  seeAll: {
    fontSize: 13,
    fontFamily: 'roboto-medium',
    color: '#38BDF8',
  },
  loaderBox: {
    paddingVertical: 30,
    alignItems: 'center',
  },
  emptyBox: {
    paddingVertical: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: 13,
    color: '#64748B',
    fontFamily: 'roboto',
    marginTop: 6,
  },
  card: {
    width: 110,
    backgroundColor: 'rgba(30,41,59,0.7)',
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(148,163,184,0.15)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 4,
    position: 'relative',
  },
  rankBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    paddingHorizontal: 5,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    borderWidth: 2,
    borderColor: '#0A1628',
  },
  rankText: {
    color: '#fff',
    fontSize: 10,
    fontFamily: 'roboto-bold',
  },
  avatarWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(56,189,248,0.4)',
    backgroundColor: 'rgba(56,189,248,0.12)',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  name: {
    fontSize: 12,
    color: '#F1F5F9',
    fontFamily: 'roboto-bold',
    textAlign: 'center',
    marginTop: 10,
    width: '100%',
  },
  subText: {
    fontSize: 10,
    fontFamily: 'roboto',
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 2,
    width: '100%',
  },
});