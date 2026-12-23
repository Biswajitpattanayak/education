// // // import { View, Text, StyleSheet, Image, SafeAreaView, ScrollView, Dimensions, TouchableOpacity } from 'react-native';
// // // import React, { useEffect, useState } from 'react';
// // // import { AntDesign } from '@expo/vector-icons';
// // // import { COLOR } from './../../../../constants/Colors';
// // // import Banner from '../../../../components/home/Banner';
// // // import PopularCourse from '../../../../components/home/PopularCourse';
// // // import FeaturedCourse from '../../../../components/home/featuredCourse';
// // // import AsyncStorage from '@react-native-async-storage/async-storage';
// // // import { router } from 'expo-router';
// // // import { fetchUserPoints, fetchUserRank } from '../../../../constants/api/apiHome'; // ✅ CHANGED: fetchUserRank import kiya

// // // const { width, height } = Dimensions.get('window');

// // // export default function Index() {
// // //   const [userName, setUserName] = useState('');
// // //   const [earningPoints, setEarningPoints] = useState(0);
// // //   const [userRank, setUserRank] = useState(0);       // ✅ NEW
// // //   const [totalUsers, setTotalUsers] = useState(0);   // ✅ NEW

// // //   useEffect(() => {
// // //     const fetchUserData = async () => {
// // //       try {
// // //         const userData = await AsyncStorage.getItem('userData');
// // //         if (userData) {
// // //           const parsedData = JSON.parse(userData);
// // //           setUserName(parsedData);
// // //         }

// // //         const totalPoints = await fetchUserPoints();
// // //         setEarningPoints(totalPoints);

// // //         // ✅ NEW: Fetch user rank from API
// // //         const rankData = await fetchUserRank();
// // //         setUserRank(rankData.rank);
// // //         setTotalUsers(rankData.totalUsers);
// // //       } catch (error) {
// // //         // Silent error
// // //       }
// // //     };
// // //     fetchUserData();
// // //   }, []);

// // //   return (
// // //     <SafeAreaView style={{ flex: 1 }}>
// // //       <ScrollView
// // //         contentContainerStyle={{ paddingTop: 40, paddingBottom: 20 }}
// // //         showsVerticalScrollIndicator={false}
// // //       >
// // //         {/* Top Header */}
// // //         <View style={styles.topContainer}>
// // //           <Image
// // //             source={{
// // //               uri: 'https://www.icon0.com/free/static2/preview2/stock-photo-little-boy-faces-children-avatar-people-icon-character-cartoon-32990.jpg',
// // //             }}
// // //             style={styles.profileImage}
// // //           />

// // //           <View style={styles.middleContainer}>
// // //             <Text style={styles.userNameText} numberOfLines={1} ellipsizeMode="tail">
// // //               {userName?.name || 'Guest'}
// // //             </Text>

// // //             <TouchableOpacity
// // //               style={styles.premiumButton}
// // //               onPress={() => router.push('/payment/billing')}
// // //             >
// // //               <Text style={styles.premiumButtonText}>👑 Upgrade Premium</Text>
// // //             </TouchableOpacity>
// // //           </View>

// // //           <View style={styles.rightHeaderContainer} />
// // //         </View>

// // //         {/* Stats */}
// // //         <View style={styles.statsContainer}>
// // //           <View style={styles.earningContainer}>
// // //             <Image
// // //               source={{
// // //                 uri: 'https://img.freepik.com/premium-vector/bitcoin-investing-flat-vector-illustration-banner_128772-693.jpg',
// // //               }}
// // //               style={styles.statImage}
// // //             />
// // //             <View>
// // //               <Text style={styles.statText}>{earningPoints}</Text>
// // //               <Text style={styles.statLabel}>Earning Points</Text>
// // //             </View>
// // //           </View>

// // //           <View style={styles.earningContainer}>
// // //             <Image
// // //               source={{
// // //                 uri: 'https://img.freepik.com/premium-vector/achievement-trophy-flat-vector-illustration-banner_128772-725.jpg',
// // //               }}
// // //               style={styles.statImage}
// // //             />
// // //             <View>
// // //               {/* ✅ CHANGED: hardcoded 420 → dynamic userRank */}
// // //               <Text style={styles.statText}>{userRank}</Text>
// // //               <Text style={styles.statLabel}>Ranks</Text>
// // //             </View>
// // //           </View>
// // //         </View>

// // //         {/* Existing Components */}
// // //         <Banner />
// // //         <PopularCourse />
// // //         <FeaturedCourse />
// // //       </ScrollView>

// // //       {/* Floating Action Button */}
// // //       <TouchableOpacity
// // //         style={styles.fab}
// // //         onPress={() => router.push('/classes')}
// // //         activeOpacity={0.85}
// // //       >
// // //         <View style={styles.fabLabel}>
// // //           <Text style={styles.fabText}>Start Your Test</Text>
// // //         </View>
// // //         <View style={styles.fabCircle}>
// // //           <AntDesign name="plus" size={28} color="#FFF" />
// // //         </View>
// // //       </TouchableOpacity>
// // //     </SafeAreaView>
// // //   );
// // // }

// // // const styles = StyleSheet.create({
// // //   topContainer: {
// // //     flexDirection: 'row',
// // //     alignItems: 'center',
// // //     paddingHorizontal: width * 0.05,
// // //     marginBottom: 3,
// // //     marginTop: 10,
// // //   },
// // //   profileImage: {
// // //     width: width * 0.15,
// // //     height: width * 0.15,
// // //     borderRadius: 50,
// // //     backgroundColor: COLOR.background,
// // //   },
// // //   middleContainer: {
// // //     flex: 1,
// // //     marginLeft: width * 0.03,
// // //     justifyContent: 'center',
// // //   },
// // //   userNameText: {
// // //     fontFamily: 'roboto-bold',
// // //     fontSize: width * 0.045,
// // //     color: '#000',
// // //   },
// // //   premiumButton: {
// // //     backgroundColor: '#7C3AED',
// // //     paddingHorizontal: 14,
// // //     paddingVertical: 5,
// // //     borderRadius: 10,
// // //     alignSelf: 'flex-start',
// // //     marginTop: 8,
// // //   },
// // //   premiumButtonText: {
// // //     color: 'white',
// // //     fontSize: 12,
// // //     fontFamily: 'roboto-bold',
// // //   },
// // //   rightHeaderContainer: {
// // //     flexDirection: 'row',
// // //     alignItems: 'center',
// // //     gap: 10,
// // //     marginLeft: 8,
// // //   },
// // //   statsContainer: {
// // //     flexDirection: 'row',
// // //     justifyContent: 'space-between',
// // //     marginHorizontal: width * 0.05,
// // //     padding: 10,
// // //     backgroundColor: '#fff',
// // //     borderRadius: 10,
// // //     marginTop: 20,
// // //     shadowColor: '#000',
// // //     shadowOffset: { width: 0, height: 2 },
// // //     shadowRadius: 10,
// // //     shadowOpacity: 0.2,
// // //   },
// // //   earningContainer: {
// // //     flexDirection: 'row',
// // //     alignItems: 'center',
// // //     width: width * 0.4,
// // //   },
// // //   statImage: {
// // //     width: width * 0.15,
// // //     height: height * 0.1,
// // //     resizeMode: 'contain',
// // //   },
// // //   statText: {
// // //     fontFamily: 'roboto-bold',
// // //     fontSize: width * 0.04,
// // //   },
// // //   statLabel: {
// // //     fontFamily: 'roboto',
// // //     fontSize: width * 0.035,
// // //     color: 'grey',
// // //   },
// // //   fab: {
// // //     position: 'absolute',
// // //     bottom: 5,
// // //     right: 8,
// // //     flexDirection: 'row',
// // //     alignItems: 'center',
// // //   },
// // //   fabLabel: {
// // //     backgroundColor: '#7C3AED',
// // //     paddingHorizontal: 14,
// // //     paddingVertical: 8,
// // //     borderRadius: 18,
// // //     marginRight: 4,
// // //   },
// // //   fabCircle: {
// // //     width: 56,
// // //     height: 56,
// // //     borderRadius: 28,
// // //     backgroundColor: '#7C3AED',
// // //     justifyContent: 'center',
// // //     alignItems: 'center',
// // //   },
// // //   fabText: {
// // //     fontSize: 13,
// // //     color: "#FFFFFF",
// // //     fontFamily: 'roboto-bold',
// // //   },
// // // });


