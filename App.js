import React, { useRef, useEffect } from 'react';
import {
  ScrollView,
  View,
  Text,
  Image,
  StyleSheet,
  Animated,
  Dimensions,
  TouchableOpacity,
  Linking,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

// ─── Цвета бренда ───────────────────────────────────────
const COLORS = {
  navy: '#0A1628',
  navyMid: '#112040',
  red: '#C8282A',
  redLight: '#E03535',
  white: '#FFFFFF',
  lightGray: '#F5F7FA',
  textGray: '#6B7A99',
  cardBg: '#FFFFFF',
  border: '#E8ECF4',
};

// ─── Данные о компании ───────────────────────────────────
const STATS = [
  { value: '2019', label: 'Год основания' },
  { value: '1200+', label: 'Успешных заявок' },
  { value: '6+', label: 'Стран-партнёров' },
  { value: '3', label: 'Офиса' },
];

const EXPERTISE = [
  {
    icon: 'globe-outline',
    title: 'Международное сотрудничество',
    desc: 'Построение партнёрств с университетами по всему миру',
  },
  {
    icon: 'briefcase-outline',
    title: 'Продажи и консалтинг',
    desc: 'Экспертное руководство для вашего образовательного пути',
  },
  {
    icon: 'people-outline',
    title: 'Успех клиентов',
    desc: 'Обеспечение устойчивой поддержки на протяжении всей учёбы',
  },
  {
    icon: 'megaphone-outline',
    title: 'Медиа и контент',
    desc: 'Создание ценных ресурсов для студентов',
  },
  {
    icon: 'document-text-outline',
    title: 'Переводческие услуги',
    desc: 'Профессиональный перевод и сертификация документов',
  },
  {
    icon: 'card-outline',
    title: 'РВПО / РВП / ВНЖ',
    desc: 'Оформление разрешений на временное проживание и вида на жительство',
  },
];

const PARTNERS = [
  { name: 'Новосибирский государственный университет', country: 'Россия', flag: '🇷🇺' },
  { name: 'Казанский государственный медицинский университет', country: 'Россия', flag: '🇷🇺' },
  { name: 'Гомельский государственный университет им. Франциска Скорины', country: 'Беларусь', flag: '🇧🇾' },
  { name: 'Varna University of Management', country: 'Болгария', flag: '🇧🇬' },
  { name: 'Eastern Mediterranean University', country: 'Кипр', flag: '🇨🇾' },
  { name: 'Universiti Tunku Abdul Rahman', country: 'Малайзия', flag: '🇲🇾' },
];

const TIMELINE = [
  { year: '2019', title: 'Основание', desc: 'Компания Student\'s Life открывает свои двери, чтобы помочь студентам поступить в лучшие университеты мира.' },
  { year: '2022', title: 'Расширение', desc: 'Открытие новых филиалов и выход на рынки новых стран.' },
  { year: '2025', title: '1200+ заявок', desc: 'Более 1200 успешных поступлений — наша главная гордость.' },
];

const VALUES = [
  { icon: 'shield-checkmark-outline', label: 'Доверие' },
  { icon: 'eye-outline', label: 'Прозрачность' },
  { icon: 'leaf-outline', label: 'Устойчивость' },
];

// ─── Анимированная карточка ──────────────────────────────
function FadeInView({ delay = 0, children, style }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(24)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 600,
        delay,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 600,
        delay,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View style={[{ opacity, transform: [{ translateY }] }, style]}>
      {children}
    </Animated.View>
  );
}

// ─── Секция: Заголовок ──────────────────────────────────
function HeroSection() {
  return (
    <LinearGradient colors={[COLORS.navy, COLORS.navyMid, '#1a3060']} style={styles.hero}>
      <FadeInView delay={100}>
        <Image source={require('./assets/logo.png')} style={styles.heroLogo} resizeMode="contain" />
      </FadeInView>
      <FadeInView delay={250}>
        <Text style={styles.heroTitle}>Student's Life</Text>
      </FadeInView>
      <FadeInView delay={400}>
        <Text style={styles.heroSubtitle}>Надёжный проводник в сфере образования</Text>
      </FadeInView>
      <FadeInView delay={550}>
        <View style={styles.heroDivider} />
        <Text style={styles.heroTagline}>Помогаем студентам достичь своих целей по всему миру</Text>
      </FadeInView>
    </LinearGradient>
  );
}

