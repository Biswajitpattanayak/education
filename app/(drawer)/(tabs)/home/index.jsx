// // import { View, Text, StyleSheet, Image, SafeAreaView, ScrollView, Dimensions, TouchableOpacity } from 'react-native';
// // import React, { useEffect, useState } from 'react';
// // import { AntDesign } from '@expo/vector-icons';
// // import { COLOR } from './../../../../constants/Colors';
// // import Banner from '../../../../components/home/Banner';
// // import PopularCourse from '../../../../components/home/PopularCourse';
// // import FeaturedCourse from '../../../../components/home/featuredCourse';
// // import AsyncStorage from '@react-native-async-storage/async-storage';
// // import { router } from 'expo-router';
// // import { fetchUserPoints, fetchUserRank } from '../../../../constants/api/apiHome'; // ✅ CHANGED: fetchUserRank import kiya

// // const { width, height } = Dimensions.get('window');

// // export default function Index() {
// //   const [userName, setUserName] = useState('');
// //   const [earningPoints, setEarningPoints] = useState(0);
// //   const [userRank, setUserRank] = useState(0);       // ✅ NEW
// //   const [totalUsers, setTotalUsers] = useState(0);   // ✅ NEW

// //   useEffect(() => {
// //     const fetchUserData = async () => {
// //       try {
// //         const userData = await AsyncStorage.getItem('userData');
// //         if (userData) {
// //           const parsedData = JSON.parse(userData);
// //           setUserName(parsedData);
// //         }

// //         const totalPoints = await fetchUserPoints();
// //         setEarningPoints(totalPoints);

// //         // ✅ NEW: Fetch user rank from API
// //         const rankData = await fetchUserRank();
// //         setUserRank(rankData.rank);
// //         setTotalUsers(rankData.totalUsers);
// //       } catch (error) {
// //         // Silent error
// //       }
// //     };
// //     fetchUserData();
// //   }, []);

// //   return (
// //     <SafeAreaView style={{ flex: 1 }}>
// //       <ScrollView
// //         contentContainerStyle={{ paddingTop: 40, paddingBottom: 20 }}
// //         showsVerticalScrollIndicator={false}
// //       >
// //         {/* Top Header */}
// //         <View style={styles.topContainer}>
// //           <Image
// //             source={{
// //               uri: 'https://www.icon0.com/free/static2/preview2/stock-photo-little-boy-faces-children-avatar-people-icon-character-cartoon-32990.jpg',
// //             }}
// //             style={styles.profileImage}
// //           />

// //           <View style={styles.middleContainer}>
// //             <Text style={styles.userNameText} numberOfLines={1} ellipsizeMode="tail">
// //               {userName?.name || 'Guest'}
// //             </Text>

// //             <TouchableOpacity
// //               style={styles.premiumButton}
// //               onPress={() => router.push('/payment/billing')}
// //             >
// //               <Text style={styles.premiumButtonText}>👑 Upgrade Premium</Text>
// //             </TouchableOpacity>
// //           </View>

// //           <View style={styles.rightHeaderContainer} />
// //         </View>

// //         {/* Stats */}
// //         <View style={styles.statsContainer}>
// //           <View style={styles.earningContainer}>
// //             <Image
// //               source={{
// //                 uri: 'https://img.freepik.com/premium-vector/bitcoin-investing-flat-vector-illustration-banner_128772-693.jpg',
// //               }}
// //               style={styles.statImage}
// //             />
// //             <View>
// //               <Text style={styles.statText}>{earningPoints}</Text>
// //               <Text style={styles.statLabel}>Earning Points</Text>
// //             </View>
// //           </View>

// //           <View style={styles.earningContainer}>
// //             <Image
// //               source={{
// //                 uri: 'https://img.freepik.com/premium-vector/achievement-trophy-flat-vector-illustration-banner_128772-725.jpg',
// //               }}
// //               style={styles.statImage}
// //             />
// //             <View>
// //               {/* ✅ CHANGED: hardcoded 420 → dynamic userRank */}
// //               <Text style={styles.statText}>{userRank}</Text>
// //               <Text style={styles.statLabel}>Ranks</Text>
// //             </View>
// //           </View>
// //         </View>