// // import {
// //   View,
// //   Text,
// //   StyleSheet,
// //   Image,
// //   SafeAreaView,
// //   ScrollView,
// //   Dimensions,
// //   TouchableOpacity,
// // } from 'react-native';
// // import React, { useEffect, useState } from 'react';
// // import { AntDesign } from '@expo/vector-icons';
// // import { LinearGradient } from 'expo-linear-gradient';
// // import { COLOR } from '../../../../constants/Colors';
// // import Banner from '../../../../components/home/Banner';
// // import PopularCourse from '../../../../components/home/PopularCourse';
// // import FeaturedCourse from '../../../../components/home/featuredCourse';
// // import AsyncStorage from '@react-native-async-storage/async-storage';
// // import { router } from 'expo-router';
// // import {
// //   fetchUserPoints,
// //   fetchUserRank,
// // } from '../../../../constants/api/apiHome';

// // const { width, height } = Dimensions.get('window');

// // export default function Index() {
// //   const [userName, setUserName] = useState('');
// //   const [earningPoints, setEarningPoints] = useState(0);
// //   const [userRank, setUserRank] = useState(0);
// //   const [totalUsers, setTotalUsers] = useState(0);
// //   const [profileImage, setProfileImage] = useState('');

// //   useEffect(() => {
// //     const fetchUserData = async () => {
// //       try {
// //         const userData = await AsyncStorage.getItem('userData');
// //         if (userData) {
// //           const parsedData = JSON.parse(userData);
// //           setUserName(parsedData);
// //           setProfileImage(parsedData?.image || '');
// //         }

// //         const totalPoints = await fetchUserPoints();
// //         setEarningPoints(totalPoints);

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
// //     <SafeAreaView style={{ flex: 1, backgroundColor: '#F8FAFC' }}>
// //       <ScrollView
// //         contentContainerStyle={{ paddingBottom: 100 }}
// //         showsVerticalScrollIndicator={false}
// //       >
// //         {/* 🔵 TOP HEADER (Simple Gradient) */}
// //         <LinearGradient
// //           colors={['#4F46E5', '#7C3AED']}
// //           start={{ x: 0, y: 0 }}
// //           end={{ x: 1, y: 1 }}
// //           style={styles.headerGradient}
// //         >
// //           <View style={styles.topContainer}>
// //             {/* Profile Image */}


// // {profileImage ? (
// //   <Image
// //     source={{ uri: profileImage }}
// //     style={styles.profileImage}
// //   />
// // ) : null}

// //             {/* Greeting + Name + Premium */}
// //             <View style={styles.middleContainer}>
// //               <Text style={styles.userNameText} numberOfLines={1}>
// //                 {userName?.name || 'Guest'}
// //               </Text>

// //               <TouchableOpacity
// //                 style={styles.premiumButton}
// //                 onPress={() => router.push('/payment/billing')}
// //                 activeOpacity={0.85}
// //               >
// //                 <Text style={styles.premiumButtonText}>👑 Upgrade Premium</Text>
// //               </TouchableOpacity>
// //             </View>
// //           </View>
// //         </LinearGradient>

// //         {/* 📊 STATS (Simple White Cards) */}
// //         <View style={styles.statsContainer}>
// //           {/* Points */}
// //           <View style={styles.statCard}>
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

// //           {/* Rank */}
// //           <View style={styles.statCard}>
// //             <Image
// //               source={{
// //                 uri: 'https://img.freepik.com/premium-vector/achievement-trophy-flat-vector-illustration-banner_128772-725.jpg',
// //               }}
// //               style={styles.statImage}
// //             />
// //             <View>
// //               <Text style={styles.statText}>{userRank}</Text>
// //               <Text style={styles.statLabel}>Ranks</Text>
// //             </View>
// //           </View>
// //         </View>

// //         {/* 📦 COMPONENTS */}
// //         <Banner />
// //         <PopularCourse />
// //         <FeaturedCourse />
// //       </ScrollView>

// //       {/* 🔘 FAB (Simple) */}
// //       <TouchableOpacity
// //         style={styles.fab}
// //         onPress={() => router.push('/classes')}
// //         activeOpacity={0.85}
// //       >
// //         <View style={styles.fabLabel}>
// //           <Text style={styles.fabText}>Start Your Test</Text>
// //         </View>
// //         <View style={styles.fabCircle}>
// //           <AntDesign name="plus" size={26} color="#7C3AED" />
// //         </View>
// //       </TouchableOpacity>
// //     </SafeAreaView>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   // 🔵 HEADER
// //   headerGradient: {
// //     paddingTop: height * 0.05,
// //     paddingBottom: 60,
// //     paddingHorizontal: width * 0.05,
// //     borderBottomLeftRadius: 28,
// //     borderBottomRightRadius: 28,
// //   },
// //   topContainer: {
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //   },
// //   profileImage: {
// //     width: width * 0.15,
// //     height: width * 0.15,
// //     borderRadius: width * 0.075,
// //     borderWidth: 2,
// //     borderColor: '#fff',
// //     backgroundColor: '#fff',
// //   },
// //   middleContainer: {
// //     flex: 1,
// //     marginLeft: width * 0.04,
// //     justifyContent: 'center',
// //   },
// //   userNameText: {
// //     fontFamily: 'roboto-bold',
// //     fontSize: width * 0.048,
// //     color: '#fff',
// //   },
// //   premiumButton: {
// //     backgroundColor: 'rgba(255,255,255,0.22)',
// //     paddingHorizontal: 12,
// //     paddingVertical: 5,
// //     borderRadius: 20,
// //     alignSelf: 'flex-start',
// //     marginTop: 8,
// //     borderWidth: 1,
// //     borderColor: 'rgba(255,255,255,0.35)',
// //   },
// //   premiumButtonText: {
// //     color: '#fff',
// //     fontSize: 11,
// //     fontFamily: 'roboto-bold',
// //   },