// ─── Секция: Статистика ─────────────────────────────────
function StatsSection() {
  return (
    <FadeInView delay={200} style={styles.statsSection}>
      <View style={styles.statsGrid}>
        {STATS.map((s, i) => (
          <View key={i} style={styles.statCard}>
            <Text style={styles.statValue}>{s.value}</Text>
            <Text style={styles.statLabel}>{s.label}</Text>
          </View>
        ))}
      </View>
    </FadeInView>
  );
}

// ─── Секция: Миссия / Видение / Ценности ────────────────
function MissionSection() {
  return (
    <FadeInView delay={100} style={styles.section}>
      <SectionTitle title="Наша ДНК" />

      <View style={styles.missionCard}>
        <LinearGradient colors={[COLORS.red, COLORS.redLight]} style={styles.missionIconBg}>
          <Ionicons name="rocket-outline" size={26} color="#fff" />
        </LinearGradient>
        <View style={styles.missionText}>
          <Text style={styles.missionTitle}>Миссия</Text>
          <Text style={styles.missionDesc}>Предоставляем будущее, а не просто школу.</Text>
        </View>
      </View>

      <View style={styles.missionCard}>
        <LinearGradient colors={[COLORS.navy, '#1a3060']} style={styles.missionIconBg}>
          <Ionicons name="compass-outline" size={26} color="#fff" />
        </LinearGradient>
        <View style={styles.missionText}>
          <Text style={styles.missionTitle}>Видение</Text>
          <Text style={styles.missionDesc}>Устанавливаем стандарты в глобальном консалтинге.</Text>
        </View>
      </View>

      <View style={styles.valuesRow}>
        {VALUES.map((v, i) => (
          <View key={i} style={styles.valueItem}>
            <View style={styles.valueIconWrap}>
              <Ionicons name={v.icon} size={22} color={COLORS.red} />
            </View>
            <Text style={styles.valueLabel}>{v.label}</Text>
          </View>
        ))}
      </View>
    </FadeInView>
  );
}

// ─── Секция: Хронология ─────────────────────────────────
function TimelineSection() {
  return (
    <FadeInView delay={100} style={[styles.section, { backgroundColor: COLORS.lightGray }]}>
      <SectionTitle title="Наш путь" />
      {TIMELINE.map((item, i) => (
        <View key={i} style={styles.timelineItem}>
          <View style={styles.timelineLeft}>
            <View style={styles.timelineDot} />
            {i < TIMELINE.length - 1 && <View style={styles.timelineLine} />}
          </View>
          <View style={styles.timelineContent}>
            <Text style={styles.timelineYear}>{item.year}</Text>
            <Text style={styles.timelineTitle}>{item.title}</Text>
            <Text style={styles.timelineDesc}>{item.desc}</Text>
          </View>
        </View>
      ))}
    </FadeInView>
  );
}

// ─── Секция: Экспертиза ─────────────────────────────────
function ExpertiseSection() {
  return (
    <FadeInView delay={100} style={styles.section}>
      <SectionTitle title="Наши услуги" />
      {EXPERTISE.map((item, i) => (
        <View key={i} style={styles.expertCard}>
          <View style={styles.expertIconWrap}>
            <Ionicons name={item.icon} size={24} color={COLORS.red} />
          </View>
          <View style={styles.expertText}>
            <Text style={styles.expertTitle}>{item.title}</Text>
            <Text style={styles.expertDesc}>{item.desc}</Text>
          </View>
        </View>
      ))}
    </FadeInView>
  );
}

