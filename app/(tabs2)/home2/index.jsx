// import {
//   View,
//   Text,
//   StyleSheet,
//   Image,
//   TextInput,
//   SafeAreaView,
//   ScrollView,
//   Dimensions,
//   TouchableOpacity,
//   Animated,
//   Easing,
// } from 'react-native';
// import React, { useEffect, useState, useRef } from 'react';
// import { Feather, FontAwesome, AntDesign } from '@expo/vector-icons';
// import { LinearGradient } from 'expo-linear-gradient';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { COLOR } from '../../../constants/Colors';
// import Banner from '../../../components/home/Banner';
// import PopularCourse from '../../../components/home/PopularCourse';
// import TopMentor from '../../../components/home/TopMentor';
// import FeaturedCourse from '../../../components/home/featuredCourse';
// import Sloka from '../../../components/home/Sloka';
// import ClassBannerPage from '../../../components/home/ClassBannerPage';
// import { router } from 'expo-router';

// const { width, height } = Dimensions.get('window');

// export default function Index() {
//   const [userName, setUserName] = useState({ name: '', points: 0, image: '' });

//   // 🎈 Floating animation (if needed later)
//   const floatAnim = useRef(new Animated.Value(0)).current;

//   useEffect(() => {
//     Animated.loop(
//       Animated.sequence([
//         Animated.timing(floatAnim, {
//           toValue: 1,
//           duration: 1600,
//           easing: Easing.inOut(Easing.ease),
//           useNativeDriver: true,
//         }),
//         Animated.timing(floatAnim, {
//           toValue: 0,
//           duration: 1600,
//           easing: Easing.inOut(Easing.ease),
//           useNativeDriver: true,
//         }),
//       ])
//     ).start();
//   }, []);

//   const translateY = floatAnim.interpolate({
//     inputRange: [0, 1],
//     outputRange: [0, -5],
//   });

//   useEffect(() => {
//     const fetchUserData = async () => {
//       try {
//         const userData = await AsyncStorage.getItem('userData');
//         if (userData) {
//           const parsedData = JSON.parse(userData);
//           console.log(parsedData, 'data');
//           setUserName(parsedData); // Assuming userData has 'name' and 'points' fields
//         }
//       } catch (error) {
//         console.error('Error fetching user data from AsyncStorage:', error);
//       }
//     };

//     fetchUserData();
//   }, []);

//   return (
//     <SafeAreaView style={styles.safeArea}>
//       <ScrollView
//         contentContainerStyle={{ paddingBottom: 100 }}
//         showsVerticalScrollIndicator={false}
//       >
//         {/* 🔵 GRADIENT HEADER */}
//         <LinearGradient
//           colors={['#4F46E5', '#6D28D9', '#7C3AED']}
//           start={{ x: 0, y: 0 }}
//           end={{ x: 1, y: 1 }}
//           style={styles.headerGradient}
//         >
//           {/* 🎨 Decorative Circles (Bade) */}
//           <View style={styles.decorCircle1} />
//           <View style={styles.decorCircle2} />

//           <View style={styles.topContainer}>
//             {/* Profile Image with Ring */}
//             <View style={styles.profileRing}>
//               <Image
//                 source={{
//                   uri:
//                     userName?.image ||
//                     'https://www.icon0.com/free/static2/preview2/stock-photo-little-boy-faces-children-avatar-people-icon-character-cartoon-32990.jpg',
//                 }}
//                 style={styles.profileImage}
//               />
//             </View>

//             {/* Name + Subtitle */}
//             <View style={styles.userNameContainer}>
//               <Text style={styles.userNameText} numberOfLines={1}>
//                 {userName?.name || 'Guest'}
//               </Text>

//               <Text style={styles.userSubtitle} numberOfLines={2}>
//                 Manage your classes and inspire every learner 📚
//               </Text>
//             </View>
//           </View>
//         </LinearGradient>

//         {/* ===== STATS (Commented - as it was) ===== */}
//         {/* <View style={styles.statsContainer}>
//           <View style={styles.earningContainer}>
//             <Image
//               source={{
//                 uri: 'https://img.freepik.com/premium-vector/bitcoin-investing-flat-vector-illustration-banner_128772-693.jpg',
//               }}
//               style={styles.statImage}
//             />