// //         {/* Existing Components */}
// //         <Banner />
// //         <PopularCourse />
// //         <FeaturedCourse />
// //       </ScrollView>

// //       {/* Floating Action Button */}
// //       <TouchableOpacity
// //         style={styles.fab}
// //         onPress={() => router.push('/classes')}
// //         activeOpacity={0.85}
// //       >
// //         <View style={styles.fabLabel}>
// //           <Text style={styles.fabText}>Start Your Test</Text>
// //         </View>
// //         <View style={styles.fabCircle}>
// //           <AntDesign name="plus" size={28} color="#FFF" />
// //         </View>
// //       </TouchableOpacity>
// //     </SafeAreaView>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   topContainer: {
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     paddingHorizontal: width * 0.05,
// //     marginBottom: 3,
// //     marginTop: 10,
// //   },
// //   profileImage: {
// //     width: width * 0.15,
// //     height: width * 0.15,
// //     borderRadius: 50,
// //     backgroundColor: COLOR.background,
// //   },
// //   middleContainer: {
// //     flex: 1,
// //     marginLeft: width * 0.03,
// //     justifyContent: 'center',
// //   },
// //   userNameText: {
// //     fontFamily: 'roboto-bold',
// //     fontSize: width * 0.045,
// //     color: '#000',
// //   },
// //   premiumButton: {
// //     backgroundColor: '#7C3AED',
// //     paddingHorizontal: 14,
// //     paddingVertical: 5,
// //     borderRadius: 10,
// //     alignSelf: 'flex-start',
// //     marginTop: 8,
// //   },
// //   premiumButtonText: {
// //     color: 'white',
// //     fontSize: 12,
// //     fontFamily: 'roboto-bold',
// //   },
// //   rightHeaderContainer: {
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     gap: 10,
// //     marginLeft: 8,
// //   },
// //   statsContainer: {
// //     flexDirection: 'row',
// //     justifyContent: 'space-between',
// //     marginHorizontal: width * 0.05,
// //     padding: 10,
// //     backgroundColor: '#fff',
// //     borderRadius: 10,
// //     marginTop: 20,
// //     shadowColor: '#000',
// //     shadowOffset: { width: 0, height: 2 },
// //     shadowRadius: 10,
// //     shadowOpacity: 0.2,
// //   },
// //   earningContainer: {
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     width: width * 0.4,
// //   },
// //   statImage: {
// //     width: width * 0.15,
// //     height: height * 0.1,
// //     resizeMode: 'contain',
// //   },
// //   statText: {
// //     fontFamily: 'roboto-bold',
// //     fontSize: width * 0.04,
// //   },
// //   statLabel: {
// //     fontFamily: 'roboto',
// //     fontSize: width * 0.035,
// //     color: 'grey',
// //   },
// //   fab: {
// //     position: 'absolute',
// //     bottom: 5,
// //     right: 8,
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //   },
// //   fabLabel: {
// //     backgroundColor: '#7C3AED',
// //     paddingHorizontal: 14,
// //     paddingVertical: 8,
// //     borderRadius: 18,
// //     marginRight: 4,
// //   },
// //   fabCircle: {
// //     width: 56,
// //     height: 56,
// //     borderRadius: 28,
// //     backgroundColor: '#7C3AED',
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //   },
// //   fabText: {
// //     fontSize: 13,
// //     color: "#FFFFFF",
// //     fontFamily: 'roboto-bold',
// //   },
// // });


// import {
//   View,
//   Text,
//   StyleSheet,
//   Image,
//   SafeAreaView,
//   ScrollView,
//   Dimensions,
//   TouchableOpacity,
// } from 'react-native';
// import React, { useEffect, useState } from 'react';
// import { AntDesign } from '@expo/vector-icons';
// import { LinearGradient } from 'expo-linear-gradient';
// import { COLOR } from '../../../../constants/Colors';
// import Banner from '../../../../components/home/Banner';
// import PopularCourse from '../../../../components/home/PopularCourse';
// import FeaturedCourse from '../../../../components/home/featuredCourse';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { router } from 'expo-router';
// import {
//   fetchUserPoints,
//   fetchUserRank,
// } from '../../../../constants/api/apiHome';