// ─── Секция: Партнёры ───────────────────────────────────
function PartnersSection() {
  return (
    <FadeInView delay={100} style={[styles.section, { backgroundColor: COLORS.lightGray }]}>
      <SectionTitle title="Наши доверенности" />
      <Text style={styles.partnersSubtitle}>Официальные партнёрства с ведущими университетами</Text>
      {PARTNERS.map((p, i) => (
        <View key={i} style={styles.partnerCard}>
          <Text style={styles.partnerFlag}>{p.flag}</Text>
          <View style={styles.partnerInfo}>
            <Text style={styles.partnerName}>{p.name}</Text>
            <Text style={styles.partnerCountry}>{p.country}</Text>
          </View>
          <View style={styles.partnerBadge}>
            <Ionicons name="checkmark-circle" size={20} color={COLORS.red} />
          </View>
        </View>
      ))}
    </FadeInView>
  );
}

// ─── Секция: Контакты ───────────────────────────────────
function ContactSection() {
  const handleCall = () => Linking.openURL('tel:+99371832749');
  const handleWhatsApp = () => Linking.openURL('https://wa.me/99371832749');
  const handleTelegram = () => Linking.openURL('https://t.me/stud_life_ru');
  const handleWebsite = () => Linking.openURL('https://students-life.ru');

  return (
    <FadeInView delay={100}>
      <LinearGradient colors={[COLORS.navy, '#1a3060']} style={styles.contactSection}>
        <Text style={styles.contactTitle}>Свяжитесь с нами</Text>
        <Text style={styles.contactSub}>Офисы в Туркменистане, Узбекистане и России</Text>

        <View style={styles.contactAddress}>
          <Ionicons name="location-outline" size={18} color={COLORS.red} />
          <Text style={styles.contactAddressText}>
            Туркменабад: Офисное здание снаружи городского парка, 4-й офис слева от главного входа
          </Text>
        </View>
        <View style={styles.contactAddress}>
          <Ionicons name="time-outline" size={18} color={COLORS.red} />
          <Text style={styles.contactAddressText}>Пн–Пт: 9:00–18:00 · Сб: 10:00–14:00</Text>
        </View>

        <View style={styles.contactButtons}>
          <TouchableOpacity style={styles.contactBtn} onPress={handleCall}>
            <Ionicons name="call-outline" size={20} color="#fff" />
            <Text style={styles.contactBtnText}>Позвонить</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.contactBtn, styles.contactBtnWhatsApp]} onPress={handleWhatsApp}>
            <Ionicons name="logo-whatsapp" size={20} color="#fff" />
            <Text style={styles.contactBtnText}>WhatsApp</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.contactButtons}>
          <TouchableOpacity style={[styles.contactBtn, styles.contactBtnTelegram]} onPress={handleTelegram}>
            <Ionicons name="send-outline" size={20} color="#fff" />
            <Text style={styles.contactBtnText}>Telegram</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.contactBtn, styles.contactBtnWeb]} onPress={handleWebsite}>
            <Ionicons name="globe-outline" size={20} color="#fff" />
            <Text style={styles.contactBtnText}>Наш сайт</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </FadeInView>
  );
}

// ─── Вспомогательный заголовок секции ──────────────────
function SectionTitle({ title }) {
  return (
    <View style={styles.sectionTitleWrap}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionTitleLine} />
    </View>
  );
}

