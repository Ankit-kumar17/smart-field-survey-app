import React from 'react';
import { Pressable, Text, ActivityIndicator, StyleSheet } from 'react-native';

/**
 * Reusable PrimaryButton component
 * 
 * Props:
 * - title (string): Button text
 * - onPress (function): Callback on press
 * - type (string): 'primary' | 'secondary' | 'danger' | 'success' (default is 'primary')
 * - loading (boolean): If true, displays loading indicator instead of text
 * - disabled (boolean): If true, disables interaction and styles button as disabled
 * - style (object): Custom style overrides for the button container
 * - textStyle (object): Custom style overrides for the button text
 */
export default function PrimaryButton({
  title,
  onPress,
  type = 'primary',
  loading = false,
  disabled = false,
  style = {},
  textStyle = {},
}) {
  // Determine background color based on button type
  const getButtonColor = () => {
    if (disabled) return '#CBD5E1'; // slate-300
    switch (type) {
      case 'secondary':
        return '#475569'; // slate-600
      case 'danger':
        return '#EF4444'; // red-500
      case 'success':
        return '#10B981'; // emerald-500
      case 'primary':
      default:
        return '#2563EB'; // blue-600
    }
  };

  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: getButtonColor() },
        pressed && !disabled && styles.pressed,
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
    >
      {loading ? (
        <ActivityIndicator size="small" color="#FFFFFF" />
      ) : (
        <Text style={[styles.text, textStyle]}>
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
    marginVertical: 8,
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  text: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