//             <View>
//               <Text style={styles.statText}>
//                 {userName?.points || '0'}
//               </Text>

//               <Text style={styles.statLabel}>
//                 Earning Points
//               </Text>
//             </View>
//           </View>

//           <View style={styles.earningContainer}>
//             <Image
//               source={{
//                 uri: 'https://img.freepik.com/premium-vector/achievement-trophy-flat-vector-illustration-banner_128772-725.jpg',
//               }}
//               style={styles.statImage}
//             />

//             <View>
//               <Text style={styles.statText}>420</Text>

//               <Text style={styles.statLabel}>
//                 Ranks
//               </Text>
//             </View>
//           </View>
//         </View> */}

//         {/* ===== EXISTING COMPONENTS ===== */}
//         <View style={styles.componentsWrap}>
//           <Banner />
//           {/* <Sloka /> */}
//           <PopularCourse />
//           {/* <Banner /> */}
//           <ClassBannerPage />
//           {/* <FeaturedCourse /> */}
//           <TopMentor />
//           {/* <Banner /> */}
//         </View>
//       </ScrollView>

//       {/* 🔘 FLOATING ACTION BUTTON */}
//       <TouchableOpacity
//         style={styles.fab}
//         onPress={() => router.push('/screen/QuestionUpload')}
//         activeOpacity={0.85}
//       >
//         <LinearGradient
//           colors={['#7C3AED', '#4F46E5']}
//           start={{ x: 0, y: 0 }}
//           end={{ x: 1, y: 1 }}
//           style={styles.fabGradient}
//         >
//           <Text style={styles.fabText}>Add Questions</Text>
//           <View style={styles.fabCircle}>
//             <AntDesign name="plus" size={22} color="#7C3AED" />
//           </View>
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

//   // 🔵 GRADIENT HEADER
//   headerGradient: {
//     paddingTop: height * 0.08,
//     paddingBottom: 25,
//     paddingHorizontal: width * 0.05,
//     borderBottomLeftRadius: 24,
//     borderBottomRightRadius: 24,
//     overflow: 'hidden',
//     position: 'relative',
//   },

//   // 🎨 Decorative Circles (Bade kiye)
//   decorCircle1: {
//     position: 'absolute',
//     top: -100,
//     right: -80,
//     width: 260,
//     height: 260,
//     borderRadius: 130,
//     backgroundColor: 'rgba(255,255,255,0.12)',
//   },
//   decorCircle2: {
//     position: 'absolute',
//     bottom: -110,
//     left: -90,
//     width: 230,
//     height: 230,
//     borderRadius: 115,
//     backgroundColor: 'rgba(255,255,255,0.10)',
//   },

//   // Top Row
//   topContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     zIndex: 2,
//   },

//   // Profile Image with Ring
//   profileRing: {
//     width: width * 0.13,
//     height: width * 0.13,
//     borderRadius: width * 0.065,
//     borderWidth: 2,
//     borderColor: 'rgba(255,255,255,0.5)',
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'rgba(255,255,255,0.15)',
//   },
//   profileImage: {
//     width: width * 0.11,
//     height: width * 0.11,
//     borderRadius: width * 0.055,
//     backgroundColor: '#fff',
//   },

//   // Text Container
//   userNameContainer: {
//     flex: 1,
//     marginLeft: width * 0.04,
//   },
//   userNameText: {
//     fontFamily: 'roboto-bold',
//     fontSize: width * 0.05,
//     color: '#fff',
//   },
//   userSubtitle: {
//     fontFamily: 'roboto',
//     fontSize: width * 0.03,
//     color: 'rgba(255,255,255,0.85)',
//     marginTop: 4,
//     lineHeight: 16,
//   },

//   // ===== STATS (Styles kept - as it was) =====
//   statsContainer: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginHorizontal: width * 0.05,
//     padding: 10,
//     backgroundColor: '#fff',
//     borderRadius: 10,
//     marginTop: 20,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowRadius: 10,
//     shadowOpacity: 0.2,
//     marginBottom: 20,
//   },

//   earningContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     width: width * 0.4,
//   },