// //   // 📊 STATS (Simple)
// //   statsContainer: {
// //     flexDirection: 'row',
// //     justifyContent: 'space-between',
// //     marginHorizontal: width * 0.05,
// //     marginTop: -40,
// //     gap: 12,
// //   },
// //   statCard: {
// //     flex: 1,
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     backgroundColor: '#fff',
// //     borderRadius: 14,
// //     padding: 10,
// //     shadowColor: '#000',
// //     shadowOffset: { width: 0, height: 2 },
// //     shadowOpacity: 0.08,
// //     shadowRadius: 6,
// //     elevation: 3,
// //   },
// //   statImage: {
// //     width: 40,
// //     height: 40,
// //     resizeMode: 'contain',
// //     marginRight: 8,
// //   },
// //   statText: {
// //     fontFamily: 'roboto-bold',
// //     fontSize: width * 0.045,
// //     color: '#1E3A8A',
// //   },
// //   statLabel: {
// //     fontFamily: 'roboto',
// //     fontSize: width * 0.028,
// //     color: '#6B7280',
// //     marginTop: 1,
// //   },

// //   // 🔘 FAB (Simple)
// //   fab: {
// //     position: 'absolute',
// //     bottom: 20,
// //     right: 16,
// //     flexDirection: 'row',
// //     alignItems: 'center',
// //     shadowColor: '#7C3AED',
// //     shadowOffset: { width: 0, height: 4 },
// //     shadowOpacity: 0.25,
// //     shadowRadius: 8,
// //     elevation: 6,
// //   },
// //   fabLabel: {
// //     backgroundColor: '#7C3AED',
// //     paddingHorizontal: 14,
// //     paddingVertical: 8,
// //     borderRadius: 20,
// //     marginRight: 6,
// //   },
// //   fabText: {
// //     fontSize: 12,
// //     color: '#FFFFFF',
// //     fontFamily: 'roboto-bold',
// //   },
// //   fabCircle: {
// //     width: 48,
// //     height: 48,
// //     borderRadius: 24,
// //     backgroundColor: '#fff',
// //     justifyContent: 'center',
// //     alignItems: 'center',
// //     borderWidth: 2,
// //     borderColor: '#7C3AED',
// //     textColor: '#7C3AED',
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
//   StatusBar,
// } from 'react-native';
// import React, { useEffect, useState } from 'react';
// import {
//   AntDesign,
//   Ionicons,
//   MaterialCommunityIcons,
// } from '@expo/vector-icons';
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

//   // ✅ EXISTING LOGIC — UNTOUCHED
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

//   const getGreeting = () => {
//     const h = new Date().getHours();
//     if (h < 12) return 'Good Morning';
//     if (h < 17) return 'Good Afternoon';
//     return 'Good Evening';
//   };

//   return (
//     <SafeAreaView style={styles.safeArea}>
//       <StatusBar barStyle="light-content" backgroundColor="#4F46E5" />

//       <ScrollView
//         contentContainerStyle={{ paddingBottom: 100 }}
//         showsVerticalScrollIndicator={false}
//       >
//         {/* 🔵 HEADER */}
//         <LinearGradient
//           colors={['#4F46E5', '#7C3AED']}
//           start={{ x: 0, y: 0 }}
//           end={{ x: 1, y: 1 }}
//           style={styles.headerGradient}
//         >
//           <View style={styles.headerCircle1} />
//           <View style={styles.headerCircle2} />

//           <View style={styles.topContainer}>
//             <View style={styles.avatarRing}>
//               {profileImage ? (
//                 <Image source={{ uri: profileImage }} style={styles.profileImage} />
//               ) : (
//                 <View style={[styles.profileImage, styles.avatarFallback]}>
//                   <Text style={styles.avatarInitial}>
//                     {userName?.name?.charAt(0)?.toUpperCase() || 'G'}
//                   </Text>
//                 </View>
//               )}
//             </View>

//             <View style={styles.middleContainer}>
//               <Text style={styles.greetingText}>{getGreeting()} 👋</Text>
//               <Text style={styles.userNameText} numberOfLines={1}>
//                 {userName?.name || 'Guest'}
//               </Text>
//             </View>

//             <TouchableOpacity style={styles.bellButton} activeOpacity={0.7}>
//               <Ionicons name="notifications-outline" size={22} color="#fff" />
//               <View style={styles.bellDot} />
//             </TouchableOpacity>
//           </View>

//           <TouchableOpacity
//             style={styles.premiumBanner}
//             onPress={() => router.push('/payment/billing')}
//             activeOpacity={0.85}
//           >
//             <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
//               <View style={styles.crownCircle}>
//                 <Text style={{ fontSize: 16 }}>👑</Text>
//               </View>
//               <View style={{ marginLeft: 10 }}>
//                 <Text style={styles.premiumTitle}>Upgrade to Premium</Text>
//                 <Text style={styles.premiumSub}>Unlock all courses & tests</Text>
//               </View>
//             </View>
//             <AntDesign name="arrowright" size={18} color="#fff" />
//           </TouchableOpacity>
//         </LinearGradient>

//         {/* 📊 STATS */}
//         <View style={styles.statsContainer}>
//           <TouchableOpacity style={styles.statCard} activeOpacity={0.9}>
//             <View style={[styles.iconCircle, { backgroundColor: '#FEF3C7' }]}>
//               <MaterialCommunityIcons name="star-four-points" size={22} color="#F59E0B" />
//             </View>
//             <Text style={styles.statValue}>{earningPoints}</Text>
//             <Text style={styles.statLabel}>Points</Text>
//           </TouchableOpacity>

//           <TouchableOpacity style={styles.statCard} activeOpacity={0.9}>
//             <View style={[styles.iconCircle, { backgroundColor: '#DBEAFE' }]}>
//               <MaterialCommunityIcons name="trophy-variant" size={22} color="#3B82F6" />
//             </View>
//             <Text style={styles.statValue}>{userRank}</Text>
//             <Text style={styles.statLabel}>Rank</Text>
//           </TouchableOpacity>

//           <TouchableOpacity style={styles.statCard} activeOpacity={0.9}>
//             <View style={[styles.iconCircle, { backgroundColor: '#DCFCE7' }]}>
//               <MaterialCommunityIcons name="account-group" size={22} color="#10B981" />
//             </View>
//             <Text style={styles.statValue}>{totalUsers}</Text>
//             <Text style={styles.statLabel}>Students</Text>
//           </TouchableOpacity>
//         </View>