// const { width, height } = Dimensions.get('window');

// export default function Index() {
//   const [userName, setUserName] = useState('');
//   const [earningPoints, setEarningPoints] = useState(0);
//   const [userRank, setUserRank] = useState(0);
//   const [totalUsers, setTotalUsers] = useState(0);
//   const [profileImage, setProfileImage] = useState('');

//   useEffect(() => {
//     const fetchUserData = async () => {
//       try {
//         const userData = await AsyncStorage.getItem('userData');
//         if (userData) {
//           const parsedData = JSON.parse(userData);
//           setUserName(parsedData);
//           setProfileImage(parsedData?.image || '');
//         }

//         const totalPoints = await fetchUserPoints();
//         setEarningPoints(totalPoints);

//         const rankData = await fetchUserRank();
//         setUserRank(rankData.rank);
//         setTotalUsers(rankData.totalUsers);
//       } catch (error) {
//         // Silent error
//       }
//     };
//     fetchUserData();
//   }, []);

//   return (
//     <SafeAreaView style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
//       <ScrollView
//         contentContainerStyle={{ paddingBottom: 100 }}
//         showsVerticalScrollIndicator={false}
//       >
//         {/* 🔵 TOP HEADER (Simple Gradient) */}
//         <LinearGradient
//           colors={['#4F46E5', '#7C3AED']}
//           start={{ x: 0, y: 0 }}
//           end={{ x: 1, y: 1 }}
//           style={styles.headerGradient}
//         >
//           <View style={styles.topContainer}>
//             {/* Profile Image */}


// {profileImage ? (
//   <Image
//     source={{ uri: profileImage }}
//     style={styles.profileImage}
//   />
// ) : null}

//             {/* Greeting + Name + Premium */}
//             <View style={styles.middleContainer}>
//               <Text style={styles.userNameText} numberOfLines={1}>
//                 {userName?.name || 'Guest'}
//               </Text>

//               <TouchableOpacity
//                 style={styles.premiumButton}
//                 onPress={() => router.push('/payment/billing')}
//                 activeOpacity={0.85}
//               >
//                 <Text style={styles.premiumButtonText}>👑 Upgrade Premium</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         </LinearGradient>

//         {/* 📊 STATS (Simple White Cards) */}
//         <View style={styles.statsContainer}>
//           {/* Points */}
//           <View style={styles.statCard}>
//             <Image
//               source={{
//                 uri: 'https://img.freepik.com/premium-vector/bitcoin-investing-flat-vector-illustration-banner_128772-693.jpg',
//               }}
//               style={styles.statImage}
//             />
//             <View>
//               <Text style={styles.statText}>{earningPoints}</Text>
//               <Text style={styles.statLabel}>Earning Points</Text>
//             </View>
//           </View>

//           {/* Rank */}
//           <View style={styles.statCard}>
//             <Image
//               source={{
//                 uri: 'https://img.freepik.com/premium-vector/achievement-trophy-flat-vector-illustration-banner_128772-725.jpg',
//               }}
//               style={styles.statImage}
//             />
//             <View>
//               <Text style={styles.statText}>{userRank}</Text>
//               <Text style={styles.statLabel}>Ranks</Text>
//             </View>
//           </View>
//         </View>

//         {/* 📦 COMPONENTS */}
//         <Banner />
//         <PopularCourse />
//         <FeaturedCourse />
//       </ScrollView>

