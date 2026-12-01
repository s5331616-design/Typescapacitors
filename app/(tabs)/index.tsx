import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CapacitorSymbol } from "@/components/capacitor-symbol";
import { palette } from "@/components/palette";
import { capacitorKinds } from "@/lib/capacitors";
import { capacitorHeroUri, capacitorIconUri } from "@/lib/media";

export default function HomeScreen() {
  const router = useRouter();
  const heroUri = useMemo(() => capacitorHeroUri(), []);
  const iconUri = useMemo(() => capacitorIconUri(), []);
  const [heroFailed, setHeroFailed] = useState(false);
  const [iconFailed, setIconFailed] = useState(false);

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.brandRow}>
          <View style={styles.brandText}>
            <Text style={styles.brandName}>دليل المكثفات</Text>
            <Text style={styles.brandSub}>مرجع فني في جيبك</Text>
          </View>
          <View style={styles.brandMark}>
            {iconUri && !iconFailed ? <Image source={{ uri: iconUri }} contentFit="cover" onError={() => setIconFailed(true)} style={styles.brandImage} accessibilityLabel="أيقونة دليل المكثفات" /> : <CapacitorSymbol color={palette.white} polarized width={40} height={32} />}
          </View>
        </View>

        <View style={styles.kickerRow}>
          <View style={styles.kickerLine} />
          <Text style={styles.kicker}>دليل ميداني · إصدار 01</Text>
        </View>
        <Text style={styles.heading}>اعرف المكثّف،{ "\n" }واختر بثقة.</Text>
        <Text style={styles.lede}>الأنواع الأساسية، الرموز الشائعة، وأدوات سريعة لفنيّ الإلكترونيات.</Text>

        <View style={styles.heroCard}>
          {heroUri && !heroFailed ? (
            <Image source={{ uri: heroUri }} contentFit="cover" transition={180} onError={() => setHeroFailed(true)} style={styles.heroImage} accessibilityLabel="رسم توضيحي لأنواع من المكثفات الإلكترونية" />
          ) : (
            <View style={styles.heroFallback}>
              <View style={styles.fallbackShapeOne} /><View style={styles.fallbackShapeTwo} /><View style={styles.fallbackShapeThree} />
              <View style={styles.heroSymbol}><CapacitorSymbol color="#CAE0D7" polarized width={115} height={68} /></View>
            </View>
          )}
          <View style={styles.heroCopy}>
            <View style={styles.heroTag}><View style={styles.heroDot} /><Text style={styles.heroTagText}>ورقة العمل</Text></View>
            <Text style={styles.heroTitle}>من شكل القطعة{ "\n" }إلى وظيفتها</Text>
            <Text style={styles.heroSubtitle}>افهم الفرق قبل أن تبدّل.</Text>
          </View>
          <View style={styles.heroIndex}><Text style={styles.heroIndexText}>01 / 03</Text></View>
        </View>

        <View style={styles.statRow}>
          <View style={styles.statItem}><Text style={styles.statNumber}>{String(capacitorKinds.length).padStart(2, "0")}</Text><Text style={styles.statLabel}>أنواع رئيسية</Text></View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}><Text style={styles.statNumber}>03</Text><Text style={styles.statLabel}>وحدات مفيدة</Text></View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}><Text style={styles.statNumber}>01</Text><Text style={styles.statLabel}>خطوة للحساب</Text></View>
        </View>

        <View style={styles.sectionHead}>
          <Text style={styles.sectionTitle}>ابدأ من هنا</Text>
          <Text style={styles.sectionMeta}>وصول سريع</Text>
        </View>
        <View style={styles.actionStack}>
          <Pressable onPress={() => router.navigate("/types")} style={({ pressed }) => [styles.actionCard, pressed && styles.pressed]} accessibilityRole="button" accessibilityLabel="استعراض أنواع المكثفات">
            <View style={[styles.actionIcon, { backgroundColor: palette.tealPale }]}><Ionicons name="hardware-chip-outline" size={21} color={palette.tealDark} /></View>
            <View style={styles.actionCopy}><Text style={styles.actionTitle}>استكشف الأنواع</Text><Text style={styles.actionSub}>القطبي، السيراميك، الفيلم والمزيد</Text></View>
            <Ionicons name="arrow-back" size={18} color={palette.teal} />
          </Pressable>
          <Pressable onPress={() => router.navigate("/tools")} style={({ pressed }) => [styles.actionCard, pressed && styles.pressed]} accessibilityRole="button" accessibilityLabel="تحويل السعة وقراءة رمز المكثف">
            <View style={[styles.actionIcon, { backgroundColor: palette.amberPale }]}><Ionicons name="calculator-outline" size={21} color={palette.amber} /></View>
            <View style={styles.actionCopy}><Text style={styles.actionTitle}>افهم الرقم على القطعة</Text><Text style={styles.actionSub}>مثال: 104 يعني 100 نانوفاراد</Text></View>
            <Ionicons name="arrow-back" size={18} color={palette.teal} />
          </Pressable>
        </View>

        <View style={styles.tipCard}>
          <View style={styles.tipIcon}><Ionicons name="flash" size={15} color={palette.amber} /></View>
          <Text style={styles.tipText}>تذكير الورشة: فرّغ المكثف بأمان قبل القياس.</Text>
        </View>
        <Text style={styles.footer}>بيانات تعريفية عامة · راجع ورقة المصنع للتطبيق الدقيق</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.paper },
  content: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 22, gap: 13, maxWidth: 720, width: "100%", alignSelf: "center" },
  brandRow: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between", marginBottom: 3 },
  brandText: { gap: 1 },
  brandName: { color: palette.ink, fontWeight: "900", fontSize: 15, textAlign: "right" },
  brandSub: { color: palette.muted, fontSize: 10, textAlign: "right" },
  brandMark: { width: 45, height: 42, borderRadius: 14, overflow: "hidden", backgroundColor: palette.teal, alignItems: "center", justifyContent: "center" },
  brandImage: { width: 45, height: 42 },
  kickerRow: { flexDirection: "row-reverse", gap: 8, alignItems: "center", marginTop: 7 },
  kickerLine: { width: 24, height: 2, borderRadius: 2, backgroundColor: palette.amber },
  kicker: { color: palette.tealDark, fontSize: 11, fontWeight: "800", textAlign: "right" },
  heading: { color: palette.ink, fontSize: 31, lineHeight: 38, fontWeight: "900", textAlign: "right", letterSpacing: -0.5 },
  lede: { color: palette.muted, textAlign: "right", fontSize: 13, lineHeight: 20, marginTop: -6 },
  heroCard: { overflow: "hidden", borderRadius: 20, backgroundColor: palette.navy, minHeight: 178, flexDirection: "row-reverse", alignItems: "stretch", marginTop: 1 },
  heroImage: { width: "53%", minHeight: 178, backgroundColor: "#EAE5D9" },
  heroFallback: { width: "53%", minHeight: 178, position: "relative", overflow: "hidden", backgroundColor: "#23414B", alignItems: "center", justifyContent: "center" },
  fallbackShapeOne: { position: "absolute", width: 56, height: 86, borderRadius: 15, left: 19, top: 39, backgroundColor: "#C5AD77", transform: [{ rotate: "-10deg" }] },
  fallbackShapeTwo: { position: "absolute", width: 41, height: 58, borderRadius: 7, left: 91, top: 65, backgroundColor: "#E4D089", transform: [{ rotate: "6deg" }] },
  fallbackShapeThree: { position: "absolute", width: 36, height: 40, borderRadius: 19, left: 150, top: 53, backgroundColor: "#B79B7A", transform: [{ rotate: "8deg" }] },
  heroSymbol: { position: "absolute", right: 9, bottom: 8 },
  heroCopy: { flex: 1, paddingVertical: 17, paddingHorizontal: 13, alignItems: "flex-end", justifyContent: "center", gap: 7 },
  heroTag: { flexDirection: "row-reverse", alignItems: "center", gap: 5 },
  heroDot: { height: 6, width: 6, borderRadius: 4, backgroundColor: "#E1B54B" },
  heroTagText: { color: "#AFC6C2", fontSize: 10, fontWeight: "700" },
  heroTitle: { color: palette.white, textAlign: "right", fontSize: 18, lineHeight: 24, fontWeight: "900" },
  heroSubtitle: { color: "#BED0D1", textAlign: "right", fontSize: 11, lineHeight: 17 },
  heroIndex: { position: "absolute", left: 12, bottom: 9 },
  heroIndexText: { color: "#44616A", fontSize: 9, fontWeight: "800", letterSpacing: 1 },
  statRow: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-around", borderBottomWidth: 1, borderBottomColor: palette.border, paddingVertical: 5 },
  statItem: { alignItems: "center", gap: 2 },
  statNumber: { color: palette.ink, fontSize: 18, fontWeight: "900" },
  statLabel: { color: palette.muted, fontSize: 10 },
  statDivider: { width: 1, height: 27, backgroundColor: palette.border },
  sectionHead: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between", marginTop: 2 },
  sectionTitle: { color: palette.ink, fontSize: 16, fontWeight: "900", textAlign: "right" },
  sectionMeta: { color: palette.muted, fontSize: 10, fontWeight: "700" },
  actionStack: { gap: 9 },
  actionCard: { minHeight: 69, paddingHorizontal: 12, paddingVertical: 11, borderRadius: 16, borderWidth: 1, borderColor: palette.border, backgroundColor: palette.white, flexDirection: "row-reverse", alignItems: "center", gap: 10 },
  actionIcon: { width: 40, height: 40, borderRadius: 13, alignItems: "center", justifyContent: "center" },
  actionCopy: { flex: 1, gap: 4 },
  actionTitle: { color: palette.ink, textAlign: "right", fontSize: 13, fontWeight: "800" },
  actionSub: { color: palette.muted, textAlign: "right", fontSize: 10 },
  pressed: { opacity: 0.78, transform: [{ scale: 0.99 }] },
  tipCard: { flexDirection: "row-reverse", alignItems: "center", gap: 8, paddingHorizontal: 12, paddingVertical: 10, borderRadius: 14, backgroundColor: palette.amberPale },
  tipIcon: { width: 23, height: 23, borderRadius: 8, backgroundColor: "#F5E5BD", alignItems: "center", justifyContent: "center" },
  tipText: { flex: 1, color: "#735D2F", textAlign: "right", fontSize: 11, fontWeight: "700" },
  footer: { color: palette.muted, textAlign: "center", fontSize: 10 },
});