//         {/* 🎯 QUICK ACTIONS */}
//         <View style={styles.sectionWrap}>
//           <Text style={styles.sectionTitle}>Quick Actions</Text>
//           <View style={styles.quickRow}>
//             <TouchableOpacity
//               style={styles.quickItem}
//               onPress={() => router.push('/classes')}
//               activeOpacity={0.85}
//             >
//               <LinearGradient
//                 colors={['#6366F1', '#8B5CF6']}
//                 style={styles.quickIconBg}
//               >
//                 <MaterialCommunityIcons name="book-open-page-variant" size={24} color="#fff" />
//               </LinearGradient>
//               <Text style={styles.quickLabel}>Courses</Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={styles.quickItem}
//               onPress={() => router.push('/classes')}
//               activeOpacity={0.85}
//             >
//               <LinearGradient
//                 colors={['#F59E0B', '#F97316']}
//                 style={styles.quickIconBg}
//               >
//                 <MaterialCommunityIcons name="clipboard-text-outline" size={24} color="#fff" />
//               </LinearGradient>
//               <Text style={styles.quickLabel}>Tests</Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={styles.quickItem}
//               onPress={() => router.push('/TopScorersPage')}
//               activeOpacity={0.85}
//             >
//               <LinearGradient
//                 colors={['#10B981', '#059669']}
//                 style={styles.quickIconBg}
//               >
//                 <MaterialCommunityIcons name="podium" size={24} color="#fff" />
//               </LinearGradient>
//               <Text style={styles.quickLabel}>Ranking</Text>
//             </TouchableOpacity>

//             <TouchableOpacity
//               style={styles.quickItem}
//               onPress={() => router.push('/payment/billing')}
//               activeOpacity={0.85}
//             >
//               <LinearGradient
//                 colors={['#EC4899', '#F43F5E']}
//                 style={styles.quickIconBg}
//               >
//                 <MaterialCommunityIcons name="crown" size={24} color="#fff" />
//               </LinearGradient>
//               <Text style={styles.quickLabel}>Premium</Text>
//             </TouchableOpacity>
//           </View>
//         </View>

//         {/* 📦 EXISTING COMPONENTS — same order */}
// {/* 📦 EXISTING COMPONENTS — Top Students between Banner & FeaturedCourse */}
// <Banner />
// <PopularCourse />
// <FeaturedCourse onPressClass={(item) => router.push('/classes')} />
//       </ScrollView>

//       {/* 🔘 FAB */}
//       <TouchableOpacity
//         style={styles.fab}
//         onPress={() => router.push('/classes')}
//         activeOpacity={0.9}
//       >
//         <LinearGradient
//           colors={['#7C3AED', '#4F46E5']}
//           start={{ x: 0, y: 0 }}
//           end={{ x: 1, y: 1 }}
//           style={styles.fabInner}
//         >
//           <MaterialCommunityIcons name="lightning-bolt" size={22} color="#fff" />
//           <Text style={styles.fabText}>Start Test</Text>
//         </LinearGradient>
//       </TouchableOpacity>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: '#F8FAFC',
//   },

//   // 🔵 HEADER
//   headerGradient: {
//     paddingTop: height * 0.02,
//     paddingBottom: 70,
//     paddingHorizontal: width * 0.05,
//     borderBottomLeftRadius: 32,
//     borderBottomRightRadius: 32,
//     overflow: 'hidden',
//     position: 'relative',
//   },
//   headerCircle1: {
//     position: 'absolute',
//     top: -80,
//     right: -60,
//     width: 200,
//     height: 200,
//     borderRadius: 100,
//     backgroundColor: 'rgba(255,255,255,0.08)',
//   },
//   headerCircle2: {
//     position: 'absolute',
//     bottom: -100,
//     left: -40,
//     width: 180,
//     height: 180,
//     borderRadius: 90,
//     backgroundColor: 'rgba(255,255,255,0.06)',
//   },
//   topContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   avatarRing: {
//     padding: 3,
//     borderRadius: 50,
//     backgroundColor: 'rgba(255,255,255,0.25)',
//     borderWidth: 1.5,
//     borderColor: 'rgba(255,255,255,0.5)',
//   },
//   profileImage: {
//     width: 54,
//     height: 54,
//     borderRadius: 27,
//     backgroundColor: '#fff',
//   },
//   avatarFallback: {
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#EEF2FF',
//   },
//   avatarInitial: {
//     fontSize: 22,
//     fontFamily: 'roboto-bold',
//     color: '#4F46E5',
//   },
//   middleContainer: {
//     flex: 1,
//     marginLeft: 12,
//   },
//   greetingText: {
//     fontSize: 13,
//     fontFamily: 'roboto',
//     color: 'rgba(255,255,255,0.85)',
//     marginBottom: 2,
//   },
//   userNameText: {
//     fontFamily: 'roboto-bold',
//     fontSize: 20,
//     color: '#fff',
//   },
//   bellButton: {
//     width: 42,
//     height: 42,
//     borderRadius: 21,
//     backgroundColor: 'rgba(255,255,255,0.15)',
//     justifyContent: 'center',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: 'rgba(255,255,255,0.25)',
//     position: 'relative',
//   },
//   bellDot: {
//     position: 'absolute',
//     top: 10,
//     right: 11,
//     width: 8,
//     height: 8,
//     borderRadius: 4,
//     backgroundColor: '#F43F5E',
//     borderWidth: 1.5,
//     borderColor: '#fff',
//   },

//   // 👑 PREMIUM
//   premiumBanner: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: 'rgba(255,255,255,0.18)',
//     borderRadius: 16,
//     padding: 12,
//     marginTop: 18,
//     borderWidth: 1,
//     borderColor: 'rgba(255,255,255,0.25)',
//   },
//   crownCircle: {
//     width: 38,
//     height: 38,
//     borderRadius: 19,
//     backgroundColor: 'rgba(255,255,255,0.95)',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   premiumTitle: {
//     fontSize: 14,
//     fontFamily: 'roboto-bold',
//     color: '#fff',
//   },
//   premiumSub: {
//     fontSize: 11,
//     fontFamily: 'roboto',
//     color: 'rgba(255,255,255,0.8)',
//     marginTop: 2,
//   },

//   // 📊 STATS
//   statsContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginHorizontal: width * 0.05,
//     marginTop: -45,
//     gap: 10,
//   },
//   statCard: {
//     flex: 1,
//     backgroundColor: '#fff',
//     borderRadius: 18,
//     paddingVertical: 14,
//     paddingHorizontal: 8,
//     alignItems: 'center',
//     shadowColor: '#4F46E5',
//     shadowOffset: { width: 0, height: 6 },
//     shadowOpacity: 0.1,
//     shadowRadius: 12,
//     elevation: 4,
//   },
//   iconCircle: {
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginBottom: 8,
//   },
//   statValue: {
//     fontSize: 18,
//     fontFamily: 'roboto-bold',
//     color: '#1E293B',
//   },
//   statLabel: {
//     fontSize: 11,
//     fontFamily: 'roboto',
//     color: '#94A3B8',
//     marginTop: 2,
//   },

//   // 🎯 QUICK ACTIONS
//   sectionWrap: {
//     marginTop: 28,
//     paddingHorizontal: width * 0.05,
//   },
//   sectionTitle: {
//     fontSize: 18,
//     fontFamily: 'roboto-bold',
//     color: '#1E293B',
//     marginBottom: 14,
//   },
//   quickRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//   },
//   quickItem: {
//     alignItems: 'center',
//     width: '23%',
//   },
//   quickIconBg: {
//     width: 56,
//     height: 56,
//     borderRadius: 18,
//     justifyContent: 'center',
//     alignItems: 'center',
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.15,
//     shadowRadius: 8,
//     elevation: 4,
//   },
//   quickLabel: {
//     fontSize: 12,
//     fontFamily: 'roboto-medium',
//     color: '#475569',
//     marginTop: 8,
//   },

