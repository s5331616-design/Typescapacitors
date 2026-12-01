import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useMemo, useState } from "react";
import {
  Linking,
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
import { capacitorKinds } from "@/lib/capacitors";
import { capacitorOperationUri, capacitorTypePhotoUri } from "@/lib/media";

type Filter = "الكل" | "مستقطب" | "غير مستقطب";
const filters: Filter[] = ["الكل", "مستقطب", "غير مستقطب"];

function capacitorPhotoNote(kind: string) {
  return kind === "ceramic"
    ? "تُظهر الصورة شريحة MLCC من الخارج؛ شكلها لا يميّز C0G عن X7R. تحقّق من رقم القطعة أو ورقة بياناتها."
    : "صورة فوتوغرافية توضيحية للقطعة منفردة خارج اللوحة؛ قد تختلف الأبعاد والوسوم حسب الشركة.";
}

export default function TypesScreen() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("الكل");
  const [expanded, setExpanded] = useState<string | null>("aluminum");

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return capacitorKinds.filter((item) => {
      const subtypeSearch = item.subtypes?.map((subtype) => `${subtype.name} ${subtype.english} ${subtype.summary} ${subtype.exampleMarking} ${subtype.use}`).join(" ") ?? "";
      const searchable = `${item.name} ${item.english} ${item.short} ${item.description} ${item.workingPrinciple} ${item.modelNote} ${item.identify} ${item.exampleMarking} ${item.use} ${subtypeSearch}`.toLowerCase();
      const matchesQuery = !q || searchable.includes(q);
      const matchesFilter = filter === "الكل" || (filter === "مستقطب" ? item.polarized : !item.polarized);
      return matchesQuery && matchesFilter;
    });
  }, [query, filter]);

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.topLine}>
          <View>
            <Text style={styles.eyebrow}>مرجع سريع · {String(capacitorKinds.length).padStart(2, "0")} عائلات</Text>
            <Text style={styles.title}>أنواع المكثفات</Text>
          </View>
          <View style={styles.counter}><Text style={styles.counterText}>{String(items.length).padStart(2, "0")}</Text></View>
        </View>
        <Text style={styles.intro}>اختر النوع الأقرب للمهمة، ثم راجع المثال وطريقة التعرّف والتنبيه قبل الاستبدال.</Text>

        <View style={styles.searchBox}>
          <Ionicons name="search" size={19} color={palette.muted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="ابحث بالاسم أو الاستخدام أو العلامة"
            placeholderTextColor="#89949A"
            style={styles.searchInput}
            returnKeyType="search"
            textAlign="right"
            accessibilityLabel="ابحث عن نوع مكثف"
          />
          {query ? <Pressable onPress={() => setQuery("")} hitSlop={8}><Ionicons name="close-circle" size={18} color={palette.muted} /></Pressable> : null}
        </View>

        <View style={styles.filters}>
          {filters.map((item) => {
            const selected = filter === item;
            return (
              <Pressable key={item} onPress={() => setFilter(item)} style={[styles.filter, selected && styles.filterActive]} accessibilityRole="button">
                <Text style={[styles.filterText, selected && styles.filterTextActive]}>{item}</Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.cardList}>
          {items.map((item) => {
            const isOpen = expanded === item.id;
            const photoUri = capacitorTypePhotoUri(item.id);
            const operationUri = capacitorOperationUri(item.id);
            return (
              <View key={item.id} style={[styles.card, isOpen && styles.cardOpen]}>
                <Pressable
                  style={styles.cardHead}
                  onPress={() => setExpanded(isOpen ? null : item.id)}
                  accessibilityRole="button"
                  accessibilityState={{ expanded: isOpen }}
                  accessibilityLabel={`${item.name}، ${isOpen ? "إخفاء التفاصيل" : "عرض التفاصيل"}`}
                >
                  <View style={[styles.symbolBox, { backgroundColor: item.background }]}>
                    <CapacitorSymbol color={item.color} polarized={item.polarized} width={72} height={44} />
                  </View>
                  <View style={styles.cardTitles}>
                    <View style={styles.nameRow}>
                      <Text style={styles.cardTitle}>{item.name}</Text>
                      <Ionicons name={isOpen ? "chevron-up" : "chevron-down"} size={17} color={palette.muted} />
                    </View>
                    <Text style={styles.english}>English: {item.english}</Text>
                    <Text style={styles.short}>{item.short}</Text>
                  </View>
                </Pressable>
                <View style={styles.tagRow}>
                  <View style={[styles.polarityDot, { backgroundColor: item.polarized ? palette.amber : palette.teal }]} />
                  <Text style={styles.tagText}>{item.className}</Text>
                  <Text style={styles.dotDivider}>·</Text>
                  <Text style={styles.tagText}>{item.polarized ? "انتبه للقطبية" : "بلا قطبية"}</Text>
                </View>
                {isOpen ? (
                  <View style={styles.details}>
                    <View style={styles.productPhotoBlock}>
                      <View style={styles.visualHeading}>
                        <Text style={styles.detailLabel}>القطعة منفردة</Text>
                        <Text style={styles.visualBadge}>خارج اللوحة</Text>
                      </View>
                      {photoUri ? (
                        <Image
                          source={{ uri: photoUri }}
                          style={styles.productPhoto}
                          contentFit="cover"
                          transition={180}
                          accessibilityLabel={`صورة فوتوغرافية توضيحية: ${item.name}`}
                        />
                      ) : (
                        <View style={[styles.productPhoto, styles.photoUnavailable]}>
                          <Text style={styles.photoUnavailableText}>الصورة غير متاحة حالياً</Text>
                        </View>
                      )}
                      <Text style={styles.visualNote}>{capacitorPhotoNote(item.id)}</Text>
                    </View>
                    <View style={styles.operationPanel}>
                      <View style={styles.visualHeading}>
                        <Text style={styles.detailLabel}>كيف يخزّن هذا النوع الشحنة؟</Text>
                        <Ionicons name="flash-outline" size={16} color={palette.teal} />
                      </View>
                      {item.subtypes?.length ? (
                        <View style={styles.subtypeList}>
                          <Text style={styles.detailLabel}>فئات العازل السيراميكي الشائعة</Text>
                          {item.subtypes.map((subtype) => {
                            const subtypeOperationUri = capacitorOperationUri(subtype.id);
                            return (
                              <View key={subtype.id} style={styles.subtypeCard}>
                                <View style={styles.subtypeHeading}>
                                  <Text style={styles.subtypeTitle}>{subtype.name}</Text>
                                  <Text style={styles.subtypeEnglish}>{subtype.english}</Text>
                                </View>
                                {subtypeOperationUri ? (
                                  <Image
                                    source={{ uri: subtypeOperationUri }}
                                    style={styles.subtypeModelImage}
                                    contentFit="cover"
                                    transition={180}
                                    accessibilityLabel={`نموذج توضيحي لفئة ${subtype.name}`}
                                  />
                                ) : null}
                                <Text style={styles.detailValue}>{subtype.summary}</Text>
                                <View style={styles.subtypeExample}>
                                  <Text style={styles.detailLabel}>مثال الترميز: <Text style={styles.subtypeCode}>{subtype.exampleMarking}</Text></Text>
                                  <Text style={styles.detailValue}>{subtype.exampleMeaning}</Text>
                                </View>
                                <Text style={styles.detailValue}><Text style={styles.subtypeInlineLabel}>الاستخدام:</Text> {subtype.use}</Text>
                                <Text style={styles.visualNote}><Text style={styles.subtypeInlineLabel}>ملاحظة:</Text> {subtype.consideration}</Text>
                              </View>
                            );
                          })}
                        </View>
                      ) : operationUri ? (
                        <Image
                          source={{ uri: operationUri }}
                          style={styles.operationImage}
                          contentFit="cover"
                          transition={180}
                          accessibilityLabel={`نموذج توضيحي لمبدأ عمل ${item.name}`}
                        />
                      ) : (
                        <View style={[styles.operationImage, styles.photoUnavailable]}>
                          <Text style={styles.photoUnavailableText}>النموذج التوضيحي غير متاح حالياً</Text>
                        </View>
                      )}
                      <Text style={styles.detailValue}>{item.workingPrinciple}</Text>
                      <Text style={styles.visualNote}>{item.modelNote}</Text>
                    </View>
                    <View style={styles.descriptionBlock}>
                      <Text style={styles.detailLabel}>نبذة</Text>
                      <Text style={styles.detailValue}>{item.description}</Text>
                    </View>
                    <View style={styles.examplePanel}>
                      <Text style={styles.detailLabel}>مثال على العلامة</Text>
                      <Text style={styles.exampleCode}>{item.exampleMarking}</Text>
                      <Text style={styles.detailValue}>{item.exampleMeaning}</Text>
                    </View>
                    <View style={styles.detailRow}>
                      <View style={[styles.detailIcon, { backgroundColor: item.background }]}><Ionicons name="eye-outline" size={16} color={item.color} /></View>
                      <View style={styles.detailText}><Text style={styles.detailLabel}>كيف تتعرّف عليه؟</Text><Text style={styles.detailValue}>{item.identify}</Text></View>
                    </View>
                    <View style={styles.detailRow}>
                      <View style={[styles.detailIcon, { backgroundColor: item.background }]}><Ionicons name="flash-outline" size={16} color={item.color} /></View>
                      <View style={styles.detailText}><Text style={styles.detailLabel}>أين يُستخدم؟</Text><Text style={styles.detailValue}>{item.use}</Text></View>
                    </View>
                    <View style={styles.detailRow}>
                      <View style={[styles.detailIcon, { backgroundColor: palette.tealPale }]}><Ionicons name="checkmark-circle-outline" size={16} color={palette.teal} /></View>
                      <View style={styles.detailText}><Text style={styles.detailLabel}>نقطة قوة</Text><Text style={styles.detailValue}>{item.advantage}</Text></View>
                    </View>
                    <View style={styles.detailRow}>
                      <View style={[styles.detailIcon, { backgroundColor: palette.tealPale }]}><Ionicons name="construct-outline" size={16} color={palette.teal} /></View>
                      <View style={styles.detailText}><Text style={styles.detailLabel}>معلومة للفحص والاستبدال</Text><Text style={styles.detailValue}>{item.inspection}</Text></View>
                    </View>
                    <View style={styles.warning}>
                      <Ionicons name="alert-circle-outline" size={17} color={item.polarized ? palette.red : palette.amber} />
                      <Text style={styles.warningText}>{item.caution}</Text>
                    </View>
                    <View style={styles.sourceSection}>
                      <Text style={styles.detailLabel}>مراجع فنية</Text>
                      <View style={styles.sourceRow}>
                        {item.sources.map((source) => (
                          <Pressable key={source.url} onPress={() => { void Linking.openURL(source.url); }} accessibilityRole="link" accessibilityLabel={`فتح ${source.label}`}>
                            <Text style={styles.sourceLink}>{source.label} ↗</Text>
                          </Pressable>
                        ))}
                      </View>
                    </View>
                  </View>
                ) : null}
              </View>
            );
          })}
          {items.length === 0 ? (
            <View style={styles.empty}>
              <Ionicons name="search-outline" size={26} color={palette.muted} />
              <Text style={styles.emptyText}>لا توجد نتائج. جرّب كلمة أخرى.</Text>
            </View>
          ) : null}
        </View>
        <Text style={styles.footnote}>الخصائص عامة للتعرّف الأولي؛ ارجع إلى ورقة بيانات القطعة عند الفحص أو الاستبدال.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: palette.paper },
  content: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 32, gap: 15, maxWidth: 720, width: "100%", alignSelf: "center" },
  topLine: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between" },
  eyebrow: { color: palette.teal, fontSize: 12, fontWeight: "800", textAlign: "right", marginBottom: 4 },
  title: { color: palette.ink, fontSize: 27, fontWeight: "800", textAlign: "right", letterSpacing: -0.4 },
  counter: { height: 42, minWidth: 47, paddingHorizontal: 9, borderRadius: 14, backgroundColor: palette.tealPale, alignItems: "center", justifyContent: "center" },
  counterText: { color: palette.tealDark, fontSize: 17, fontWeight: "800" },
  intro: { color: palette.muted, textAlign: "right", lineHeight: 22, fontSize: 14 },
  searchBox: { minHeight: 50, paddingHorizontal: 14, borderRadius: 15, backgroundColor: palette.white, borderWidth: 1, borderColor: palette.border, flexDirection: "row-reverse", alignItems: "center", gap: 10 },
  searchInput: { flex: 1, color: palette.ink, textAlign: "right", paddingVertical: 12, fontSize: 14, writingDirection: "rtl" },
  filters: { flexDirection: "row-reverse", gap: 8 },
  filter: { paddingHorizontal: 15, paddingVertical: 9, borderRadius: 999, backgroundColor: palette.white, borderWidth: 1, borderColor: palette.border },
  filterActive: { backgroundColor: palette.ink, borderColor: palette.ink },
  filterText: { color: palette.inkSoft, fontSize: 13, fontWeight: "700" },
  filterTextActive: { color: palette.white },
  cardList: { gap: 11 },
  card: { backgroundColor: palette.white, borderWidth: 1, borderColor: palette.border, borderRadius: 19, padding: 14, gap: 10 },
  cardOpen: { borderColor: "#C4D9CF" },
  cardHead: { flexDirection: "row-reverse", alignItems: "center", gap: 12 },
  symbolBox: { width: 83, height: 75, borderRadius: 15, alignItems: "center", justifyContent: "center" },
  cardTitles: { flex: 1, gap: 3 },
  nameRow: { flexDirection: "row-reverse", justifyContent: "space-between", alignItems: "center", gap: 6 },
  cardTitle: { color: palette.ink, fontSize: 16, fontWeight: "800", textAlign: "right", flexShrink: 1 },
  english: { color: palette.muted, fontSize: 11, textAlign: "left", writingDirection: "ltr" },
  short: { color: palette.inkSoft, fontSize: 12, textAlign: "right", marginTop: 1 },
  tagRow: { flexDirection: "row-reverse", alignItems: "center", gap: 6, alignSelf: "flex-start", marginRight: 95 },
  polarityDot: { width: 7, height: 7, borderRadius: 4 },
  tagText: { color: palette.muted, fontSize: 11, fontWeight: "700" },
  dotDivider: { color: palette.border, fontSize: 14 },
  details: { borderTopWidth: 1, borderTopColor: "#EEF0EA", paddingTop: 12, gap: 13 },
  productPhotoBlock: { gap: 6 },
  productPhoto: { width: "100%", aspectRatio: 16 / 9, borderRadius: 15, backgroundColor: "#EAF0ED" },
  visualHeading: { flexDirection: "row-reverse", alignItems: "center", justifyContent: "space-between", gap: 8 },
  visualBadge: { color: palette.tealDark, backgroundColor: palette.tealPale, borderRadius: 999, overflow: "hidden", paddingHorizontal: 9, paddingVertical: 4, fontSize: 10, fontWeight: "800" },
  operationPanel: { gap: 8, padding: 11, borderRadius: 15, backgroundColor: "#F5F8F5", borderWidth: 1, borderColor: "#E7EEE8" },
  operationImage: { width: "100%", aspectRatio: 16 / 9, borderRadius: 11, backgroundColor: "#EAF0ED" },
  subtypeList: { gap: 9 },
  subtypeCard: { gap: 8, padding: 10, borderRadius: 12, backgroundColor: palette.white, borderWidth: 1, borderColor: "#E7EEE8" },
  subtypeHeading: { gap: 3, alignItems: "flex-end" },
  subtypeTitle: { color: palette.ink, textAlign: "right", fontSize: 14, fontWeight: "800" },
  subtypeEnglish: { color: palette.muted, textAlign: "left", writingDirection: "ltr", fontSize: 10, lineHeight: 15 },
  subtypeModelImage: { width: "100%", aspectRatio: 16 / 9, borderRadius: 9, backgroundColor: "#EAF0ED" },
  subtypeExample: { alignItems: "flex-end", gap: 5, backgroundColor: "#F5F7F3", borderWidth: 1, borderColor: "#E8EDE6", padding: 10, borderRadius: 11 },
  subtypeCode: { color: palette.ink, fontWeight: "800", writingDirection: "ltr" },
  subtypeInlineLabel: { color: palette.ink, fontWeight: "800" },
  photoUnavailable: { alignItems: "center", justifyContent: "center" },
  photoUnavailableText: { color: palette.muted, fontSize: 12, fontWeight: "700" },
  visualNote: { color: palette.muted, textAlign: "right", fontSize: 10, lineHeight: 16 },
  descriptionBlock: { gap: 4 },
  examplePanel: { alignItems: "flex-end", gap: 6, backgroundColor: "#F5F7F3", borderWidth: 1, borderColor: "#E8EDE6", padding: 12, borderRadius: 14 },
  exampleCode: { color: palette.ink, fontSize: 16, fontWeight: "800", writingDirection: "ltr", textAlign: "left" },
  detailRow: { flexDirection: "row-reverse", alignItems: "flex-start", gap: 10 },
  detailIcon: { width: 31, height: 31, borderRadius: 11, alignItems: "center", justifyContent: "center" },
  detailText: { flex: 1, gap: 3 },
  detailLabel: { color: palette.ink, textAlign: "right", fontSize: 12, fontWeight: "800" },
  detailValue: { color: palette.inkSoft, textAlign: "right", fontSize: 13, lineHeight: 20 },
  warning: { flexDirection: "row-reverse", alignItems: "flex-start", gap: 8, backgroundColor: "#FAF6EA", padding: 10, borderRadius: 12 },
  warningText: { flex: 1, color: "#6F5C35", textAlign: "right", fontSize: 12, lineHeight: 19 },
  sourceSection: { gap: 7, borderTopWidth: 1, borderTopColor: "#EEF0EA", paddingTop: 10 },
  sourceRow: { flexDirection: "row-reverse", flexWrap: "wrap", gap: 8 },
  sourceLink: { color: palette.teal, fontSize: 12, fontWeight: "800", backgroundColor: palette.tealPale, borderRadius: 999, paddingHorizontal: 11, paddingVertical: 7 },
  empty: { alignItems: "center", gap: 8, padding: 30, backgroundColor: palette.white, borderRadius: 18 },
  emptyText: { color: palette.muted, fontSize: 14 },
  footnote: { color: palette.muted, textAlign: "center", fontSize: 11, lineHeight: 17, marginTop: 1 },
});
