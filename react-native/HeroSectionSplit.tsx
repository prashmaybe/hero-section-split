import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export interface HeroSectionSplitProps {
  dark?: boolean;
  onContactPress?: () => void;
  onLearnMorePress?: () => void;
}

export function HeroSectionSplit({
  dark = false,
  onContactPress,
  onLearnMorePress,
}: HeroSectionSplitProps) {
  return (
    <ScrollView contentContainerStyle={[styles.card, dark ? styles.cardDark : styles.cardLight]}>
      <View style={[styles.nav, dark ? styles.borderDark : styles.borderLight]}>
        <View style={styles.brandMark}>
          <Text style={styles.brandMarkText}>G</Text>
        </View>
        <Pressable accessibilityRole="button" style={styles.navBtn} onPress={onContactPress}>
          <Text style={styles.navBtnText}>Get in Touch</Text>
        </Pressable>
      </View>

      <View style={styles.body}>
        <Text style={[styles.headline, dark ? styles.textDark : styles.textLight]}>
          Crafting Digital Experiences that Inspire
        </Text>
        <Text style={[styles.subtitle, dark ? styles.mutedDark : styles.mutedLight]}>
          Creating dynamic digital solutions that elevate your brand and deliver measurable success
        </Text>

        <View style={styles.ctaRow}>
          <Pressable accessibilityRole="button" style={styles.primaryBtn} onPress={onContactPress}>
            <Text style={styles.navBtnText}>Get in Touch</Text>
          </Pressable>
          <Pressable accessibilityRole="button" style={styles.outlineBtn} onPress={onLearnMorePress}>
            <Text style={[styles.outlineText, dark ? styles.textDark : styles.textLight]}>Learn More</Text>
          </Pressable>
        </View>
      </View>

      <View style={[styles.strip, dark ? styles.borderDark : styles.borderLight]}>
        {['Development', 'Design', 'Marketing'].map((item, idx) => (
          <View
            key={item}
            style={[styles.stripCell, idx < 2 && (dark ? styles.cellBorderDark : styles.cellBorderLight)]}
          >
            <Text style={[styles.stripLabel, dark ? styles.mutedDark : styles.mutedLight]}>{item}</Text>
          </View>
        ))}
      </View>

      <Image
        source={{ uri: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80' }}
        style={styles.media}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 12, overflow: 'hidden', borderWidth: 1, borderColor: '#e5e7eb' },
  cardLight: { backgroundColor: '#ffffff' },
  cardDark: { backgroundColor: '#161b26', borderColor: '#2d3548' },
  nav: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 14, borderBottomWidth: 1 },
  borderLight: { borderColor: '#e5e7eb' },
  borderDark: { borderColor: '#2d3548' },
  brandMark: { width: 28, height: 28, borderRadius: 14, backgroundColor: '#111827', alignItems: 'center', justifyContent: 'center' },
  brandMarkText: { color: '#ffffff', fontSize: 12, fontWeight: '700' },
  navBtn: { backgroundColor: '#111827', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 999 },
  navBtnText: { color: '#ffffff', fontSize: 13, fontWeight: '600' },
  body: { padding: 24, gap: 14 },
  headline: { fontSize: 32, fontWeight: '800', lineHeight: 38 },
  subtitle: { fontSize: 15, lineHeight: 22 },
  ctaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, paddingTop: 4 },
  primaryBtn: { backgroundColor: '#111827', paddingHorizontal: 18, paddingVertical: 10, borderRadius: 999 },
  outlineBtn: { borderWidth: 1, borderColor: '#111827', paddingHorizontal: 18, paddingVertical: 10, borderRadius: 999 },
  outlineText: { fontSize: 13, fontWeight: '600' },
  strip: { flexDirection: 'row', borderTopWidth: 1, borderBottomWidth: 1 },
  stripCell: { flex: 1, alignItems: 'center', paddingVertical: 14 },
  cellBorderLight: { borderRightWidth: 1, borderRightColor: '#e5e7eb' },
  cellBorderDark: { borderRightWidth: 1, borderRightColor: '#2d3548' },
  stripLabel: { fontSize: 12, fontWeight: '500' },
  media: { width: '100%', height: 260 },
  textLight: { color: '#111827' },
  textDark: { color: '#f7f8fb' },
  mutedLight: { color: '#6b7280' },
  mutedDark: { color: '#9ca3af' },
});

export default HeroSectionSplit;
