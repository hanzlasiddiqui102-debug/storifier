import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, Platform, Dimensions, TextInput, FlatList, Modal, TouchableWithoutFeedback } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

const PREVIOUS_SEARCHES = [
 { id: '1', text: 'Harry potter and the Half Blood Prince' },
 { id: '2', text: 'Harry potter and the Half Blood Prince' },
 { id: '3', text: 'Harry potter and the Half Blood Prince' },
 { id: '4', text: 'Harry potter and the Half Blood Prince' },
 { id: '5', text: 'Harry potter and the Half Blood Prince' },
 { id: '6', text: 'Harry potter and the Half Blood Prince' },
 { id: '7', text: 'Harry potter and the Half Blood Prince' },
 { id: '8', text: 'Harry potter and the Half Blood Prince' },
];

const SUGGESTED_FILTERS = ['Horror', 'Fantasy', 'Fiction', 'trending', 'Sci-Fi', 'Action', 'Thriller'];

export default function SearchScreen({ navigation }) {
 const [searchText, setSearchText] = useState('');
 const [history, setHistory] = useState(PREVIOUS_SEARCHES);
 const [isFilterModalVisible, setFilterModalVisible] = useState(false);
 const [selectedFilter, setSelectedFilter] = useState('Horror');
 const [activeFilterText, setActiveFilterText] = useState('Horror');

 const removeHistoryItem = (id) => {
  setHistory(history.filter(item => item.id !== id));
 };

 const clearAllHistory = () => {
  setHistory([]);
 };

 const renderHistoryItem = ({ item }) => (
  <View style={styles.historyItem}>
   <Text style={styles.historyText} numberOfLines={1}>{item.text}</Text>
   <TouchableOpacity onPress={() => removeHistoryItem(item.id)}>
    <Ionicons name="close" size={20} color="#AA00FF" />
   </TouchableOpacity>
  </View>
 );

 return (
  <SafeAreaView style={styles.safeArea}>
   <View style={styles.mainContainer}>
    <StatusBar style="dark" />

    {/* Header */}
    <View style={styles.header}>
     <TouchableOpacity
      style={styles.backButton}
      onPress={() => navigation.goBack()}
     >
      <Ionicons name="arrow-back" size={26} color="#000" />
     </TouchableOpacity>

     <View style={styles.searchBarContainer}>
      <Ionicons name="search-outline" size={22} color="#AAA" />
      <TextInput
       style={styles.searchInput}
       placeholder="Search titles, topics or authors"
       placeholderTextColor="#AAA"
       value={searchText}
       onChangeText={setSearchText}
      />
      <TouchableOpacity onPress={() => setFilterModalVisible(true)}>
       <Ionicons name="options-outline" size={22} color="#000" />
      </TouchableOpacity>
     </View>
    </View>

    {/* Previous Search Section */}
    <View style={styles.historySection}>
     <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>Previous search</Text>
      <TouchableOpacity onPress={clearAllHistory}>
       <Ionicons name="close" size={24} color="#AA00FF" />
      </TouchableOpacity>
     </View>

     <FlatList
      data={history}
      renderItem={renderHistoryItem}
      keyExtractor={item => item.id}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.listContent}
     />
    </View>

    {/* Suggested Filters Modal */}
    <Modal
     animationType="slide"
     transparent={true}
     visible={isFilterModalVisible}
     onRequestClose={() => setFilterModalVisible(false)}
    >
     <TouchableWithoutFeedback onPress={() => setFilterModalVisible(false)}>
      <View style={styles.modalOverlay}>
       <TouchableWithoutFeedback>
        <View style={styles.modalContent}>
         <Text style={styles.modalTitle}>Suggested filters</Text>

         <View style={styles.chipsContainer}>
          {SUGGESTED_FILTERS.map((filter) => (
           <TouchableOpacity
            key={filter}
            style={[
             styles.chip,
             selectedFilter === filter && styles.chipActive
            ]}
            onPress={() => {
             setSelectedFilter(filter);
             setActiveFilterText(filter);
            }}
           >
            <Text style={[
             styles.chipText,
             selectedFilter === filter && styles.chipTextActive
            ]}>
             {filter}
            </Text>
           </TouchableOpacity>
          ))}
         </View>

         <Text style={styles.filterTitle}>Filter</Text>
         <View style={styles.filterInputContainer}>
          <TextInput
           style={styles.filterInput}
           value={activeFilterText}
           onChangeText={setActiveFilterText}
          />
         </View>

         <TouchableOpacity
          style={styles.applyBtnWrapper}
          onPress={() => setFilterModalVisible(false)}
         >
          <LinearGradient
           colors={['#8E2DE2', '#4A00E0']}
           start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
           style={styles.applyButton}
          >
           <Text style={styles.applyText}>Apply</Text>
          </LinearGradient>
         </TouchableOpacity>
        </View>
       </TouchableWithoutFeedback>
      </View>
     </TouchableWithoutFeedback>
    </Modal>
   </View>
  </SafeAreaView>
 );
}

