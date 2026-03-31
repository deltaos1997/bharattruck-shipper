import React, { useState } from 'react'
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native'
import { createBooking } from '../services/api'

const TRUCK_TYPES = [
  'Mini Truck',
  'Light Truck',
  'Medium Truck',
  'Heavy Truck',
  'Trailer'
]

const CARGO_TYPES = [
  'Electronics',
  'Furniture',
  'Food & Beverages',
  'Machinery',
  'Textiles',
  'Construction Materials',
  'Chemicals',
  'Other'
]

export default function NewBookingScreen({ navigation }: any) {
  const [pickupAddress, setPickupAddress] = useState('')
  const [dropAddress, setDropAddress] = useState('')
  const [cargoType, setCargoType] = useState('')
  const [cargoWeight, setCargoWeight] = useState('')
  const [truckType, setTruckType] = useState('')
  const [notes, setNotes] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async () => {
    if (!pickupAddress.trim() || !dropAddress.trim() || !cargoType || !cargoWeight || !truckType) {
      Alert.alert('Error', 'Please fill in all required fields')
      return
    }

    if (isNaN(Number(cargoWeight)) || Number(cargoWeight) <= 0) {
      Alert.alert('Error', 'Please enter a valid cargo weight')
      return
    }

    setIsLoading(true)
    try {
      await createBooking({
        pickup_address: pickupAddress.trim(),
        pickup_lat: 0,
        pickup_lng: 0,
        drop_address: dropAddress.trim(),
        drop_lat: 0,
        drop_lng: 0,
        cargo_type: cargoType,
        cargo_weight_tons: Number(cargoWeight),
        truck_type_needed: truckType,
        notes: notes.trim()
      })

      Alert.alert(
        'Success!',
        'Your truck request has been posted. Drivers will contact you soon.',
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      )
    } catch (error: any) {
      Alert.alert(
        'Failed',
        error.response?.data?.error || 'Could not create booking. Please try again.'
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.inner}>

      <Text style={styles.pageTitle}>Post Truck Request</Text>

      {/* Pickup */}
      <Text style={styles.label}>Pickup Address *</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter full pickup address"
        value={pickupAddress}
        onChangeText={setPickupAddress}
        multiline
      />

      {/* Drop */}
      <Text style={styles.label}>Drop Address *</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter full delivery address"
        value={dropAddress}
        onChangeText={setDropAddress}
        multiline
      />

      {/* Cargo Type */}
      <Text style={styles.label}>Cargo Type *</Text>
      <View style={styles.optionsGrid}>
        {CARGO_TYPES.map((type) => (
          <TouchableOpacity
            key={type}
            style={[
              styles.optionBtn,
              cargoType === type && styles.optionBtnSelected
            ]}
            onPress={() => setCargoType(type)}
          >
            <Text style={[
              styles.optionText,
              cargoType === type && styles.optionTextSelected
            ]}>
              {type}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Cargo Weight */}
      <Text style={styles.label}>Cargo Weight (tons) *</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. 2.5"
        value={cargoWeight}
        onChangeText={setCargoWeight}
        keyboardType="decimal-pad"
      />

      {/* Truck Type */}
      <Text style={styles.label}>Truck Type Needed *</Text>
      <View style={styles.optionsGrid}>
        {TRUCK_TYPES.map((type) => (
          <TouchableOpacity
            key={type}
            style={[
              styles.optionBtn,
              truckType === type && styles.optionBtnSelected
            ]}
            onPress={() => setTruckType(type)}
          >
            <Text style={[
              styles.optionText,
              truckType === type && styles.optionTextSelected
            ]}>
              {type}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Notes */}
      <Text style={styles.label}>Additional Notes</Text>
      <TextInput
        style={[styles.input, styles.notesInput]}
        placeholder="Any special instructions for the driver?"
        value={notes}
        onChangeText={setNotes}
        multiline
        numberOfLines={3}
      />

      {/* Submit */}
      <TouchableOpacity
        style={[styles.submitBtn, isLoading && styles.submitBtnDisabled]}
        onPress={handleSubmit}
        disabled={isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.submitText}>Post Truck Request</Text>
        )}
      </TouchableOpacity>

    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa'
  },
  inner: {
    padding: 20,
    paddingBottom: 40
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: 24
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a2e',
    marginBottom: 8
  },
  input: {
    borderWidth: 1,
    borderColor: '#dee2e6',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    color: '#1a1a2e',
    marginBottom: 20,
    backgroundColor: '#fff'
  },
  notesInput: {
    height: 90,
    textAlignVertical: 'top'
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20
  },
  optionBtn: {
    borderWidth: 1,
    borderColor: '#dee2e6',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: '#fff'
  },
  optionBtnSelected: {
    borderColor: '#e63946',
    backgroundColor: '#e63946'
  },
  optionText: {
    fontSize: 13,
    color: '#495057'
  },
  optionTextSelected: {
    color: '#fff',
    fontWeight: '600'
  },
  submitBtn: {
    backgroundColor: '#e63946',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    marginTop: 8
  },
  submitBtnDisabled: {
    backgroundColor: '#adb5bd'
  },
  submitText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold'
  }
})