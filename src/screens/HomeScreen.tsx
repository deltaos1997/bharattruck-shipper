import React, { useEffect, useState } from 'react'
import {
    ActivityIndicator,
    Alert,
    FlatList,
    RefreshControl,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native'
import { useAuth } from '../context/AuthContext'
import { getMyBookings } from '../services/api'

const STATUS_COLORS: any = {
  pending: '#f4a261',
  accepted: '#2a9d8f',
  in_progress: '#457b9d',
  completed: '#2d6a4f',
  cancelled: '#e63946'
}

const STATUS_LABELS: any = {
  pending: 'Waiting for driver',
  accepted: 'Driver assigned',
  in_progress: 'On the way',
  completed: 'Delivered',
  cancelled: 'Cancelled'
}

export default function HomeScreen({ navigation }: any) {
  const { user, logout } = useAuth()
  const [bookings, setBookings] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isRefreshing, setIsRefreshing] = useState(false)

  useEffect(() => {
    fetchBookings()
  }, [])

  const fetchBookings = async () => {
    try {
      const response = await getMyBookings()
      setBookings(response.data.bookings)
    } catch (error) {
      Alert.alert('Error', 'Failed to load bookings')
    } finally {
      setIsLoading(false)
      setIsRefreshing(false)
    }
  }

  const handleRefresh = () => {
    setIsRefreshing(true)
    fetchBookings()
  }

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: logout }
      ]
    )
  }

  const renderBooking = ({ item }: any) => (
    <View style={styles.bookingCard}>
      <View style={styles.bookingHeader}>
        <View style={[styles.statusBadge, { backgroundColor: STATUS_COLORS[item.status] }]}>
          <Text style={styles.statusText}>{STATUS_LABELS[item.status]}</Text>
        </View>
        <Text style={styles.bookingDate}>
          {new Date(item.created_at).toLocaleDateString('en-IN')}
        </Text>
      </View>

      <View style={styles.routeContainer}>
        <View style={styles.routeRow}>
          <Text style={styles.routeDot}>🟢</Text>
          <Text style={styles.routeText} numberOfLines={1}>{item.pickup_address}</Text>
        </View>
        <View style={styles.routeLine} />
        <View style={styles.routeRow}>
          <Text style={styles.routeDot}>🔴</Text>
          <Text style={styles.routeText} numberOfLines={1}>{item.drop_address}</Text>
        </View>
      </View>

      <View style={styles.bookingFooter}>
        <Text style={styles.cargoText}>
          {item.cargo_type} • {item.cargo_weight_tons} tons
        </Text>
        <Text style={styles.truckText}>{item.truck_type_needed}</Text>
      </View>

      {item.driver && (
        <View style={styles.driverInfo}>
          <Text style={styles.driverText}>
            🚛 Driver: {item.driver.full_name} • {item.driver.phone}
          </Text>
        </View>
      )}
    </View>
  )

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#e63946" />
      </View>
    )
  }

  return (
    <View style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, {user?.full_name?.split(' ')[0]} 👋</Text>
          <Text style={styles.subGreeting}>Ready to ship something?</Text>
        </View>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      {/* Post new booking button */}
      <TouchableOpacity
        style={styles.newBookingBtn}
        onPress={() => navigation.navigate('NewBooking')}
      >
        <Text style={styles.newBookingIcon}>+</Text>
        <Text style={styles.newBookingText}>Post New Truck Request</Text>
      </TouchableOpacity>

      {/* Bookings list */}
      <Text style={styles.sectionTitle}>Your Bookings</Text>

      <FlatList
        data={bookings}
        keyExtractor={(item: any) => item.id}
        renderItem={renderBooking}
        refreshControl={
          <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>📦</Text>
            <Text style={styles.emptyText}>No bookings yet</Text>
            <Text style={styles.emptySubText}>
              Tap the button above to post your first truck request
            </Text>
          </View>
        }
        contentContainerStyle={bookings.length === 0 ? styles.emptyContainer : null}
      />

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa'
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20
  },
  greeting: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff'
  },
  subGreeting: {
    fontSize: 14,
    color: '#adb5bd',
    marginTop: 2
  },
  logoutBtn: {
    backgroundColor: '#e63946',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8
  },
  logoutText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600'
  },
  newBookingBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e63946',
    margin: 16,
    padding: 18,
    borderRadius: 14,
    shadowColor: '#e63946',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4
  },
  newBookingIcon: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
    marginRight: 12
  },
  newBookingText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff'
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a2e',
    paddingHorizontal: 16,
    marginBottom: 8
  },
  bookingCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 14,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2
  },
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600'
  },
  bookingDate: {
    fontSize: 12,
    color: '#adb5bd'
  },
  routeContainer: {
    marginBottom: 12
  },
  routeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 2
  },
  routeDot: {
    fontSize: 12,
    marginRight: 8
  },
  routeText: {
    fontSize: 14,
    color: '#1a1a2e',
    flex: 1
  },
  routeLine: {
    width: 2,
    height: 12,
    backgroundColor: '#dee2e6',
    marginLeft: 6,
    marginVertical: 2
  },
  bookingFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  cargoText: {
    fontSize: 13,
    color: '#6c757d'
  },
  truckText: {
    fontSize: 13,
    color: '#6c757d',
    fontWeight: '600'
  },
  driverInfo: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#f1f3f5'
  },
  driverText: {
    fontSize: 13,
    color: '#2a9d8f',
    fontWeight: '500'
  },
  emptyContainer: {
    flexGrow: 1
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: 8
  },
  emptySubText: {
    fontSize: 14,
    color: '#6c757d',
    textAlign: 'center',
    paddingHorizontal: 32
  }
})