//       {/* 🔘 FAB (Simple) */}
//       <TouchableOpacity
//         style={styles.fab}
//         onPress={() => router.push('/classes')}
//         activeOpacity={0.85}
//       >
//         <View style={styles.fabLabel}>
//           <Text style={styles.fabText}>Start Your Test</Text>
//         </View>
//         <View style={styles.fabCircle}>
//           <AntDesign name="plus" size={26} color="#7C3AED" />
//         </View>
//       </TouchableOpacity>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   // 🔵 HEADER
//   headerGradient: {
//     paddingTop: height * 0.05,
//     paddingBottom: 60,
//     paddingHorizontal: width * 0.05,
//     borderBottomLeftRadius: 28,
//     borderBottomRightRadius: 28,
//   },
//   topContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   profileImage: {
//     width: width * 0.15,
//     height: width * 0.15,
//     borderRadius: width * 0.075,
//     borderWidth: 2,
//     borderColor: '#fff',
//     backgroundColor: '#fff',
//   },
//   middleContainer: {
//     flex: 1,
//     marginLeft: width * 0.04,
//     justifyContent: 'center',
//   },
//   userNameText: {
//     fontFamily: 'roboto-bold',
//     fontSize: width * 0.048,
//     color: '#fff',
//   },
//   premiumButton: {
//     backgroundColor: 'rgba(255,255,255,0.22)',
//     paddingHorizontal: 12,
//     paddingVertical: 5,
//     borderRadius: 20,
//     alignSelf: 'flex-start',
//     marginTop: 8,
//     borderWidth: 1,
//     borderColor: 'rgba(255,255,255,0.35)',
//   },
//   premiumButtonText: {
//     color: '#fff',
//     fontSize: 11,
//     fontFamily: 'roboto-bold',
//   },

//   // 📊 STATS (Simple)
//   statsContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginHorizontal: width * 0.05,
//     marginTop: -40,
//     gap: 12,
//   },
//   statCard: {
//     flex: 1,
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#fff',
//     borderRadius: 14,
//     padding: 10,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.08,
//     shadowRadius: 6,
//     elevation: 3,
//   },
//   statImage: {
//     width: 40,
//     height: 40,
//     resizeMode: 'contain',
//     marginRight: 8,
//   },
//   statText: {
//     fontFamily: 'roboto-bold',
//     fontSize: width * 0.045,
//     color: '#1E3A8A',
//   },
//   statLabel: {
//     fontFamily: 'roboto',
//     fontSize: width * 0.028,
//     color: '#6B7280',
//     marginTop: 1,
//   },

//   // 🔘 FAB (Simple)
//   fab: {
//     position: 'absolute',
//     bottom: 20,
//     right: 16,
//     flexDirection: 'row',
//     alignItems: 'center',
//     shadowColor: '#7C3AED',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.25,
//     shadowRadius: 8,
//     elevation: 6,
//   },
//   fabLabel: {
//     backgroundColor: '#7C3AED',
//     paddingHorizontal: 14,
//     paddingVertical: 8,
//     borderRadius: 20,
//     marginRight: 6,
//   },
//   fabText: {
//     fontSize: 12,
//     color: '#FFFFFF',
//     fontFamily: 'roboto-bold',
//   },
//   fabCircle: {
//     width: 48,
//     height: 48,
//     borderRadius: 24,
//     backgroundColor: '#fff',
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderWidth: 2,
//     borderColor: '#7C3AED',
//     textColor: '#7C3AED',
//   },
// });