//   statImage: {
//     width: width * 0.15,
//     height: height * 0.1,
//     resizeMode: 'contain',
//   },

//   statText: {
//     fontFamily: 'roboto-bold',
//     fontSize: width * 0.04,
//   },

//   statLabel: {
//     fontFamily: 'roboto',
//     fontSize: width * 0.035,
//     color: 'grey',
//   },

//   // ===== COMPONENTS WRAPPER =====
//   componentsWrap: {
//     paddingTop: 10,
//   },

//   // 🔘 FLOATING ACTION BUTTON
//   fab: {
//     position: 'absolute',
//     bottom: 20,
//     right: 16,
//     borderRadius: 30,
//     overflow: 'hidden',
//     shadowColor: '#4F46E5',
//     shadowOffset: { width: 0, height: 6 },
//     shadowOpacity: 0.35,
//     shadowRadius: 12,
//     elevation: 8,
//   },
//   fabGradient: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 14,
//     paddingVertical: 8,
//     borderRadius: 30,
//   },
//   fabText: {
//     fontSize: 13,
//     color: '#FFFFFF',
//     fontFamily: 'roboto-bold',
//     marginRight: 10,
//   },
//   fabCircle: {
//     width: 36,
//     height: 36,
//     borderRadius: 18,
//     backgroundColor: '#fff',
//     justifyContent: 'center',
//     alignItems: 'center',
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
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COLOR } from '../../../constants/Colors';
import Banner from '../../../components/home/Banner';
import PopularCourse from '../../../components/home/PopularCourse';
import TopMentor from '../../../components/home/TopMentor';
import ClassBannerPage from '../../../components/home/ClassBannerPage';
import { router } from 'expo-router';

const { width, height } = Dimensions.get('window');

