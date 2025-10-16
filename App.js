import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function App() {
  const [inputText, setInputText] = useState('');
  const [inputUrl, setInputUrl] = useState('');
  const [selectedInputMethod, setSelectedInputMethod] = useState('text');

  const handleCheckEligibility = () => {
    if (selectedInputMethod === 'text' && !inputText.trim()) {
      Alert.alert('Input Required', 'Please enter an item name to check eligibility.');
      return;
    }
    if (selectedInputMethod === 'url' && !inputUrl.trim()) {
      Alert.alert('Input Required', 'Please enter a product URL to check eligibility.');
      return;
    }
    
    // TODO: Navigate to processing screen
    Alert.alert('Checking Eligibility', 'This will process your request...');
  };

  const handleCameraPress = () => {
    Alert.alert('Camera Feature', 'Camera functionality will be implemented next!');
  };

  const InputMethodButton = ({ method, icon, title, subtitle, isSelected, onPress }) => (
    <TouchableOpacity
      style={[styles.inputMethodCard, isSelected && styles.selectedCard]}
      onPress={onPress}
    >
      <View style={styles.inputMethodContent}>
        <View style={[styles.iconContainer, isSelected && styles.selectedIconContainer]}>
          <Ionicons name={icon} size={24} color={isSelected ? '#fff' : '#007AFF'} />
        </View>
        <View style={styles.inputMethodText}>
          <Text style={[styles.inputMethodTitle, isSelected && styles.selectedText]}>
            {title}
          </Text>
          <Text style={[styles.inputMethodSubtitle, isSelected && styles.selectedSubtitle]}>
            {subtitle}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView 
        style={styles.keyboardAvoid}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Check Eligibility</Text>
            <Text style={styles.headerSubtitle}>
              Verify if items qualify for homeschool funding before purchasing
            </Text>
          </View>

          {/* Input Method Selection */}
          <View style={styles.inputMethodSection}>
            <Text style={styles.sectionTitle}>How would you like to check an item?</Text>
            
            <InputMethodButton
              method="text"
              icon="text-outline"
              title="Type Item Name"
              subtitle="Enter the product name manually"
              isSelected={selectedInputMethod === 'text'}
              onPress={() => setSelectedInputMethod('text')}
            />
            
            <InputMethodButton
              method="url"
              icon="link-outline"
              title="Paste Product Link"
              subtitle="Amazon, vendor websites, etc."
              isSelected={selectedInputMethod === 'url'}
              onPress={() => setSelectedInputMethod('url')}
            />
            
            <InputMethodButton
              method="camera"
              icon="camera-outline"
              title="Take Photo"
              subtitle="Scan receipt or product"
              isSelected={selectedInputMethod === 'camera'}
              onPress={() => {
                setSelectedInputMethod('camera');
                handleCameraPress();
              }}
            />
          </View>

          {/* Input Fields */}
          {selectedInputMethod === 'text' && (
            <View style={styles.inputSection}>
              <Text style={styles.inputLabel}>Item Name</Text>
              <TextInput
                style={styles.textInput}
                placeholder="e.g., Microscope for biology class"
                value={inputText}
                onChangeText={setInputText}
                multiline
                maxLength={200}
              />
              <Text style={styles.characterCount}>{inputText.length}/200</Text>
            </View>
          )}

          {selectedInputMethod === 'url' && (
            <View style={styles.inputSection}>
              <Text style={styles.inputLabel}>Product URL</Text>
              <TextInput
                style={styles.textInput}
                placeholder="https://amazon.com/product/..."
                value={inputUrl}
                onChangeText={setInputUrl}
                keyboardType="url"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>
          )}

          {selectedInputMethod === 'camera' && (
            <View style={styles.cameraPlaceholder}>
              <Ionicons name="camera" size={48} color="#007AFF" />
              <Text style={styles.cameraPlaceholderText}>
                Camera feature coming soon!
              </Text>
              <Text style={styles.cameraPlaceholderSubtext}>
                You can still use text input or URL pasting for now.
              </Text>
            </View>
          )}

          {/* Check Button */}
          <TouchableOpacity 
            style={[styles.checkButton, (!inputText && selectedInputMethod === 'text') || (!inputUrl && selectedInputMethod === 'url') ? styles.checkButtonDisabled : null]}
            onPress={handleCheckEligibility}
            disabled={(!inputText && selectedInputMethod === 'text') || (!inputUrl && selectedInputMethod === 'url')}
          >
            <Text style={styles.checkButtonText}>Check Eligibility</Text>
            <Ionicons name="arrow-forward" size={20} color="#fff" />
          </TouchableOpacity>

          {/* Quick Examples */}
          <View style={styles.examplesSection}>
            <Text style={styles.examplesTitle}>Quick Examples</Text>
            <View style={styles.exampleChips}>
              {['Microscope', 'Math textbook', 'Laptop bag', 'Art supplies'].map((example, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.exampleChip}
                  onPress={() => {
                    setSelectedInputMethod('text');
                    setInputText(example);
                  }}
                >
                  <Text style={styles.exampleChipText}>{example}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  keyboardAvoid: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 24,
    paddingTop: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#6B7280',
    lineHeight: 22,
  },
  inputMethodSection: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  inputMethodCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  selectedCard: {
    borderColor: '#007AFF',
    backgroundColor: '#F0F8FF',
  },
  inputMethodContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F0F8FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  selectedIconContainer: {
    backgroundColor: '#007AFF',
  },
  inputMethodText: {
    flex: 1,
  },
  inputMethodTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  inputMethodSubtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  selectedText: {
    color: '#007AFF',
  },
  selectedSubtitle: {
    color: '#007AFF',
  },
  inputSection: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  textInput: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#1A1A1A',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    minHeight: 60,
    textAlignVertical: 'top',
  },
  characterCount: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'right',
    marginTop: 4,
  },
  cameraPlaceholder: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 32,
    marginHorizontal: 24,
    marginBottom: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderStyle: 'dashed',
  },
  cameraPlaceholderText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#007AFF',
    marginTop: 12,
    marginBottom: 4,
  },
  cameraPlaceholderSubtext: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
  checkButton: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 24,
    marginBottom: 32,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkButtonDisabled: {
    backgroundColor: '#D1D5DB',
  },
  checkButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginRight: 8,
  },
  examplesSection: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  examplesTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 12,
  },
  exampleChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  exampleChip: {
    backgroundColor: '#E5E7EB',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  exampleChipText: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
  },
});
