import { Ionicons } from "@expo/vector-icons";
import { useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CapacitorSymbol } from "@/components/capacitor-symbol";
import { palette } from "@/components/palette";
import { convertCapacitance, decodeCapacitorMarking, formatNumber, UNIT_FACTORS } from "@/lib/capacitors";

const units = Object.keys(UNIT_FACTORS);
type ToolMode = "convert" | "decode";

function UnitChooser({ value, onChange, label }: { value: string; onChange: (unit: string) => void; label: string }) {
  return (
    <View style={styles.unitGroup}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.unitRow}>
        {units.map((unit) => {
          const active = unit === value;
          return <Pressable key={unit} onPress={() => onChange(unit)} style={[styles.unitChip, active && styles.unitChipActive]} accessibilityRole="button"><Text style={[styles.unitText, active && styles.unitTextActive]}>{unit}</Text></Pressable>;
        })}
      </ScrollView>
    </View>
  );
}

export default function ToolsScreen() {
  const [mode, setMode] = useState<ToolMode>("convert");
  const [value, setValue] = useState("1");
  const [from, setFrom] = useState("µF");
  const [to, setTo] = useState("nF");
  const [marking, setMarking] = useState("104K");

  const numericValue = useMemo(() => {
    const normalized = value.trim().replace(/,/g, ".").replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit))).replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)));
    if (!normalized || !/^\d*(?:\.\d*)?$/.test(normalized)) return null;
    const number = Number(normalized);
    return Number.isFinite(number) && number >= 0 ? number : null;
  }, [value]);

  const converted = numericValue === null ? null : convertCapacitance(numericValue, from, to);
  const decoded = decodeCapacitorMarking(marking);
  const decodedPrimary = decoded
    ? decoded.picoFarads >= 1_000_000
      ? `${formatNumber(decoded.microFarads, 5)} µF`
      : decoded.picoFarads >= 1_000
        ? `${formatNumber(decoded.picoFarads / 1_000, 5)} nF`
        : `${formatNumber(decoded.picoFarads, 5)} pF`
    : null;

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.eyebrow}>حساب مباشر · بلا اتصال</Text>
        <Text style={styles.title}>أدوات السعة</Text>
        <Text style={styles.intro}>حوّل الوحدات أو اقرأ رمز المكثف قبل القياس والاستبدال.</Text>

        <View style={styles.modeSwitch}>
          <Pressable onPress={() => setMode("convert")} style={[styles.modeButton, mode === "convert" && styles.modeActive]} accessibilityRole="button">
            <Ionicons name="swap-horizontal" size={17} color={mode === "convert" ? palette.white : palette.inkSoft} />
            <Text style={[styles.modeText, mode === "convert" && styles.modeTextActive]}>تحويل الوحدات</Text>
          </Pressable>
          <Pressable onPress={() => setMode("decode")} style={[styles.modeButton, mode === "decode" && styles.modeActive]} accessibilityRole="button">
            <Ionicons name="scan-outline" size={17} color={mode === "decode" ? palette.white : palette.inkSoft} />
            <Text style={[styles.modeText, mode === "decode" && styles.modeTextActive]}>فكّ الرمز</Text>
          </Pressable>
        </View>

        {mode === "convert" ? (
          <View style={styles.toolCard}>
            <View style={styles.cardHeading}>
              <View style={styles.toolGlyph}><CapacitorSymbol color={palette.teal} width={52} height={34} /></View>
              <View style={styles.headingCopy}><Text style={styles.cardTitle}>محول السعة</Text><Text style={styles.cardSub}>من الفاراد إلى البيكوفاراد</Text></View>
            </View>
            <Text style={styles.fieldLabel}>القيمة</Text>
            <View style={styles.inputWrap}>
              <TextInput
                value={value}
                onChangeText={setValue}
                keyboardType="decimal-pad"
                placeholder="أدخل قيمة"
                placeholderTextColor="#96A0A4"
                style={styles.valueInput}
                textAlign="right"
                accessibilityLabel="قيمة السعة للتحويل"
              />
              <Text style={styles.inlineUnit}>{from}</Text>
            </View>
            <UnitChooser value={from} onChange={setFrom} label="من" />
            <View style={styles.arrow}><Ionicons name="arrow-down" size={18} color={palette.teal} /></View>
            <UnitChooser value={to} onChange={setTo} label="إلى" />
            <View style={styles.resultCard}>
              <Text style={styles.resultLabel}>النتيجة</Text>
              <Text style={styles.resultValue}>{converted === null ? "—" : formatNumber(converted, 7)} <Text style={styles.resultUnit}>{to}</Text></Text>
              <Text style={styles.resultHint}>{numericValue === null ? "أدخل رقماً صالحاً للتحويل." : "تم التحويل مباشرة حسب بادئات الوحدات."}</Text>
            </View>
            <Text style={styles.formula}>1 F = 1,000 mF = 1,000,000 µF</Text>
          </View>
        ) : (
          <View style={styles.toolCard}>
            <View style={styles.cardHeading}>
              <View style={[styles.toolGlyph, { backgroundColor: palette.amberPale }]}><Ionicons name="scan-outline" size={24} color={palette.amber} /></View>
              <View style={styles.headingCopy}><Text style={styles.cardTitle}>قارئ الترميز</Text><Text style={styles.cardSub}>مثال: 104K ← 100 nF ±10%</Text></View>
            </View>
            <Text style={styles.fieldLabel}>أدخل 3 أرقام، وحرف السماحية إن وُجد</Text>
            <View style={styles.markInputWrap}>
              <TextInput
                value={marking}
                onChangeText={(next) => setMarking(next.toUpperCase())}
                autoCapitalize="characters"
                autoCorrect={false}
                maxLength={4}
                placeholder="104K"
                placeholderTextColor="#96A0A4"
                style={styles.markInput}
                textAlign="center"
                accessibilityLabel="رمز المكثف"
              />
              <Text style={styles.markHint}>رمز شائع على مكثفات غير قطبية</Text>
            </View>
            {decoded && decodedPrimary ? (
              <View style={styles.decodeResult}>
                <View style={styles.decodeCheck}><Ionicons name="checkmark" size={17} color={palette.white} /></View>
                <Text style={styles.decodedValue}>{decodedPrimary}</Text>
                <Text style={styles.decodeAlt}>≈ {formatNumber(decoded.microFarads, 7)} µF</Text>
                <Text style={styles.decodeCaption}>السعة الاسمية وفق ترميز الأرقام الثلاثة</Text>
                {decoded.tolerance ? <View style={styles.toleranceBadge}><Text style={styles.toleranceText}>السماحية الشائعة: {decoded.tolerance}</Text></View> : null}
                <View style={styles.equation}><Text style={styles.equationText}> {marking.slice(0, 2)} × 10^{marking.slice(2, 3)} pF</Text></View>
              </View>
            ) : (
              <View style={styles.errorBox}><Ionicons name="alert-circle-outline" size={18} color={palette.red} /><Text style={styles.errorText}>أدخل ثلاثة أرقام؛ مثال 104، ويمكن إضافة F أو G أو J أو K أو M للسماحية.</Text></View>
            )}
            <Text style={styles.disclaimer}>حروف السماحية هنا وفق الرموز الشائعة، وقد تختلف العلامات حسب الشركة والمعيار. تحقّق من ورقة البيانات عند الحاجة.</Text>
          </View>
        )}
        <View style={styles.noteCard}>
          <Ionicons name="information-circle-outline" size={19} color={palette.teal} />
          <Text style={styles.noteText}>للمكثف المستقطب، افحص علامة (+) والقطبية على اللوحة قبل اللحام.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.paper },
  content: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 28, gap: 12, maxWidth: 720, width: "100%", alignSelf: "center" },
  eyebrow: { color: palette.teal, fontSize: 12, fontWeight: "800", textAlign: "right" },
  title: { color: palette.ink, fontSize: 27, fontWeight: "800", textAlign: "right", marginTop: -7 },
  intro: { color: palette.muted, textAlign: "right", lineHeight: 21, fontSize: 14, marginTop: -5 },
  modeSwitch: { padding: 4, borderRadius: 15, backgroundColor: "#EAEAE3", flexDirection: "row-reverse", gap: 4, marginTop: 5 },
  modeButton: { flex: 1, minHeight: 43, borderRadius: 12, flexDirection: "row-reverse", justifyContent: "center", alignItems: "center", gap: 7 },
  modeActive: { backgroundColor: palette.ink },
  modeText: { color: palette.inkSoft, fontSize: 13, fontWeight: "800" },
  modeTextActive: { color: palette.white },
  toolCard: { padding: 16, backgroundColor: palette.white, borderRadius: 20, borderWidth: 1, borderColor: palette.border, gap: 13 },
  cardHeading: { flexDirection: "row-reverse", alignItems: "center", gap: 11, marginBottom: 2 },
  toolGlyph: { width: 48, height: 48, borderRadius: 15, alignItems: "center", justifyContent: "center", backgroundColor: palette.tealPale },
  headingCopy: { flex: 1, gap: 3 },
  cardTitle: { color: palette.ink, fontSize: 17, fontWeight: "800", textAlign: "right" },
  cardSub: { color: palette.muted, fontSize: 12, textAlign: "right" },
  fieldLabel: { color: palette.inkSoft, fontSize: 12, fontWeight: "800", textAlign: "right" },
  inputWrap: { minHeight: 55, borderRadius: 14, borderWidth: 1, borderColor: palette.border, backgroundColor: "#FBFBF8", flexDirection: "row-reverse", alignItems: "center", paddingHorizontal: 13 },
  valueInput: { flex: 1, color: palette.ink, paddingVertical: 12, fontSize: 19, fontWeight: "700", writingDirection: "ltr" },
  inlineUnit: { color: palette.tealDark, fontSize: 17, fontWeight: "800", paddingHorizontal: 9 },
  unitGroup: { gap: 7 },
  unitRow: { flexDirection: "row", gap: 8, paddingVertical: 1 },
  unitChip: { minWidth: 55, minHeight: 36, paddingHorizontal: 11, alignItems: "center", justifyContent: "center", borderRadius: 11, borderWidth: 1, borderColor: palette.border, backgroundColor: palette.white },
  unitChipActive: { backgroundColor: palette.tealPale, borderColor: "#BBD7CC" },
  unitText: { color: palette.inkSoft, fontSize: 13, fontWeight: "700" },
  unitTextActive: { color: palette.tealDark, fontWeight: "900" },
  arrow: { alignItems: "center", marginVertical: -7 },
  resultCard: { padding: 15, borderRadius: 15, backgroundColor: palette.navy, gap: 4 },
  resultLabel: { color: "#ADC7C5", textAlign: "right", fontSize: 11, fontWeight: "800" },
  resultValue: { color: palette.white, fontSize: 25, textAlign: "right", fontWeight: "800", writingDirection: "ltr" },
  resultUnit: { color: "#A5CEC3", fontSize: 17 },
  resultHint: { color: "#C5D4D5", textAlign: "right", fontSize: 11, marginTop: 1 },
  formula: { color: palette.muted, textAlign: "center", fontSize: 11, lineHeight: 17 },
  markInputWrap: { minHeight: 70, padding: 9, borderRadius: 14, borderWidth: 1, borderColor: palette.border, backgroundColor: "#FBFBF8", alignItems: "center", gap: 0 },
  markInput: { width: "100%", color: palette.ink, paddingVertical: 2, fontSize: 25, fontWeight: "900", letterSpacing: 3, writingDirection: "ltr" },
  markHint: { color: palette.muted, fontSize: 10 },
  decodeResult: { alignItems: "center", borderRadius: 16, backgroundColor: palette.tealPale, padding: 16, gap: 5 },
  decodeCheck: { width: 27, height: 27, borderRadius: 14, backgroundColor: palette.teal, alignItems: "center", justifyContent: "center", marginBottom: 3 },
  decodedValue: { color: palette.ink, fontSize: 26, fontWeight: "900", writingDirection: "ltr" },
  decodeAlt: { color: palette.tealDark, fontSize: 16, fontWeight: "800", writingDirection: "ltr" },
  decodeCaption: { color: palette.inkSoft, fontSize: 11, marginTop: 1 },
  toleranceBadge: { marginTop: 4, borderRadius: 100, backgroundColor: "#FFFFFF", paddingVertical: 6, paddingHorizontal: 11 },
  toleranceText: { color: palette.tealDark, fontSize: 11, fontWeight: "800" },
  equation: { borderTopWidth: 1, borderTopColor: "#CBDED6", width: "100%", marginTop: 5, paddingTop: 9, alignItems: "center" },
  equationText: { color: palette.inkSoft, fontSize: 12, fontWeight: "700", writingDirection: "ltr" },
  errorBox: { flexDirection: "row-reverse", alignItems: "flex-start", gap: 8, padding: 12, borderRadius: 13, backgroundColor: palette.redPale },
  errorText: { color: "#8C4743", flex: 1, textAlign: "right", lineHeight: 18, fontSize: 12 },
  disclaimer: { color: palette.muted, textAlign: "right", fontSize: 11, lineHeight: 17 },
  noteCard: { flexDirection: "row-reverse", alignItems: "flex-start", gap: 8, padding: 12, borderRadius: 14, backgroundColor: palette.tealPale },
  noteText: { color: palette.tealDark, flex: 1, textAlign: "right", fontSize: 12, lineHeight: 18 },
});