export default function Index() {
  const [userName, setUserName] = useState({ name: '', points: 0, image: '' });

  // ✅ EXISTING LOGIC — UNTOUCHED
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const userData = await AsyncStorage.getItem('userData');
        if (userData) {
          const parsedData = JSON.parse(userData);
          console.log(parsedData, 'data');
          setUserName(parsedData);
        }
      } catch (error) {
        console.error('Error fetching user data from AsyncStorage:', error);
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
        {/* 🔵 GRADIENT HEADER — same colors */}
        <LinearGradient
          colors={['#4F46E5', '#6D28D9', '#7C3AED']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.headerGradient}
        >
          <View style={styles.decorCircle1} />
          <View style={styles.decorCircle2} />

          <View style={styles.topContainer}>
            {/* Avatar with Ring */}
            <View style={styles.profileRing}>
              <Image
                source={{
                  uri:
                    userName?.image ||
                    'https://www.icon0.com/free/static2/preview2/stock-photo-little-boy-faces-children-avatar-people-icon-character-cartoon-32990.jpg',
                }}
                style={styles.profileImage}
              />
            </View>

            {/* Greeting + Name + Subtitle */}
            <View style={styles.userNameContainer}>
              <Text style={styles.greetingText}>{getGreeting()} 👋</Text>
              <Text style={styles.userNameText} numberOfLines={1}>
                {userName?.name || 'Guest'}
              </Text>
              <Text style={styles.userSubtitle} numberOfLines={1}>
                Manage your classes and inspire every learner 📚
              </Text>
            </View>

            {/* Notification Bell */}
            <TouchableOpacity style={styles.bellButton} activeOpacity={0.7}>
              <Ionicons name="notifications-outline" size={22} color="#fff" />
              <View style={styles.bellDot} />
            </TouchableOpacity>
          </View>

          {/* Premium / Action Banner (teacher ke liye "Add Questions" CTA) */}
          <TouchableOpacity
            style={styles.premiumBanner}
            onPress={() => router.push('/screen/QuestionUpload')}
            activeOpacity={0.85}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
              <View style={styles.crownCircle}>
                <MaterialCommunityIcons
                  name="file-upload-outline"
                  size={20}
                  color="#4F46E5"
                />
              </View>
              <View style={{ marginLeft: 10 }}>
                <Text style={styles.premiumTitle}>Add New Questions</Text>
                <Text style={styles.premiumSub}>Upload questions for students</Text>
              </View>
            </View>
            <AntDesign name="arrowright" size={18} color="#fff" />
          </TouchableOpacity>
        </LinearGradient>

        {/* ===== STATS (Commented as before — kept) ===== */}
        {/* <View style={styles.statsContainer}>
          <View style={styles.earningContainer}>
            <Image ... />
            <View>
              <Text style={styles.statText}>{userName?.points || '0'}</Text>
              <Text style={styles.statLabel}>Earning Points</Text>
            </View>
          </View>
          ...
        </View> */}

        {/* 🎯 QUICK ACTIONS (Teacher ke liye) */}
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
              <Text style={styles.quickLabel}>Classes</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.quickItem}
              onPress={() => router.push('/screen/QuestionUpload')}
              activeOpacity={0.85}
            >
              <LinearGradient
                colors={['#F59E0B', '#F97316']}
                style={styles.quickIconBg}
              >
                <MaterialCommunityIcons name="file-upload-outline" size={24} color="#fff" />
              </LinearGradient>
              <Text style={styles.quickLabel}>Add Qs</Text>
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

        {/* ===== EXISTING COMPONENTS — same order ===== */}
        <View style={styles.componentsWrap}>
          {/* <Banner /> */}
                  <TopMentor />
                                {/* <Banner /> */}
                                          <ClassBannerPage />
          <PopularCourse />
          {/* <ClassBannerPage /> */}
              {/* <Banner /> */}
          {/* <TopMentor /> */}
        </View>
      </ScrollView>

      {/* 🔘 FLOATING ACTION BUTTON — same */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push('/screen/QuestionUpload')}
        activeOpacity={0.85}
      >
        <LinearGradient
          colors={['#7C3AED', '#4F46E5']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.fabGradient}
        >
          <Text style={styles.fabText}>Add Questions</Text>
          <View style={styles.fabCircle}>
            <AntDesign name="plus" size={22} color="#7C3AED" />
          </View>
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

  // 🔵 GRADIENT HEADER
  headerGradient: {
    paddingTop: height * 0.05,
    paddingBottom: 70,
    paddingHorizontal: width * 0.05,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    overflow: 'hidden',
    position: 'relative',
  },
  decorCircle1: {
    position: 'absolute',
    top: -100,
    right: -80,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  decorCircle2: {
    position: 'absolute',
    bottom: -110,
    left: -90,
    width: 230,
    height: 230,
    borderRadius: 115,
    backgroundColor: 'rgba(255,255,255,0.10)',
  },
  topContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: 2,
  },
  profileRing: {
    width: 58,
    height: 58,
    borderRadius: 29,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#fff',
  },
  userNameContainer: {
    flex: 1,
    marginLeft: 12,
  },
  greetingText: {
    fontSize: 12,
    fontFamily: 'roboto',
    color: 'rgba(255,255,255,0.85)',
    marginBottom: 2,
  },
  userNameText: {
    fontFamily: 'roboto-bold',
    fontSize: 18,
    color: '#fff',
  },
  userSubtitle: {
    fontFamily: 'roboto',
    fontSize: 11,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },

  // Bell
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

  // Premium / Add Questions banner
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

  // ===== STATS (kept — commented in JSX) =====
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: width * 0.05,
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 10,
    shadowOpacity: 0.2,
    marginBottom: 20,
  },
  earningContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: width * 0.4,
  },
  statImage: {
    width: width * 0.15,
    height: height * 0.1,
    resizeMode: 'contain',
  },
  statText: {
    fontFamily: 'roboto-bold',
    fontSize: width * 0.04,
  },
  statLabel: {
    fontFamily: 'roboto',
    fontSize: width * 0.035,
    color: 'grey',
  },

  // 🎯 QUICK ACTIONS
  sectionWrap: {
    marginTop: 24,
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

  // ===== COMPONENTS WRAPPER =====
  componentsWrap: {
    paddingTop: 10,
  },

  // 🔘 FAB
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 16,
    borderRadius: 30,
    overflow: 'hidden',
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  fabGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 30,
  },
  fabText: {
    fontSize: 13,
    color: '#FFFFFF',
    fontFamily: 'roboto-bold',
    marginRight: 10,
  },
  fabCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
});