import {
  View,
  Text,
  StyleSheet,
  Image,
  SafeAreaView,
  ScrollView,
  Dimensions,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import {
  AntDesign,
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLOR } from '../../../../constants/Colors';
import Banner from '../../../../components/home/Banner';
import PopularCourse from '../../../../components/home/PopularCourse';
import FeaturedCourse from '../../../../components/home/featuredCourse';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import {
  fetchUserPoints,
  fetchUserRank,
} from '../../../../constants/api/apiHome';

const { width, height } = Dimensions.get('window');

export default function Index() {
  const [userName, setUserName] = useState('');
  const [earningPoints, setEarningPoints] = useState(0);
  const [userRank, setUserRank] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);
  const [profileImage, setProfileImage] = useState('');

  // ✅ EXISTING LOGIC — UNTOUCHED
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const userData = await AsyncStorage.getItem('userData');
        if (userData) {
          const parsedData = JSON.parse(userData);
          setUserName(parsedData);
          setProfileImage(parsedData?.image || '');
        }

        const totalPoints = await fetchUserPoints();
        setEarningPoints(totalPoints);

        const rankData = await fetchUserRank();
        setUserRank(rankData.rank);
        setTotalUsers(rankData.totalUsers);
      } catch (error) {
        // Silent error
      }
    };
    fetchUserData();
  }, []);

  const getGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning';
    if (h < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#4F46E5" />

      <ScrollView
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* 🔵 HEADER */}
        <LinearGradient
          colors={['#4F46E5', '#7C3AED']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.headerGradient}
        >
          <View style={styles.headerCircle1} />
          <View style={styles.headerCircle2} />

          <View style={styles.topContainer}>
            <View style={styles.avatarRing}>
              {profileImage ? (
                <Image source={{ uri: profileImage }} style={styles.profileImage} />
              ) : (
                <View style={[styles.profileImage, styles.avatarFallback]}>
                  <Text style={styles.avatarInitial}>
                    {userName?.name?.charAt(0)?.toUpperCase() || 'G'}
                  </Text>
                </View>
              )}
            </View>

            <View style={styles.middleContainer}>
              <Text style={styles.greetingText}>{getGreeting()} 👋</Text>
              <Text style={styles.userNameText} numberOfLines={1}>
                {userName?.name || 'Guest'}
              </Text>
            </View>

            <TouchableOpacity style={styles.bellButton} activeOpacity={0.7}>
              <Ionicons name="notifications-outline" size={22} color="#fff" />
              <View style={styles.bellDot} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.premiumBanner}
            onPress={() => router.push('/payment/billing')}
            activeOpacity={0.85}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
              <View style={styles.crownCircle}>
                <Text style={{ fontSize: 16 }}>👑</Text>
              </View>
              <View style={{ marginLeft: 10 }}>
                <Text style={styles.premiumTitle}>Upgrade to Premium</Text>
                <Text style={styles.premiumSub}>Unlock all courses & tests</Text>
              </View>
            </View>
            <AntDesign name="arrowright" size={18} color="#fff" />
          </TouchableOpacity>
        </LinearGradient>

        {/* 📊 STATS */}
        <View style={styles.statsContainer}>
          <TouchableOpacity style={styles.statCard} activeOpacity={0.9}>
            <View style={[styles.iconCircle, { backgroundColor: '#FEF3C7' }]}>
              <MaterialCommunityIcons name="star-four-points" size={22} color="#F59E0B" />
            </View>
            <Text style={styles.statValue}>{earningPoints}</Text>
            <Text style={styles.statLabel}>Points</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.statCard} activeOpacity={0.9}>
            <View style={[styles.iconCircle, { backgroundColor: '#DBEAFE' }]}>
              <MaterialCommunityIcons name="trophy-variant" size={22} color="#3B82F6" />
            </View>
            <Text style={styles.statValue}>{userRank}</Text>
            <Text style={styles.statLabel}>Rank</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.statCard} activeOpacity={0.9}>
            <View style={[styles.iconCircle, { backgroundColor: '#DCFCE7' }]}>
              <MaterialCommunityIcons name="account-group" size={22} color="#10B981" />
            </View>
            <Text style={styles.statValue}>{totalUsers}</Text>
            <Text style={styles.statLabel}>Students</Text>
          </TouchableOpacity>
        </View>

        {/* 🎯 QUICK ACTIONS */}
        <View style={styles.sectionWrap}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickRow}>
            <TouchableOpacity
              style={styles.quickItem}
              onPress={() => router.push('/classes')}
              activeOpacity={0.85}
            >
              <LinearGradient
                colors={['#6366F1', '#8B5CF6']}
                style={styles.quickIconBg}
              >
                <MaterialCommunityIcons name="book-open-page-variant" size={24} color="#fff" />
              </LinearGradient>
              <Text style={styles.quickLabel}>Courses</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.quickItem}
              onPress={() => router.push('/classes')}
              activeOpacity={0.85}
            >
              <LinearGradient
                colors={['#F59E0B', '#F97316']}
                style={styles.quickIconBg}
              >
                <MaterialCommunityIcons name="clipboard-text-outline" size={24} color="#fff" />
              </LinearGradient>
              <Text style={styles.quickLabel}>Tests</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.quickItem}
              onPress={() => router.push('/TopScorersPage')}
              activeOpacity={0.85}
            >
              <LinearGradient
                colors={['#10B981', '#059669']}
                style={styles.quickIconBg}
              >
                <MaterialCommunityIcons name="podium" size={24} color="#fff" />
              </LinearGradient>
              <Text style={styles.quickLabel}>Ranking</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.quickItem}
              onPress={() => router.push('/payment/billing')}
              activeOpacity={0.85}
            >
              <LinearGradient
                colors={['#EC4899', '#F43F5E']}
                style={styles.quickIconBg}
              >
                <MaterialCommunityIcons name="crown" size={24} color="#fff" />
              </LinearGradient>
              <Text style={styles.quickLabel}>Premium</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 📦 EXISTING COMPONENTS — same order */}
{/* 📦 EXISTING COMPONENTS — Top Students between Banner & FeaturedCourse */}
<Banner />
<PopularCourse />
<FeaturedCourse onPressClass={(item) => router.push('/classes')} />
      </ScrollView>

      {/* 🔘 FAB */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push('/classes')}
        activeOpacity={0.9}
      >
        <LinearGradient
          colors={['#7C3AED', '#4F46E5']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.fabInner}
        >
          <MaterialCommunityIcons name="lightning-bolt" size={22} color="#fff" />
          <Text style={styles.fabText}>Start Test</Text>
        </LinearGradient>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  // 🔵 HEADER
  headerGradient: {
    paddingTop: height * 0.02,
    paddingBottom: 70,
    paddingHorizontal: width * 0.05,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    overflow: 'hidden',
    position: 'relative',
  },
  headerCircle1: {
    position: 'absolute',
    top: -80,
    right: -60,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  headerCircle2: {
    position: 'absolute',
    bottom: -100,
    left: -40,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  topContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarRing: {
    padding: 3,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  profileImage: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#fff',
  },
  avatarFallback: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#EEF2FF',
  },
  avatarInitial: {
    fontSize: 22,
    fontFamily: 'roboto-bold',
    color: '#4F46E5',
  },
  middleContainer: {
    flex: 1,
    marginLeft: 12,
  },
  greetingText: {
    fontSize: 13,
    fontFamily: 'roboto',
    color: 'rgba(255,255,255,0.85)',
    marginBottom: 2,
  },
  userNameText: {
    fontFamily: 'roboto-bold',
    fontSize: 20,
    color: '#fff',
  },
  bellButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
    position: 'relative',
  },
  bellDot: {
    position: 'absolute',
    top: 10,
    right: 11,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#F43F5E',
    borderWidth: 1.5,
    borderColor: '#fff',
  },

  // 👑 PREMIUM
  premiumBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius: 16,
    padding: 12,
    marginTop: 18,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
  },
  crownCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.95)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  premiumTitle: {
    fontSize: 14,
    fontFamily: 'roboto-bold',
    color: '#fff',
  },
  premiumSub: {
    fontSize: 11,
    fontFamily: 'roboto',
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },

  // 📊 STATS
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: width * 0.05,
    marginTop: -45,
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 8,
    alignItems: 'center',
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 18,
    fontFamily: 'roboto-bold',
    color: '#1E293B',
  },
  statLabel: {
    fontSize: 11,
    fontFamily: 'roboto',
    color: '#94A3B8',
    marginTop: 2,
  },

  // 🎯 QUICK ACTIONS
  sectionWrap: {
    marginTop: 28,
    paddingHorizontal: width * 0.05,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'roboto-bold',
    color: '#1E293B',
    marginBottom: 14,
  },
  quickRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickItem: {
    alignItems: 'center',
    width: '23%',
  },
  quickIconBg: {
    width: 56,
    height: 56,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  quickLabel: {
    fontSize: 12,
    fontFamily: 'roboto-medium',
    color: '#475569',
    marginTop: 8,
  },

  // 🔘 FAB
  fab: {
    position: 'absolute',
    bottom: 22,
    right: 18,
    borderRadius: 30,
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  fabInner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 30,
  },
  fabText: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'roboto-bold',
    marginLeft: 6,
  },
});