// ─── Главный компонент ──────────────────────────────────
export default function App() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.navy }} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.navy} />
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
        bounces={true}
      >
        <HeroSection />
        <StatsSection />
        <MissionSection />
        <TimelineSection />
        <ExpertiseSection />
        <PartnersSection />
        <ContactSection />

        {/* Footer */}
        <View style={styles.footer}>
          <Image source={require('./assets/logo.png')} style={styles.footerLogo} resizeMode="contain" />
          <Text style={styles.footerText}>Student's Life © 2026</Text>
          <Text style={styles.footerSub}>Поднимаемся, поднимая других</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Стили ──────────────────────────────────────────────
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },

  // HERO
  hero: {
    paddingTop: 48,
    paddingBottom: 48,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  heroLogo: {
    width: 90,
    height: 90,
    marginBottom: 16,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: COLORS.white,
    letterSpacing: 1,
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: 15,
    color: COLORS.red,
    fontWeight: '600',
    marginTop: 6,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  heroDivider: {
    width: 48,
    height: 2,
    backgroundColor: COLORS.red,
    marginVertical: 16,
    alignSelf: 'center',
    borderRadius: 2,
  },
  heroTagline: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.70)',
    textAlign: 'center',
    lineHeight: 21,
    maxWidth: 280,
  },

  // STATS
  statsSection: {
    backgroundColor: COLORS.white,
    paddingVertical: 24,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: (width - 48) / 2,
    backgroundColor: COLORS.lightGray,
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.red,
  },
  statLabel: {
    fontSize: 12,
    color: COLORS.textGray,
    marginTop: 4,
    textAlign: 'center',
    fontWeight: '500',
  },

  // SECTIONS
  section: {
    paddingVertical: 32,
    paddingHorizontal: 20,
    backgroundColor: COLORS.white,
  },
  sectionTitleWrap: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.navy,
    marginBottom: 8,
  },
  sectionTitleLine: {
    width: 36,
    height: 3,
    backgroundColor: COLORS.red,
    borderRadius: 2,
  },

  // MISSION
  missionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  missionIconBg: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  missionText: {
    flex: 1,
  },
  missionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.navy,
    marginBottom: 3,
  },
  missionDesc: {
    fontSize: 13,
    color: COLORS.textGray,
    lineHeight: 19,
  },
  valuesRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 12,
  },
  valueItem: {
    alignItems: 'center',
  },
  valueIconWrap: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#FFF0F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  valueLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.navy,
  },

  // TIMELINE
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  timelineLeft: {
    alignItems: 'center',
    marginRight: 16,
    width: 20,
  },
  timelineDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: COLORS.red,
    marginTop: 4,
  },
  timelineLine: {
    flex: 1,
    width: 2,
    backgroundColor: COLORS.border,
    marginTop: 4,
  },
  timelineContent: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  timelineYear: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.red,
    marginBottom: 2,
    letterSpacing: 1,
  },
  timelineTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.navy,
    marginBottom: 4,
  },
  timelineDesc: {
    fontSize: 13,
    color: COLORS.textGray,
    lineHeight: 19,
  },

  // EXPERTISE
  expertCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  expertIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#FFF0F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
    marginTop: 2,
  },
  expertText: {
    flex: 1,
  },
  expertTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.navy,
    marginBottom: 3,
  },
  expertDesc: {
    fontSize: 13,
    color: COLORS.textGray,
    lineHeight: 19,
  },

  // PARTNERS
  partnersSubtitle: {
    fontSize: 13,
    color: COLORS.textGray,
    marginBottom: 16,
  },
  partnerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  partnerFlag: {
    fontSize: 26,
    marginRight: 12,
  },
  partnerInfo: {
    flex: 1,
  },
  partnerName: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.navy,
    lineHeight: 18,
  },
  partnerCountry: {
    fontSize: 12,
    color: COLORS.textGray,
    marginTop: 2,
  },
  partnerBadge: {
    marginLeft: 8,
  },

  // CONTACT
  contactSection: {
    padding: 28,
  },
  contactTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.white,
    marginBottom: 6,
  },
  contactSub: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.60)',
    marginBottom: 20,
  },
  contactAddress: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  contactAddressText: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.80)',
    marginLeft: 8,
    flex: 1,
    lineHeight: 19,
  },
  contactButtons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },
  contactBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.red,
    borderRadius: 12,
    paddingVertical: 13,
    gap: 8,
  },
  contactBtnWhatsApp: {
    backgroundColor: '#25D366',
  },
  contactBtnTelegram: {
    backgroundColor: '#229ED9',
  },
  contactBtnWeb: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  contactBtnText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
  },

  // FOOTER
  footer: {
    alignItems: 'center',
    paddingVertical: 28,
    paddingHorizontal: 20,
    backgroundColor: COLORS.navy,
  },
  footerLogo: {
    width: 48,
    height: 48,
    marginBottom: 10,
  },
  footerText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.white,
  },
  footerSub: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.45)',
    marginTop: 4,
  },
});