const styles = StyleSheet.create({
 safeArea: {
  flex: 1,
  backgroundColor: '#fff',
 },
 mainContainer: {
  flex: 1,
 },
 header: {
  flexDirection: 'row',
  alignItems: 'center',
  paddingHorizontal: 20,
  paddingTop: Platform.OS === 'android' ? 20 : 10,
  paddingBottom: 20,
 },
 backButton: {
  marginRight: 10,
 },
 searchBarContainer: {
  flex: 1,
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: '#F8F8F8',
  borderWidth: 1.5,
  borderColor: '#D1C4E9',
  borderRadius: 12,
  paddingHorizontal: 12,
  height: 52,
 },
 searchInput: {
  flex: 1,
  fontSize: 15,
  color: '#333',
  paddingHorizontal: 8,
 },
 historySection: {
  flex: 1,
  paddingHorizontal: 25,
 },
 sectionHeader: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginVertical: 20,
 },
 sectionTitle: {
  fontSize: 24,
  fontWeight: '700',
  color: '#000',
  fontFamily: Platform.OS === 'ios' ? 'System' : 'Roboto',
 },
 listContent: {
  paddingBottom: 20,
 },
 historyItem: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginVertical: 12,
 },
 historyText: {
  flex: 1,
  fontSize: 16,
  color: '#999',
  marginRight: 20,
  fontWeight: '400',
 },
 // Modal Styles
 modalOverlay: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.5)',
  justifyContent: 'flex-end',
 },
 modalContent: {
  backgroundColor: '#fff',
  borderTopLeftRadius: 30,
  borderTopRightRadius: 30,
  paddingHorizontal: 25,
  paddingTop: 30,
  paddingBottom: 40,
  minHeight: height * 0.5,
 },
 modalTitle: {
  fontSize: 20,
  fontWeight: '600',
  marginBottom: 25,
  color: '#000',
 },
 chipsContainer: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  marginBottom: 20,
 },
 chip: {
  paddingHorizontal: 18,
  paddingVertical: 10,
  borderRadius: 10,
  borderWidth: 1,
  borderColor: '#D1C4E9',
  backgroundColor: '#F5F5F5',
  marginRight: 10,
  marginBottom: 12,
 },
 chipActive: {
  backgroundColor: '#AA00FF',
  borderColor: '#AA00FF',
 },
 chipText: {
  fontSize: 14,
  color: '#666',
  fontWeight: '500',
 },
 chipTextActive: {
  color: '#fff',
 },
 filterTitle: {
  fontSize: 20,
  fontWeight: '600',
  marginVertical: 15,
  color: '#000',
 },
 filterInputContainer: {
  backgroundColor: '#F5F5F5',
  borderWidth: 1,
  borderColor: '#D1C4E9',
  borderRadius: 12,
  height: 54,
  justifyContent: 'center',
  paddingHorizontal: 15,
  marginBottom: 35,
 },
 filterInput: {
  fontSize: 16,
  color: '#000',
  fontWeight: '500',
 },
 applyBtnWrapper: {
  width: '100%',
  borderRadius: 12,
  overflow: 'hidden',
  elevation: 4,
  shadowColor: '#4A00E0',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.3,
  shadowRadius: 5,
 },
 applyButton: {
  height: 56,
  justifyContent: 'center',
  alignItems: 'center',
 },
 applyText: {
  color: '#fff',
  fontSize: 18,
  fontWeight: 'bold',
 },
});
