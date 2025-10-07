import React, { useState, useEffect } from "react";
import { StyleSheet, View, Text, Switch, ScrollView, Linking, TouchableOpacity, Alert, Platform } from "react-native";
import { useTheme } from "@/context/theme-context";
import { Moon, Sun, Info, Heart, Share, Bell, Lock, HelpCircle, LogOut, Palette, Volume2, Globe, Gift, Star, Check } from "lucide-react-native";
import Button from "@/components/ui/Button";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Haptics from 'expo-haptics';

// Available app colors
const appColors = [
  { name: "Pink", value: "#FF6B8B" },
  { name: "Teal", value: "#4ECDC4" },
  { name: "Purple", value: "#8B5CF6" },
  { name: "Orange", value: "#F97316" },
  { name: "Blue", value: "#3B82F6" },
];

// Available languages with translations
const languages = [
  { code: "en", name: "English" },
  { code: "hi", name: "हिंदी (Hindi)" },
  { code: "te", name: "తెలుగు (Telugu)" },
  { code: "ta", name: "தமிழ் (Tamil)" },
  { code: "kn", name: "ಕನ್ನಡ (Kannada)" },
];

// Sample translations
const translations = {
  en: {
    settings: "Settings",
    customize: "Customize your app experience",
    darkMode: "Dark Mode",
    darkModeDesc: "Switch between light and dark theme",
    appColor: "App Color",
    appColorDesc: "Customize the app's primary color",
    notifications: "Notifications",
    notificationsDesc: "Receive updates about the ceremony",
    sound: "Sound Effects",
    soundDesc: "Enable sound effects in the app",
    language: "Language",
    languageDesc: "Choose your preferred language",
    share: "Share App",
    shareDesc: "Share this app with family and friends",
    privacy: "Privacy",
    privacyDesc: "Manage your privacy settings",
    giftRegistry: "Gift Registry",
    giftRegistryDesc: "View and manage gift registry",
    help: "Help & Support",
    helpDesc: "Get help with using the app",
    about: "About",
    aboutDesc: "Learn more about this app",
    rate: "Rate Us",
    rateDesc: "If you enjoy using this app, please rate it",
    reset: "Reset App",
    version: "Cradle & Naming Ceremony App v1.0.0",
    madeWith: "Made with ❤️ for Chinna",
    currentlySet: "Currently set to",
  },
  hi: {
    settings: "सेटिंग्स",
    customize: "अपने ऐप अनुभव को अनुकूलित करें",
    darkMode: "डार्क मोड",
    darkModeDesc: "लाइट और डार्क थीम के बीच स्विच करें",
    appColor: "ऐप का रंग",
    appColorDesc: "ऐप के प्राथमिक रंग को अनुकूलित करें",
    notifications: "सूचनाएं",
    notificationsDesc: "समारोह के बारे में अपडेट प्राप्त करें",
    sound: "ध्वनि प्रभाव",
    soundDesc: "ऐप में ध्वनि प्रभाव सक्षम करें",
    language: "भाषा",
    languageDesc: "अपनी पसंदीदा भाषा चुनें",
    share: "ऐप शेयर करें",
    shareDesc: "इस ऐप को परिवार और दोस्तों के साथ साझा करें",
    privacy: "गोपनीयता",
    privacyDesc: "अपनी गोपनीयता सेटिंग्स प्रबंधित करें",
    giftRegistry: "उपहार रजिस्ट्री",
    giftRegistryDesc: "उपहार रजिस्ट्री देखें और प्रबंधित करें",
    help: "सहायता और समर्थन",
    helpDesc: "ऐप का उपयोग करने में मदद प्राप्त करें",
    about: "के बारे में",
    aboutDesc: "इस ऐप के बारे में अधिक जानें",
    rate: "हमें रेट करें",
    rateDesc: "यदि आप इस ऐप का उपयोग करके आनंद लेते हैं, तो कृपया इसे रेट करें",
    reset: "ऐप रीसेट करें",
    version: "पालना और नामकरण समारोह ऐप v1.0.0",
    madeWith: "चिन्ना के लिए ❤️ के साथ बनाया गया",
    currentlySet: "वर्तमान में सेट है",
  },
  te: {
    settings: "సెట్టింగ్‌లు",
    customize: "మీ యాప్ అనుభవాన్ని అనుకూలీకరించండి",
    darkMode: "డార్క్ మోడ్",
    darkModeDesc: "లైట్ మరియు డార్క్ థీమ్ మధ్య మార్చండి",
    appColor: "యాప్ రంగు",
    appColorDesc: "యాప్ ప్రాథమిక రంగును అనుకూలీకరించండి",
    notifications: "నోటిఫికేషన్లు",
    notificationsDesc: "వేడుక గురించి అప్‌డేట్‌లను పొందండి",
    sound: "ధ్వని ప్రభావాలు",
    soundDesc: "యాప్‌లో ధ్వని ప్రభావాలను ప్రారంభించండి",
    language: "భాష",
    languageDesc: "మీ ప్రాధాన్య భాషను ఎంచుకోండి",
    share: "యాప్‌ను షేర్ చేయండి",
    shareDesc: "ఈ యాప్‌ను కుటుంబం మరియు స్నేహితులతో పంచుకోండి",
    privacy: "గోప్యత",
    privacyDesc: "మీ గోప్యతా సెట్టింగ్‌లను నిర్వహించండి",
    giftRegistry: "బహుమతి రిజిస్ట్రీ",
    giftRegistryDesc: "బహుమతి రిజిస్ట్రీని వీక్షించండి మరియు నిర్వహించండి",
    help: "సహాయం & మద్దతు",
    helpDesc: "యాప్‌ని ఉపయోగించడంలో సహాయం పొందండి",
    about: "గురించి",
    aboutDesc: "ఈ యాప్ గురించి మరింత తెలుసుకోండి",
    rate: "మాకు రేటింగ్ ఇవ్వండి",
    rateDesc: "మీరు ఈ యాప్‌ని ఉపయోగించడం ఆనందిస్తే, దయచేసి దానికి రేటింగ్ ఇవ్వండి",
    reset: "యాప్‌ని రీసెట్ చేయండి",
    version: "క్రేడిల్ & నేమింగ్ సెరెమనీ యాప్ v1.0.0",
    madeWith: "చిన్నా కోసం ❤️ తో తయారు చేయబడింది",
    currentlySet: "ప్రస్తుతం సెట్ చేయబడింది",
  },
  ta: {
    settings: "அமைப்புகள்",
    customize: "உங்கள் பயன்பாட்டு அனுபவத்தை தனிப்பயனாக்கவும்",
    darkMode: "டார்க் மோட்",
    darkModeDesc: "லைட் மற்றும் டார்க் தீம் இடையே மாறவும்",
    appColor: "பயன்பாட்டு நிறம்",
    appColorDesc: "பயன்பாட்டின் முதன்மை நிறத்தை தனிப்பயனாக்கவும்",
    notifications: "அறிவிப்புகள்",
    notificationsDesc: "விழா பற்றிய புதுப்பிப்புகளைப் பெறுங்கள்",
    sound: "ஒலி விளைவுகள்",
    soundDesc: "பயன்பாட்டில் ஒலி விளைவுகளை இயக்கவும்",
    language: "மொழி",
    languageDesc: "உங்கள் விருப்பமான மொழியைத் தேர்ந்தெடுக்கவும்",
    share: "பயன்பாட்டைப் பகிரவும்",
    shareDesc: "இந்த பயன்பாட்டை குடும்பம் மற்றும் நண்பர்களுடன் பகிரவும்",
    privacy: "தனியுரிமை",
    privacyDesc: "உங்கள் தனியுரிமை அமைப்புகளை நிர்வகிக்கவும்",
    giftRegistry: "பரிசு பதிவேடு",
    giftRegistryDesc: "பரிசு பதிவேட்டைப் பார்த்து நிர்வகிக்கவும்",
    help: "உதவி & ஆதரவு",
    helpDesc: "பயன்பாட்டைப் பயன்படுத்துவதில் உதவி பெறுங்கள்",
    about: "பற்றி",
    aboutDesc: "இந்த பயன்பாட்டைப் பற்றி மேலும் அறியவும்",
    rate: "எங்களை மதிப்பிடுங்கள்",
    rateDesc: "இந்த பயன்பாட்டைப் பயன்படுத்தி மகிழ்ந்தால், தயவுசெய்து அதை மதிப்பிடுங்கள்",
    reset: "பயன்பாட்டை மீட்டமைக்கவும்",
    version: "தொட்டில் & பெயரிடும் விழா பயன்பாடு v1.0.0",
    madeWith: "சின்னாவுக்காக ❤️ உடன் உருவாக்கப்பட்டது",
    currentlySet: "தற்போது அமைக்கப்பட்டுள்ளது",
  },
  kn: {
    settings: "ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
    customize: "ನಿಮ್ಮ ಅಪ್ಲಿಕೇಶನ್ ಅನುಭವವನ್ನು ಕಸ್ಟಮೈಸ್ ಮಾಡಿ",
    darkMode: "ಡಾರ್ಕ್ ಮೋಡ್",
    darkModeDesc: "ಲೈಟ್ ಮತ್ತು ಡಾರ್ಕ್ ಥೀಮ್ ನಡುವೆ ಬದಲಾಯಿಸಿ",
    appColor: "ಅಪ್ಲಿಕೇಶನ್ ಬಣ್ಣ",
    appColorDesc: "ಅಪ್ಲಿಕೇಶನ್‌ನ ಪ್ರಾಥಮಿಕ ಬಣ್ಣವನ್ನು ಕಸ್ಟಮೈಸ್ ಮಾಡಿ",
    notifications: "ಅಧಿಸೂಚನೆಗಳು",
    notificationsDesc: "ಸಮಾರಂಭದ ಬಗ್ಗೆ ಅಪ್‌ಡೇಟ್‌ಗಳನ್ನು ಪಡೆಯಿರಿ",
    sound: "ಧ್ವನಿ ಪರಿಣಾಮಗಳು",
    soundDesc: "ಅಪ್ಲಿಕೇಶನ್‌ನಲ್ಲಿ ಧ್ವನಿ ಪರಿಣಾಮಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ",
    language: "ಭಾಷೆ",
    languageDesc: "ನಿಮ್ಮ ಆದ್ಯತೆಯ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    share: "ಅಪ್ಲಿಕೇಶನ್ ಹಂಚಿಕೊಳ್ಳಿ",
    shareDesc: "ಈ ಅಪ್ಲಿಕೇಶನ್ ಅನ್ನು ಕುಟುಂಬ ಮತ್ತು ಸ್ನೇಹಿತರೊಂದಿಗೆ ಹಂಚಿಕೊಳ್ಳಿ",
    privacy: "ಗೌಪ್ಯತೆ",
    privacyDesc: "ನಿಮ್ಮ ಗೌಪ್ಯತೆ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ನಿರ್ವಹಿಸಿ",
    giftRegistry: "ಉಡುಗೊರೆ ರಿಜಿಸ್ಟ್ರಿ",
    giftRegistryDesc: "ಉಡುಗೊರೆ ರಿಜಿಸ್ಟ್ರಿಯನ್ನು ವೀಕ್ಷಿಸಿ ಮತ್ತು ನಿರ್ವಹಿಸಿ",
    help: "ಸಹಾಯ & ಬೆಂಬಲ",
    helpDesc: "ಅಪ್ಲಿಕೇಶನ್ ಬಳಸುವುದರಲ್ಲಿ ಸಹಾಯ ಪಡೆಯಿರಿ",
    about: "ಬಗ್ಗೆ",
    aboutDesc: "ಈ ಅಪ್ಲಿಕೇಶನ್ ಬಗ್ಗೆ ಹೆಚ್ಚು ತಿಳಿಯಿರಿ",
    rate: "ನಮಗೆ ರೇಟ್ ಮಾಡಿ",
    rateDesc: "ನೀವು ಈ ಅಪ್ಲಿಕೇಶನ್ ಬಳಸಿ ಆನಂದಿಸಿದರೆ, ದಯವಿಟ್ಟು ಅದಕ್ಕೆ ರೇಟ್ ಮಾಡಿ",
    reset: "ಅಪ್ಲಿಕೇಶನ್ ಮರುಹೊಂದಿಸಿ",
    version: "ತೊಟ್ಟಿಲು & ಹೆಸರಿಸುವ ಸಮಾರಂಭ ಅಪ್ಲಿಕೇಶನ್ v1.0.0",
    madeWith: "ಚಿನ್ನಾಗಾಗಿ ❤️ ನೊಂದಿಗೆ ಮಾಡಲಾಗಿದೆ",
    currentlySet: "ಪ್ರಸ್ತುತ ಹೊಂದಿಸಲಾಗಿದೆ",
  },
};

