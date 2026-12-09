import { StyleSheet, Text, View } from 'react-native';
import BottomSheet from './BottomSheet';
import Button from './Button';
import { colors, spacing, typography } from '../theme';

// The fixed tips of S9, one per field
const TIPS = [
  { title: 'Required fields', text: 'Fill in every field except Mobile phone, which is optional.' },
  { title: 'Email', text: 'It receives the invitation and must be unique in the club.' },
  { title: 'Mobile phone', text: 'Optional. A Spanish mobile, 9 digits.' },
  { title: 'Postal code', text: '5 digits.' },
  {
    title: 'Role',
    text: 'Admin: manages the club and its users. Coach: plans training. Staff: helps run the club. Athlete: trains and competes.',
  },
  { title: 'Discipline', text: 'Only for athletes and coaches.' },
];

// S9: "How to fill in this form" bottom sheet with Got it. The form under it keeps its data.
export default function FormHelpSheet({ visible, onClose }) {
  return (
    <BottomSheet
      visible={visible}
      title="How to fill in this form"
      onClose={onClose}
      footer={<Button label="Got it" onPress={onClose} />}
    >
      {/* One tip per field */}
      <View style={styles.list}>
        {TIPS.map((tip) => (
          <View key={tip.title} style={styles.tip}>
            <Text style={styles.title}>{tip.title}</Text>
            <Text style={styles.text}>{tip.text}</Text>
          </View>
        ))}
      </View>
    </BottomSheet>
  );
}

// Layout of the tips
const styles = StyleSheet.create({
  list: {
    gap: spacing.md,
  },
  tip: {
    gap: spacing.xs / 2,
  },
  title: {
    ...typography.titleMd,
    color: colors.onSurface,
  },
  text: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
  },
});
