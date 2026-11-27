// // PopularCourse.jsx
// import { View, Text, TouchableOpacity, FlatList, Image, ActivityIndicator } from 'react-native'
// import React, { useState, useEffect } from 'react'
// import { COLOR } from '../../constants/Colors'
// import { getTopStudents } from '../../constants/api/apiClass'
// import { router } from 'expo-router'

// export default function PopularCourse() {
//   const [popularCourse, setPopularCourse] = useState([])
//   const [loading, setLoading] = useState(true)

//   // Fetch top students
//   const fetchTopStudents = async () => {
//     try {
//       setLoading(true)
//       const response = await getTopStudents()
//       console.log('Popular Course Data:', response)

//       // ✅ FIX: API "data" array bhej rahi hai, "students" nahi
//       const studentsArray = response?.data || response?.students || []

//       if (studentsArray.length > 0) {
//         const formattedData = studentsArray.map((student, index) => ({
//           id: student.student_id || student.id || index,
//           name: student.student_name || student.name || 'Unknown',
//           img: student.image || student.avatar || 'https://img.freepik.com/free-photo/young-student-woman-wearing-denim-jacket-eyeglasses-holding-colorful-folders-showing-thumb-up-pink_176532-13861.jpg',
//           // class: student.subject || student.class || student.grade || 'N/A',
//           rank: student.rank || student.score || index + 1,
//         }))
//         setPopularCourse(formattedData)
//       } else {
//         setPopularCourse([])
//       }
//     } catch (error) {
//       console.error('Error:', error)
//       setPopularCourse([])
//     } finally {
//       setLoading(false)
//     }
//   }

//   useEffect(() => {
//     fetchTopStudents()
//   }, [])

//   // Loading State
//   if (loading) {
//     return (
//       <View style={{ marginHorizontal: 20, marginTop: 20 }}>
//         <View style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>
//           <Text style={{ fontSize: 18, color: '#333', fontFamily: 'roboto-medium' }}>Top Students</Text>
//           <TouchableOpacity onPress={() => router.push('/TopScorersPage')}>
//             {/* <Text style={{ fontFamily: 'roboto', color: COLOR.background }}>See more</Text> */}
//           </TouchableOpacity>
//         </View>
//         <View style={{ marginTop: 20, alignItems: 'center', paddingVertical: 30 }}>
//           <ActivityIndicator size="small" color={COLOR.background} />
//         </View>
//       </View>
//     )
//   }

//   return (
//     <View style={{ marginHorizontal: 20, marginTop: 20 }}>
//       <View style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>
//         <Text style={{ fontSize: 18, color: '#333', fontFamily: 'roboto-medium' }}>Top Students</Text>
//         <TouchableOpacity onPress={() => router.push('/TopScorersPage')}>
//           {/* <Text style={{ fontFamily: 'roboto', color: COLOR.background }}>See more</Text> */}
//         </TouchableOpacity>
//       </View>

//       <View style={{ marginTop: 20 }}>
//         {popularCourse.length === 0 ? (
//           // No Data State
//           <View style={{
//             alignItems: 'center',
//             justifyContent: 'center',
//             paddingVertical: 20,
//             width: '100%',
//           }}>
//             <Text style={{
//               fontSize: 14,
//               color: '#999',
//               fontFamily: 'roboto'
//             }}>
//               No students found
//             </Text>
//           </View>
//         ) : (
//           <FlatList
//             data={popularCourse}
//             horizontal
//             showsHorizontalScrollIndicator={false}
//             renderItem={({ item, index }) => (
//               <TouchableOpacity
//                 key={item.id || index}
//                 style={{
//                   width: 100,
//                   alignItems: 'center',
//                   marginLeft: index === 0 ? 0 : 10,
//                 }}
//               >
//                 {/* 🖼️ Round Circle Image */}
//                 <View style={{
//                   width: 80,
//                   height: 80,
//                   borderRadius: 40,
//                   overflow: 'hidden',
//                   backgroundColor: '#ddd',
//                   borderWidth: 3,
//                   borderColor: '#fff',
//                   shadowColor: '#000',
//                   shadowOffset: { width: 0, height: 2 },
//                   shadowOpacity: 0.1,
//                   shadowRadius: 4,
//                   elevation: 3,
//                 }}>
//                   <Image
//                     source={{ uri: item.img }}
//                     style={{ width: '100%', height: '100%' }}
//                   />
//                 </View>

//                 {/* 📝 Name */}
//                 <Text
//                   style={{
//                     fontSize: 13,
//                     color: COLOR.background,
//                     fontFamily: 'roboto-medium',
//                     textAlign: 'center',
//                     marginTop: 8,
//                     width: '100%',
//                   }}
//                   numberOfLines={1}
//                 >
//                   {item.name}
//                 </Text>

//                 {/* 📚 Class */}
//                 <Text style={{
//                   fontSize: 11,
//                   fontFamily: 'roboto',
//                   color: '#666',
//                   textAlign: 'center',
//                   marginTop: 2,
//                   width: '100%',
//                 }} numberOfLines={1}>
//                   {item.class}
//                 </Text>

//                 {/* 🏅 Rank */}
//                 <Text style={{
//                   fontSize: 11,
//                   fontFamily: 'roboto-bold',
//                   color: '#B45309',
//                   textAlign: 'center',
//                   marginTop: 2,
//                   width: '100%',
//                 }} numberOfLines={1}>
//                   Rank : {item.rank}
//                 </Text>
//               </TouchableOpacity>
//             )}
//           />
//         )}
//       </View>
//     </View>
//   )
// }

// PopularCourse.jsx
// ✅ Top Students — same API, same logic, same colors
// Only UI look & feel improved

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
          <ActivityIndicator size="small" color={COLOR.background} />
        </View>
      ) : popularCourse.length === 0 ? (
        <View style={styles.emptyBox}>
          <MaterialCommunityIcons
            name="account-search-outline"
            size={28}
            color="#94A3B8"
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
            const medalColor = rankColors[index] || COLOR.background;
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
    color: '#1E293B',
  },
  seeAll: {
    fontSize: 13,
    fontFamily: 'roboto-medium',
    color: '#4F46E5',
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
    color: '#94A3B8',
    fontFamily: 'roboto',
    marginTop: 6,
  },
  card: {
    width: 110,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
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
    borderColor: '#fff',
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
    borderColor: '#EEF2FF',
    backgroundColor: '#EEF2FF',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  name: {
    fontSize: 12,
    color: '#1E293B',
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