//   // 🔘 FAB
//   fab: {
//     position: 'absolute',
//     bottom: 22,
//     right: 18,
//     borderRadius: 30,
//     shadowColor: '#7C3AED',
//     shadowOffset: { width: 0, height: 6 },
//     shadowOpacity: 0.35,
//     shadowRadius: 12,
//     elevation: 8,
//   },
//   fabInner: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 20,
//     paddingVertical: 14,
//     borderRadius: 30,
//   },
//   fabText: {
//     color: '#fff',
//     fontSize: 14,
//     fontFamily: 'roboto-bold',
//     marginLeft: 6,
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
  Animated,
  Easing,
} from "react-native";
import React, { useEffect, useState, useRef } from "react";
import {
  AntDesign,
  Ionicons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import Svg, { Path } from "react-native-svg";
import { COLOR } from "../../../../constants/Colors";
import Banner from "../../../../components/home/Banner";
import PopularCourse from "../../../../components/home/PopularCourse";
import FeaturedCourse from "../../../../components/home/featuredCourse";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import {
  fetchUserPoints,
  fetchUserRank,
} from "../../../../constants/api/apiHome";

const { width, height } = Dimensions.get("window");

// === HUB GEOMETRY ===
const HUB_H = 260;
const CX = width / 2;
const CY = 128;
const NODE_W = 92;
const NODE_D = 54;
const WAVE_W = width * 1.2;

// 4 nodes — moved farther from center (dx/dy badhaya)
const NODE_DEFS = [
  {
    key: "classes",
    label: "Classes",
    icon: "book-open-page-variant",
    color: "#38BDF8",
    grad: ["#0EA5E9", "#2563EB"],
    dx: -112,
    dy: -68,
    route: "/classes",
  },
  {
    key: "gopremium",
    label: "Go Premium",
    icon: "crown",
    color: "#FBBF24",
    grad: ["#F59E0B", "#EA580C"],
    dx: 112,
    dy: -68,
    route: "/payment/billing",
  },
  {
    key: "ranking",
    label: "Ranking",
    icon: "podium",
    color: "#10B981",
    grad: ["#10B981", "#059669"],
    dx: -112,
    dy: 68,
    route: "/TopScorersPage",
  },
  {
    key: "students",
    label: "Students",
    icon: "account-group",
    color: "#A855F7",
    grad: ["#A855F7", "#7C3AED"],
    dx: 112,
    dy: 68,
    route: "/TopScorersPage",
  },
];

const LINES = NODE_DEFS.map((n) => {
  const L = Math.sqrt(n.dx * n.dx + n.dy * n.dy);
  const angle = (Math.atan2(n.dy, n.dx) * 180) / Math.PI;
  const midX = CX + n.dx / 2;
  const midY = CY + n.dy / 2;
  return {
    ...n,
    L,
    lineStyle: {
      position: "absolute",
      left: midX - L / 2,
      top: midY - 1,
      width: L,
      height: 2,
      borderRadius: 1,
      backgroundColor: n.color,
      transform: [{ rotate: `${angle}deg` }],
    },
  };
});

const QUICK_ACTIONS = [
  {
    key: "classes",
    label: "Classes",
    icon: "book-open-page-variant",
    color: "#2563EB",
    bg: "#DBEAFE",
    route: "/classes",
  },
  {
    key: "premium",
    label: "Go Premium",
    icon: "crown",
    color: "#EA580C",
    bg: "#FFEDD5",
    route: "/payment/billing",
  },
  {
    key: "ranking",
    label: "Ranking",
    icon: "podium",
    color: "#16A34A",
    bg: "#DCFCE7",
    route: "/TopScorersPage",
  },
  {
    key: "students",
    label: "Students",
    icon: "account-group",
    color: "#DB2777",
    bg: "#FCE7F3",
    route: "/TopScorersPage",
  },
];

export default function Index() {
  const [userName, setUserName] = useState("");
  const [earningPoints, setEarningPoints] = useState(0);
  const [userRank, setUserRank] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);
  const [profileImage, setProfileImage] = useState("");

  // === Animations ===
  const ringRot1 = useRef(new Animated.Value(0)).current;
  const ringRot2 = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;
  const lineOp = useRef(new Animated.Value(0.55)).current;
  const rip1 = useRef(new Animated.Value(0)).current;
  const rip2 = useRef(new Animated.Value(0)).current;
  const waveAnim = useRef(new Animated.Value(0)).current;
  const lineAnims = useRef(NODE_DEFS.map(() => new Animated.Value(0))).current;
  const qaAnims = useRef(
    QUICK_ACTIONS.map(() => new Animated.Value(0))
  ).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(ringRot1, {
        toValue: 1,
        duration: 30000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    Animated.loop(
      Animated.timing(ringRot2, {
        toValue: 1,
        duration: 20000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 1400,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1400,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: 1,
          duration: 1700,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 1700,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(lineOp, {
          toValue: 0.9,
          duration: 1300,
          useNativeDriver: true,
        }),
        Animated.timing(lineOp, {
          toValue: 0.3,
          duration: 1300,
          useNativeDriver: true,
        }),
      ])
    ).start();

    const makeRipple = (val, delay) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(val, {
            toValue: 1,
            duration: 2400,
            easing: Easing.out(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(val, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
        ])
      );
    makeRipple(rip1, 0).start();
    makeRipple(rip2, 1200).start();

    lineAnims.forEach((v, i) => {
      Animated.loop(
        Animated.sequence([
          Animated.delay(i * 320),
          Animated.timing(v, {
            toValue: 1,
            duration: 1300,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(v, {
            toValue: 0,
            duration: 0,
            useNativeDriver: true,
          }),
        ])
      ).start();
    });

    // WAVE flow animation (left-right)
    Animated.loop(
      Animated.sequence([
        Animated.timing(waveAnim, {
          toValue: 1,
          duration: 3600,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(waveAnim, {
          toValue: 0,
          duration: 3600,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();

    // QUICK ACTIONS staggered pulse
    qaAnims.forEach((v, i) => {
      Animated.loop(
        Animated.sequence([
          Animated.delay(i * 220),
          Animated.timing(v, {
            toValue: 1,
            duration: 900,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(v, {
            toValue: 0,
            duration: 900,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      ).start();
    });
  }, []);

  const ring1Rot = ringRot1.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });
  const ring2Rot = ringRot2.interpolate({
    inputRange: [0, 1],
    outputRange: ["360deg", "0deg"],
  });
  const floatY = floatAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -4],
  });
  const rip1Scale = rip1.interpolate({
    inputRange: [0, 1],
    outputRange: [0.7, 1.55],
  });
  const rip1Op = rip1.interpolate({
    inputRange: [0, 0.15, 1],
    outputRange: [0, 0.5, 0],
  });
  const rip2Scale = rip2.interpolate({
    inputRange: [0, 1],
    outputRange: [0.7, 1.55],
  });
  const rip2Op = rip2.interpolate({
    inputRange: [0, 0.15, 1],
    outputRange: [0, 0.5, 0],
  });
  const waveTranslate = waveAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-16, 16],
  });

  // ✅ EXISTING LOGIC — UNTOUCHED
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const userData = await AsyncStorage.getItem("userData");
        if (userData) {
          const parsedData = JSON.parse(userData);
          setUserName(parsedData);
          setProfileImage(parsedData?.image || "");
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
    if (h < 12) return "Good Morning";
    if (h < 17) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#1D4ED8" />

      <ScrollView
        contentContainerStyle={{ paddingBottom: 110 }}
        showsVerticalScrollIndicator={false}
      >
        {/* 🌌 HERO */}
        <LinearGradient
          colors={["#2563EB", "#3B5BFD", "#4F46E5", "#6D28D9"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.hero}
        >
          <View style={styles.orbCyanTL} />
          <View style={styles.orbPurpleBL} />
          <View style={styles.orbBlueBR} />
          <View style={styles.orbPinkBR} />

          <View style={[styles.spark, { top: 150, left: 40 }]} />
          <View
            style={[styles.spark, { top: 210, right: 36, width: 5, height: 5 }]}
          />
          <View
            style={[styles.spark, { top: 330, left: 24, width: 3, height: 3 }]}
          />
          <View
            style={[styles.spark, { top: 300, right: 26, width: 3, height: 3 }]}
          />
          <View
            style={[styles.spark, { top: 430, left: 60, width: 5, height: 5 }]}
          />
          <View style={[styles.spark, { top: 415, right: 55 }]} />

          {/* Top bar */}
          <View style={styles.topContainer}>
            <View style={styles.avatarRing}>
              {profileImage ? (
                <Image
                  source={{ uri: profileImage }}
                  style={styles.profileImage}
                />
              ) : (
                <View style={[styles.profileImage, styles.avatarFallback]}>
                  <Text style={styles.avatarInitial}>
                    {userName?.name?.charAt(0)?.toUpperCase() || "G"}
                  </Text>
                </View>
              )}
            </View>
            <View style={styles.middleContainer}>
              <Text style={styles.greetingText} numberOfLines={1}>
                {getGreeting()} · {userName?.name || "Educator"} 👋
              </Text>
              <Text style={styles.subHeaderText}>
                Smart Teaching Command Center
              </Text>
            </View>
            <TouchableOpacity style={styles.bellButton} activeOpacity={0.7}>
              <Ionicons name="notifications-outline" size={21} color="#fff" />
              <View style={styles.bellDot} />
            </TouchableOpacity>
          </View>

          {/* Pill */}
          <View style={styles.pillWrap}>
            <View style={styles.pill}>
              <MaterialCommunityIcons
                name="school-outline"
                size={13}
                color="#7DD3FC"
              />
              <Text style={styles.pillText}>
                India&apos;s AI-Powered Learning Ecosystem
              </Text>
            </View>
          </View>

          {/* Headline */}
          <Text style={styles.heroTitle}>
            One Hub. <Text style={styles.heroTitleAccent}>All Learning.</Text>
          </Text>
          <Text style={styles.heroSubtitle}>
            Connect every pillar of your classroom —{"\n"}real-time, smart, and
            AI-powered.
          </Text>

          {/* CTA */}
          <View style={styles.ctaRow}>
            <TouchableOpacity
              onPress={() => router.push("/classes")}
              activeOpacity={0.85}
              style={styles.ctaWrap}
            >
              <LinearGradient
                colors={["#A5F3FC", "#67E8F9", "#22D3EE"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.ctaPrimary}
              >
                <MaterialCommunityIcons
                  name="book-open-page-variant"
                  size={15}
                  color="#0C4A6E"
                />
                <Text style={styles.ctaPrimaryText}>Classes</Text>
                <AntDesign name="right" size={13} color="#0C4A6E" />
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.ctaGlass}
              onPress={() => router.push("/payment/billing")}
              activeOpacity={0.85}
            >
              <MaterialCommunityIcons name="crown" size={16} color="#FBBF24" />
              <Text style={styles.ctaGlassText}>Go Premium</Text>
              <AntDesign name="right" size={12} color="#E2E8F0" />
            </TouchableOpacity>
          </View>

          {/* 🛸 HUB */}
          <View style={styles.hubWrap}>
            <View style={styles.ellipseBig} />

            {/* circular soft glow behind hub (replaces square elevation shadow) */}
            <View style={styles.hubGlow} />

            <Animated.View
              style={[styles.ring1, { transform: [{ rotate: ring1Rot }] }]}
            >
              <View style={styles.ringDot1} />
            </Animated.View>
            <Animated.View
              style={[styles.ring2, { transform: [{ rotate: ring2Rot }] }]}
            >
              <View style={styles.ringDot2} />
            </Animated.View>
            <Animated.View
              style={[
                styles.ripple,
                { opacity: rip1Op, transform: [{ scale: rip1Scale }] },
              ]}
            />
            <Animated.View
              style={[
                styles.ripple,
                { opacity: rip2Op, transform: [{ scale: rip2Scale }] },
              ]}
            />

            {LINES.map((l, i) => (
              <Animated.View
                key={`line-${l.key}`}
                style={[l.lineStyle, { opacity: lineOp }]}
              >
                <Animated.View
                  style={[
                    styles.travelDot,
                    {
                      backgroundColor: l.color,
                      shadowColor: l.color,
                      transform: [
                        {
                          translateX: lineAnims[i].interpolate({
                            inputRange: [0, 1],
                            outputRange: [0, l.L - 8],
                          }),
                        },
                      ],
                    },
                  ]}
                />
              </Animated.View>
            ))}

            <Animated.View
              style={[
                styles.centerHubWrap,
                { transform: [{ scale: pulseAnim }] },
              ]}
            >
              <LinearGradient
                colors={["#22D3EE", "#3B82F6", "#8B5CF6"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.centerHubBorder}
              >
                <View style={styles.centerHubInner}>
                  <MaterialCommunityIcons
                    name="atom"
                    size={26}
                    color="#38BDF8"
                  />
                  <Text style={styles.hubTitle}>EDU HUB</Text>
                  <View style={styles.connectedBadge}>
                    <Text style={styles.connectedText}>● CONNECTED</Text>
                  </View>
                </View>
              </LinearGradient>
            </Animated.View>

            {NODE_DEFS.map((n) => (
              <Animated.View
                key={n.key}
                style={[
                  styles.nodeAbs,
                  {
                    left: CX + n.dx - NODE_W / 2,
                    top: CY + n.dy - NODE_D / 2,
                    transform: [{ translateY: floatY }],
                  },
                ]}
              >
                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={() => router.push(n.route)}
                  style={{ alignItems: "center" }}
                >
                  <LinearGradient
                    colors={n.grad}
                    style={[
                      styles.nodeCircle,
                      { borderColor: n.color, shadowColor: n.color },
                    ]}
                  >
                    <MaterialCommunityIcons
                      name={n.icon}
                      size={22}
                      color="#fff"
                    />
                  </LinearGradient>
                  <View
                    style={[styles.nodePill, { borderColor: n.color + "AA" }]}
                  >
                    <Text style={styles.nodePillText}>{n.label}</Text>
                  </View>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>

          {/* 🌊 BOTTOM WAVE (animated, not cut) */}
          <Animated.View
            pointerEvents="none"
            style={[
              styles.waveContainer,
              { transform: [{ translateX: waveTranslate }] },
            ]}
          >
            <Svg width={WAVE_W} height={52} viewBox={`0 0 ${WAVE_W} 52`}>
              <Path
                d={`M0,26 C ${WAVE_W * 0.25},48 ${WAVE_W * 0.75},4 ${WAVE_W},26 L${WAVE_W},52 L0,52 Z`}
                fill="#F8FAFC"
              />
            </Svg>
          </Animated.View>
        </LinearGradient>

        {/* ===== STATS CARDS (small, colorful, static — no animation) ===== */}
        <View style={styles.statsRow}>
          <LinearGradient
            colors={["#F59E0B", "#F97316", "#EA580C"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.statCardGrad}
          >
            <View style={styles.statIconCircle}>
              <MaterialCommunityIcons
                name="star-four-points"
                size={16}
                color="#fff"
              />
            </View>
            <Text style={styles.statValue}>{earningPoints}</Text>
            <Text style={styles.statLabel}>Points</Text>
          </LinearGradient>

          <LinearGradient
            colors={["#06B6D4", "#3B82F6", "#6366F1"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.statCardGrad}
          >
            <View style={styles.statIconCircle}>
              <MaterialCommunityIcons
                name="trophy-variant"
                size={16}
                color="#fff"
              />
            </View>
            <Text style={styles.statValue}>#{userRank}</Text>
            <Text style={styles.statLabel}>Rank</Text>
          </LinearGradient>

          <LinearGradient
            colors={["#10B981", "#059669", "#047857"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.statCardGrad}
          >
            <View style={styles.statIconCircle}>
              <MaterialCommunityIcons
                name="account-group"
                size={16}
                color="#fff"
              />
            </View>
            <Text style={styles.statValue}>{totalUsers}</Text>
            <Text style={styles.statLabel}>Students</Text>
          </LinearGradient>
        </View>

        {/* ===== PREMIUM BANNER (below stats, no animation) ===== */}
        <TouchableOpacity
          style={styles.premiumBannerWrap}
          onPress={() => router.push("/payment/billing")}
          activeOpacity={0.88}
        >
          <LinearGradient
            colors={["#7C3AED", "#4F46E5", "#2563EB"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.premiumBanner}
          >
            <View style={styles.crownCircle}>
              <Text style={{ fontSize: 17 }}>👑</Text>
            </View>
            <View style={{ marginLeft: 12, flex: 1 }}>
              <Text style={styles.premiumTitle}>Upgrade to Premium</Text>
              <Text style={styles.premiumSub}>
                Unlock all courses, tests & leaderboards
              </Text>
            </View>
            <AntDesign name="arrowright" size={18} color="#fff" />
          </LinearGradient>
        </TouchableOpacity>

        {/* ===== ANIMATED COLORFUL QUICK ACTIONS ===== */}
        <View style={styles.sectionWrap}>
          <View style={styles.sectionHeaderRow}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <LinearGradient
                colors={["#3B82F6", "#8B5CF6"]}
                style={styles.headingAccent}
              />
              <Text style={styles.sectionTitle}>Quick Actions</Text>
            </View>
            <TouchableOpacity
              onPress={() => router.push("/classes")}
              activeOpacity={0.7}
            >
              <Text style={styles.seeAll}>See All ›</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.quickRow}>
            {QUICK_ACTIONS.map((qa, i) => {
              const scale = qaAnims[i].interpolate({
                inputRange: [0, 1],
                outputRange: [1, 1.08],
              });
              return (
                <TouchableOpacity
                  key={qa.key}
                  style={styles.quickItem}
                  onPress={() => router.push(qa.route)}
                  activeOpacity={0.85}
                >
                  <Animated.View
                    style={[
                      styles.quickIconCard,
                      { backgroundColor: qa.bg, transform: [{ scale }] },
                    ]}
                  >
                    <MaterialCommunityIcons
                      name={qa.icon}
                      size={26}
                      color={qa.color}
                    />
                  </Animated.View>
                  <Text style={styles.quickLabel}>{qa.label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* 📦 Existing components */}
        <Banner />
        <PopularCourse />
        <FeaturedCourse onPressClass={(item) => router.push("/classes")} />
      </ScrollView>

      {/* 🔘 FAB → Go Premium */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push("/payment/billing")}
        activeOpacity={0.9}
      >
        <LinearGradient
          colors={["#F59E0B", "#EC4899", "#6366F1"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.fabInner}
        >
          <View style={styles.fabPlusCircle}>
            <MaterialCommunityIcons name="crown" size={16} color="#EA580C" />
          </View>
          <Text style={styles.fabText}>Go Premium</Text>
        </LinearGradient>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F8FAFC" },

  // 🌌 HERO
  hero: {
    paddingTop: height * 0.015,
    paddingBottom: 58,
    paddingHorizontal: 16,
    overflow: "hidden",
    position: "relative",
  },
  orbCyanTL: {
    position: "absolute",
    top: -50,
    left: -60,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "rgba(103,232,249,0.28)",
  },
  orbPurpleBL: {
    position: "absolute",
    bottom: 30,
    left: -80,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: "rgba(168,85,247,0.30)",
  },
  orbBlueBR: {
    position: "absolute",
    bottom: -20,
    right: -70,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "rgba(56,189,248,0.22)",
  },
  orbPinkBR: {
    position: "absolute",
    top: 190,
    right: -40,
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: "rgba(236,72,153,0.20)",
  },
  spark: {
    position: "absolute",
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "rgba(255,255,255,0.75)",
  },

  waveContainer: {
    position: "absolute",
    bottom: 0,
    left: -width * 0.1,
    width: WAVE_W,
    height: 52,
  },

  topContainer: {
    flexDirection: "row",
    alignItems: "center",
    zIndex: 2,
    marginBottom: 12,
  },
  avatarRing: {
    padding: 2.5,
    borderRadius: 50,
    backgroundColor: "rgba(255,255,255,0.22)",
    borderWidth: 2,
    borderColor: "#7DD3FC",
  },
  profileImage: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#fff",
  },
  avatarFallback: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#DBEAFE",
  },
  avatarInitial: { fontSize: 18, fontFamily: "roboto-bold", color: "#2563EB" },
  middleContainer: { flex: 1, marginLeft: 11 },
  greetingText: {
    fontSize: 13.5,
    fontFamily: "roboto-bold",
    color: "#FFFFFF",
    marginBottom: 2,
  },
  subHeaderText: {
    fontSize: 11,
    fontFamily: "roboto",
    color: "rgba(255,255,255,0.82)",
  },
  bellButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.16)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.32)",
    position: "relative",
  },
  bellDot: {
    position: "absolute",
    top: 9,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#F43F5E",
    borderWidth: 1.5,
    borderColor: "#fff",
  },

  pillWrap: { alignItems: "center", marginBottom: 10, zIndex: 2 },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(10,20,60,0.42)",
    borderWidth: 1,
    borderColor: "rgba(125,211,252,0.6)",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  pillText: {
    fontSize: 10.5,
    fontFamily: "roboto-medium",
    color: "#E0F2FE",
    marginLeft: 6,
  },

  heroTitle: {
    fontSize: 27,
    fontFamily: "roboto-bold",
    color: "#FFFFFF",
    textAlign: "center",
    lineHeight: 33,
    zIndex: 2,
    textShadowColor: "rgba(0,0,0,0.18)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  heroTitleAccent: { color: "#67E8F9" },
  heroSubtitle: {
    fontSize: 12,
    fontFamily: "roboto",
    color: "rgba(224,242,254,0.92)",
    textAlign: "center",
    marginTop: 6,
    lineHeight: 17,
    zIndex: 2,
  },

  ctaRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 14,
    gap: 10,
    zIndex: 2,
  },
  ctaWrap: {
    borderRadius: 24,
    shadowColor: "#22D3EE",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 5,
  },
  ctaPrimary: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 24,
  },
  ctaPrimaryText: {
    fontFamily: "roboto-bold",
    fontSize: 13,
    color: "#0C4A6E",
    marginHorizontal: 6,
  },
  ctaGlass: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(10,20,60,0.45)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.5)",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 24,
  },
  ctaGlassText: {
    fontFamily: "roboto-bold",
    fontSize: 12.5,
    color: "#FFFFFF",
    marginHorizontal: 5,
  },

  // 🛸 HUB
  hubWrap: {
    width,
    height: HUB_H,
    marginTop: 8,
    marginHorizontal: -16,
    position: "relative",
    alignSelf: "center",
  },
  ellipseBig: {
    position: "absolute",
    width: 330,
    height: 150,
    borderRadius: 75,
    borderWidth: 1,
    borderColor: "rgba(125,211,252,0.28)",
    borderStyle: "dashed",
    left: CX - 165,
    top: CY - 75,
    transform: [{ rotate: "-6deg" }],
  },
  // ✅ circular glow behind hub — replaces square elevation shadow
  hubGlow: {
    position: "absolute",
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "rgba(56,189,248,0.18)",
    left: CX - 80,
    top: CY - 80,
    zIndex: 4,
  },
  ring1: {
    position: "absolute",
    width: 224,
    height: 224,
    borderRadius: 112,
    borderWidth: 1,
    borderColor: "rgba(125,211,252,0.35)",
    borderStyle: "dashed",
    left: CX - 112,
    top: CY - 112,
  },
  ringDot1: {
    position: "absolute",
    top: -4,
    left: 107.5,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#67E8F9",
    shadowColor: "#67E8F9",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 6,
  },
  ring2: {
    position: "absolute",
    width: 168,
    height: 168,
    borderRadius: 84,
    borderWidth: 1,
    borderColor: "rgba(196,181,253,0.4)",
    borderStyle: "dashed",
    left: CX - 84,
    top: CY - 84,
  },
  ringDot2: {
    position: "absolute",
    top: -3.5,
    left: 80.5,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#C4B5FD",
    shadowColor: "#C4B5FD",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 7,
    elevation: 6,
  },
  ripple: {
    position: "absolute",
    width: 124,
    height: 124,
    borderRadius: 62,
    borderWidth: 1.5,
    borderColor: "rgba(103,232,249,0.6)",
    left: CX - 62,
    top: CY - 62,
  },
  travelDot: {
    position: "absolute",
    top: -3,
    left: 0,
    width: 8,
    height: 8,
    borderRadius: 4,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 5,
  },
  // ✅ elevation REMOVED — no square shadow on Android
  centerHubWrap: {
    position: "absolute",
    left: CX - 60,
    top: CY - 60,
    zIndex: 5,
  },
  centerHubBorder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    padding: 4,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  centerHubInner: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: "#0B2463",
    borderWidth: 1,
    borderColor: "rgba(125,211,252,0.65)",
    justifyContent: "center",
    alignItems: "center",
  },
  hubTitle: {
    fontFamily: "roboto-bold",
    fontSize: 14.5,
    color: "#FFFFFF",
    letterSpacing: 0.6,
    marginTop: 2,
  },
  connectedBadge: {
    marginTop: 5,
    backgroundColor: "#10B981",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  connectedText: {
    fontSize: 7,
    fontFamily: "roboto-bold",
    color: "#FFFFFF",
    letterSpacing: 0.5,
  },
  nodeAbs: {
    position: "absolute",
    width: NODE_W,
    alignItems: "center",
    zIndex: 6,
  },
  nodeCircle: {
    width: NODE_D,
    height: NODE_D,
    borderRadius: NODE_D / 2,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 10,
    elevation: 6,
  },
  nodePill: {
    marginTop: 5,
    backgroundColor: "rgba(8,15,40,0.85)",
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  nodePillText: { fontSize: 9.5, fontFamily: "roboto-bold", color: "#FFFFFF" },

  // ===== QUICK ACTIONS =====
  sectionWrap: { marginTop: 20, paddingHorizontal: 16 },
  sectionHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  headingAccent: { width: 4, height: 20, borderRadius: 2, marginRight: 8 },
  sectionTitle: { fontSize: 20, fontFamily: "roboto-bold", color: "#0F172A" },
  seeAll: { fontSize: 12.5, fontFamily: "roboto-bold", color: "#2563EB" },
  quickRow: { flexDirection: "row", justifyContent: "space-between" },
  quickItem: { alignItems: "center", width: "23%" },
  quickIconCard: {
    width: 66,
    height: 66,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  quickLabel: {
    fontSize: 11.5,
    fontFamily: "roboto-bold",
    color: "#1E293B",
    marginTop: 8,
    textAlign: "center",
  },

  // ===== STATS =====
  statsRow: {
    flexDirection: "row",
    marginHorizontal: 16,
    marginTop: 16,
    gap: 10,
  },
  statCardGrad: {
    flex: 1,
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 6,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.28)",
    shadowColor: "#1E3A8A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  statIconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.22)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 4,
  },
  statValue: { fontSize: 16, fontFamily: "roboto-bold", color: "#FFFFFF" },
  statLabel: {
    fontSize: 10,
    fontFamily: "roboto-medium",
    color: "rgba(255,255,255,0.9)",
    marginTop: 1,
  },

  // ===== PREMIUM BANNER =====
  premiumBannerWrap: {
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 18,
    overflow: "hidden",
    shadowColor: "#4F46E5",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  premiumBanner: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderRadius: 18,
  },
  crownCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.22)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",
  },
  premiumTitle: { fontSize: 14.5, fontFamily: "roboto-bold", color: "#FFFFFF" },
  premiumSub: {
    fontSize: 11,
    fontFamily: "roboto",
    color: "rgba(255,255,255,0.85)",
    marginTop: 2,
  },

  // FAB
  fab: {
    position: "absolute",
    bottom: 22,
    right: 18,
    borderRadius: 30,
    shadowColor: "#EC4899",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45,
    shadowRadius: 12,
    elevation: 8,
  },
  fabInner: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 30,
  },
  fabPlusCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  fabText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontFamily: "roboto-bold",
    paddingRight: 6,
  },
});