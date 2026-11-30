import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

const capacitors = [
  { name: 'المكثف الخزفي', description: 'صغير الحجم وذو ثبات جيد، يستخدم في الدوائر عالية التردد.' },
  { name: 'المكثف الكهربائي', description: 'سعة عالية وشائع في دوائر التغذية وتنعيم الجهد.' },
  { name: 'مكثف بوليستر', description: 'مكثف شائع في الدوائر الصوتية وتنقية الإشارات.' },
  { name: 'المكثف المتغير', description: 'تتغير سعته ميكانيكيا ويستخدم في التوليف والراديو.' },
];

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <Text style={styles.title}>أنواع المكثفات</Text>
        <Text style={styles.subtitle}>دليل مبسط للمكثفات المستخدمة في الإلكترونيات</Text>
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        {capacitors.map((item) => (
          <View key={item.name} style={styles.card}>
            <Text style={styles.cardTitle}>{item.name}</Text>
            <Text style={styles.cardText}>{item.description}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EFF6FF' },
  header: { backgroundColor: '#1E3A8A', paddingTop: 54, paddingBottom: 24, paddingHorizontal: 20 },
  title: { color: 'white', fontSize: 30, fontWeight: '800', textAlign: 'center' },
  subtitle: { color: '#DBEAFE', fontSize: 15, textAlign: 'center', marginTop: 8 },
  list: { padding: 16, gap: 12 },
  card: { backgroundColor: 'white', borderRadius: 16, padding: 18, elevation: 3 },
  cardTitle: { color: '#1E3A8A', fontSize: 21, fontWeight: '700', textAlign: 'right', marginBottom: 6 },
  cardText: { color: '#334155', fontSize: 16, lineHeight: 24, textAlign: 'right' },
});