export default function SettingsScreen() {
  const { colors, theme, setTheme, isDark } = useTheme();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [language, setLanguage] = useState("English");
  const [showLanguageOptions, setShowLanguageOptions] = useState(false);
  const [showColorOptions, setShowColorOptions] = useState(false);
  const [selectedColor, setSelectedColor] = useState(appColors[0].value);
  const [currentLanguageCode, setCurrentLanguageCode] = useState("en");
  const [currentTranslations, setCurrentTranslations] = useState(translations.en);
  
  // Load saved preferences
  useEffect(() => {
    const loadPreferences = async () => {
      try {
        const savedNotifications = await AsyncStorage.getItem("notificationsEnabled");
        if (savedNotifications !== null) {
          setNotificationsEnabled(savedNotifications === "true");
        }
        
        const savedSound = await AsyncStorage.getItem("soundEnabled");
        if (savedSound !== null) {
          setSoundEnabled(savedSound === "true");
        }
        
        const savedLanguage = await AsyncStorage.getItem("language");
        if (savedLanguage !== null) {
          const langObj = languages.find(l => l.code === savedLanguage);
          if (langObj) {
            setLanguage(langObj.name);
            setCurrentLanguageCode(langObj.code);
          }
        }
        
        const savedColor = await AsyncStorage.getItem("appColor");
        if (savedColor !== null) {
          setSelectedColor(savedColor);
        }
      } catch (error) {
        console.error("Failed to load preferences:", error);
      }
    };
    
    loadPreferences();
  }, []);
  
  // Update translations when language changes
  useEffect(() => {
    if (currentLanguageCode in translations) {
      setCurrentTranslations(translations[currentLanguageCode as keyof typeof translations]);
    }
  }, [currentLanguageCode]);
  
  const toggleTheme = async () => {
    const newTheme = isDark ? "light" : "dark";
    setTheme(newTheme);
    
    // Provide haptic feedback
    if (Platform.OS !== 'web') {
      Haptics.selectionAsync();
    }
  };
  
  const toggleNotifications = async () => {
    const newValue = !notificationsEnabled;
    setNotificationsEnabled(newValue);
    
    try {
      await AsyncStorage.setItem("notificationsEnabled", newValue.toString());
      
      // Provide haptic feedback
      if (Platform.OS !== 'web') {
        Haptics.selectionAsync();
      }
    } catch (error) {
      console.error("Failed to save notification preference:", error);
    }
  };
  
  const toggleSound = async () => {
    const newValue = !soundEnabled;
    setSoundEnabled(newValue);
    
    try {
      await AsyncStorage.setItem("soundEnabled", newValue.toString());
      
      // Provide haptic feedback
      if (Platform.OS !== 'web') {
        Haptics.selectionAsync();
      }
    } catch (error) {
      console.error("Failed to save sound preference:", error);
    }
  };
  
  const toggleLanguageOptions = () => {
    setShowLanguageOptions(!showLanguageOptions);
    setShowColorOptions(false);
    
    // Provide haptic feedback
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };
  
  const toggleColorOptions = () => {
    setShowColorOptions(!showColorOptions);
    setShowLanguageOptions(false);
    
    // Provide haptic feedback
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };
  
  const selectLanguage = async (langCode: string, langName: string) => {
    setLanguage(langName);
    setCurrentLanguageCode(langCode);
    setShowLanguageOptions(false);
    
    try {
      await AsyncStorage.setItem("language", langCode);
      
      // Provide haptic feedback
      if (Platform.OS !== 'web') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    } catch (error) {
      console.error("Failed to save language preference:", error);
    }
  };
  
  const selectColor = async (color: string) => {
    setSelectedColor(color);
    setShowColorOptions(false);
    
    try {
      await AsyncStorage.setItem("appColor", color);
      
      // Provide haptic feedback
      if (Platform.OS !== 'web') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    } catch (error) {
      console.error("Failed to save color preference:", error);
    }
  };
  
  const handleShare = async () => {
    try {
      await Linking.openURL(
        "mailto:?subject=Chinna's Cradle Ceremony&body=Join us for Chinna's Cradle and Naming Ceremony!"
      );
      
      // Provide haptic feedback
      if (Platform.OS !== 'web') {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    } catch (error) {
      console.error("Could not open mail app:", error);
    }
  };
  
  const handleResetApp = () => {
    Alert.alert(
      "Reset App",
      "Are you sure you want to reset the app? This will clear all your preferences and data.",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Reset",
          style: "destructive",
          onPress: async () => {
            try {
              await AsyncStorage.clear();
              setNotificationsEnabled(true);
              setSoundEnabled(true);
              setLanguage("English");
              setCurrentLanguageCode("en");
              setSelectedColor(appColors[0].value);
              setTheme("system");
              
              // Provide haptic feedback
              if (Platform.OS !== 'web') {
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
              }
              
              Alert.alert("App Reset", "The app has been reset to default settings.");
            } catch (error) {
              console.error("Failed to reset app:", error);
            }
          }
        }
      ]
    );
  };
  
  const renderSettingItem = (
    icon: React.ReactNode,
    title: string,
    description?: string,
    rightElement?: React.ReactNode,
    onPress?: () => void
  ) => {
    return (
      <TouchableOpacity
        style={[styles.settingItem, { borderColor: colors.border }]}
        onPress={onPress}
        disabled={!onPress}
        activeOpacity={onPress ? 0.7 : 1}
      >
        <View style={styles.settingIconContainer}>{icon}</View>
        <View style={styles.settingContent}>
          <Text style={[styles.settingTitle, { color: colors.text }]}>{title}</Text>
          {description && (
            <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>
              {description}
            </Text>
          )}
        </View>
        {rightElement}
      </TouchableOpacity>
    );
  };
  
  return (
    <ScrollView 
      style={[styles.container, { backgroundColor: colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>{currentTranslations.settings}</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          {currentTranslations.customize}
        </Text>
      </View>
      
      <View style={styles.profileSection}>
        <View style={[styles.profileImageContainer, { backgroundColor: selectedColor + "30" }]}>
          <Text style={[styles.profileInitial, { color: selectedColor }]}>C</Text>
        </View>
        <View style={styles.profileInfo}>
          <Text style={[styles.profileName, { color: colors.text }]}>Chinna's Family</Text>
          <Text style={[styles.profileEmail, { color: colors.textSecondary }]}>family@chinnaceremony.com</Text>
        </View>
        <TouchableOpacity style={[styles.editProfileButton, { borderColor: colors.border }]}>
          <Text style={[styles.editProfileText, { color: selectedColor }]}>Edit</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Appearance</Text>
        
        {renderSettingItem(
          isDark ? <Moon size={22} color={selectedColor} /> : <Sun size={22} color={selectedColor} />,
          currentTranslations.darkMode,
          currentTranslations.darkModeDesc,
          <Switch
            value={isDark}
            onValueChange={toggleTheme}
            trackColor={{ false: "#767577", true: selectedColor + "80" }}
            thumbColor={isDark ? selectedColor : "#f4f3f4"}
          />
        )}
        
        {renderSettingItem(
          <Palette size={22} color={selectedColor} />,
          currentTranslations.appColor,
          currentTranslations.appColorDesc,
          <View style={styles.colorOptions}>
            {appColors.slice(0, 3).map((color) => (
              <TouchableOpacity 
                key={color.value}
                style={[
                  styles.colorOption, 
                  { 
                    backgroundColor: color.value,
                    borderWidth: selectedColor === color.value ? 2 : 0,
                    borderColor: colors.text
                  }
                ]} 
                onPress={() => selectColor(color.value)}
              />
            ))}
          </View>,
          toggleColorOptions
        )}
        
        {showColorOptions && (
          <View style={[styles.expandedOptions, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.expandedOptionsTitle, { color: colors.text }]}>
              Choose App Color
            </Text>
            <View style={styles.colorGrid}>
              {appColors.map((color) => (
                <TouchableOpacity
                  key={color.value}
                  style={[
                    styles.colorGridItem,
                    { 
                      backgroundColor: color.value,
                      borderWidth: selectedColor === color.value ? 2 : 0,
                      borderColor: colors.text
                    }
                  ]}
                  onPress={() => selectColor(color.value)}
                >
                  {selectedColor === color.value && (
                    <Check size={16} color="#FFFFFF" />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </View>
      
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Preferences</Text>
        
        {renderSettingItem(
          <Bell size={22} color={selectedColor} />,
          currentTranslations.notifications,
          currentTranslations.notificationsDesc,
          <Switch
            value={notificationsEnabled}
            onValueChange={toggleNotifications}
            trackColor={{ false: "#767577", true: selectedColor + "80" }}
            thumbColor={notificationsEnabled ? selectedColor : "#f4f3f4"}
          />,
          toggleNotifications
        )}
        
        {renderSettingItem(
          <Volume2 size={22} color={selectedColor} />,
          currentTranslations.sound,
          currentTranslations.soundDesc,
          <Switch
            value={soundEnabled}
            onValueChange={toggleSound}
            trackColor={{ false: "#767577", true: selectedColor + "80" }}
            thumbColor={soundEnabled ? selectedColor : "#f4f3f4"}
          />,
          toggleSound
        )}
        
        {renderSettingItem(
          <Globe size={22} color={selectedColor} />,
          currentTranslations.language,
          `${currentTranslations.currentlySet} ${language}`,
          <Text style={[styles.languageValue, { color: selectedColor }]}>{language}</Text>,
          toggleLanguageOptions
        )}
        
        {showLanguageOptions && (
          <View style={[styles.languageOptions, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {languages.map((lang) => (
              <TouchableOpacity
                key={lang.code}
                style={[
                  styles.languageOption,
                  lang.name === language && { backgroundColor: selectedColor + "20" }
                ]}
                onPress={() => selectLanguage(lang.code, lang.name)}
              >
                <Text style={[
                  styles.languageOptionText,
                  { color: lang.name === language ? selectedColor : colors.text }
                ]}>
                  {lang.name}
                </Text>
                {lang.name === language && <Star size={16} color={selectedColor} />}
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>
      
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>General</Text>
        
        {renderSettingItem(
          <Share size={22} color={selectedColor} />,
          currentTranslations.share,
          currentTranslations.shareDesc,
          null,
          handleShare
        )}
        
        {renderSettingItem(
          <Lock size={22} color={selectedColor} />,
          currentTranslations.privacy,
          currentTranslations.privacyDesc,
          null,
          () => {}
        )}
        
        {renderSettingItem(
          <Gift size={22} color={selectedColor} />,
          currentTranslations.giftRegistry,
          currentTranslations.giftRegistryDesc,
          null,
          () => {}
        )}
      </View>
      
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Support</Text>
        
        {renderSettingItem(
          <HelpCircle size={22} color={selectedColor} />,
          currentTranslations.help,
          currentTranslations.helpDesc,
          null,
          () => {}
        )}
        
        {renderSettingItem(
          <Info size={22} color={selectedColor} />,
          currentTranslations.about,
          currentTranslations.aboutDesc,
          null,
          () => {}
        )}
        
        {renderSettingItem(
          <Heart size={22} color={selectedColor} />,
          currentTranslations.rate,
          currentTranslations.rateDesc,
          null,
          () => {}
        )}
      </View>
      
      <View style={styles.section}>
        <Button
          title={currentTranslations.reset}
          variant="outline"
          onPress={handleResetApp}
          icon={<LogOut size={18} color={colors.error} />}
          style={styles.resetButton}
          textStyle={{ color: colors.error }}
        />
      </View>
      
      <View style={styles.footer}>
        <Text style={[styles.footerText, { color: colors.textSecondary }]}>
          {currentTranslations.version}
        </Text>
        <Text style={[styles.footerText, { color: colors.textSecondary }]}>
          {currentTranslations.madeWith}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "400",
  },
  profileSection: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  profileImageContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  profileInitial: {
    fontSize: 24,
    fontWeight: "700",
  },
  profileInfo: {
    marginLeft: 16,
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    fontWeight: "400",
  },
  editProfileButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
  },
  editProfileText: {
    fontSize: 14,
    fontWeight: "500",
  },
  section: {
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
  },
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  settingIconContainer: {
    width: 40,
    alignItems: "center",
  },
  settingContent: {
    flex: 1,
    marginLeft: 12,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: "500",
  },
  settingDescription: {
    fontSize: 14,
    fontWeight: "400",
    marginTop: 2,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "500",
  },
  colorOptions: {
    flexDirection: "row",
  },
  colorOption: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginLeft: 8,
  },
  expandedOptions: {
    marginTop: 8,
    marginBottom: 16,
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
  },
  expandedOptionsTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 16,
  },
  colorGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  colorGridItem: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginBottom: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  languageValue: {
    fontSize: 14,
    fontWeight: "500",
  },
  languageOptions: {
    marginTop: 8,
    marginBottom: 16,
    borderRadius: 12,
    borderWidth: 1,
    overflow: "hidden",
  },
  languageOption: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  languageOptionText: {
    fontSize: 16,
    fontWeight: "500",
  },
  resetButton: {
    alignSelf: "center",
    width: "100%",
    borderColor: "transparent",
  },
  footer: {
    marginTop: 8,
    marginBottom: 40,
    alignItems: "center",
  },
  footerText: {
    fontSize: 12,
    fontWeight: "400",
    marginBottom: 4,
  },
});