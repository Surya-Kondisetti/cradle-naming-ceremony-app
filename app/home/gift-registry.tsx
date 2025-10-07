import React, { useState, useEffect } from "react";
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, TextInput, Alert, Platform } from "react-native";
import { useTheme } from "@/context/theme-context";
import { giftRegistry as initialGiftRegistry } from "@/constants/homeData";
import { Gift, ChevronDown, ChevronUp, Plus, Trash2, Edit2, Save, X } from "lucide-react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Haptics from 'expo-haptics';
import Button from "@/components/ui/Button";

interface GiftItem {
  id: string;
  category: string;
  items: string[];
}

export default function GiftRegistryScreen() {
  const { colors } = useTheme();
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);
  const [giftRegistry, setGiftRegistry] = useState<GiftItem[]>(initialGiftRegistry);
  const [editMode, setEditMode] = useState(false);
  const [editingCategory, setEditingCategory] = useState<string | null>(null);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [newItemText, setNewItemText] = useState("");
  const [editingItemIndex, setEditingItemIndex] = useState<number | null>(null);
  const [editingItemText, setEditingItemText] = useState("");
  
  // Load saved gift registry
  useEffect(() => {
    const loadGiftRegistry = async () => {
      try {
        const savedRegistry = await AsyncStorage.getItem("giftRegistry");
        if (savedRegistry) {
          setGiftRegistry(JSON.parse(savedRegistry));
        }
      } catch (error) {
        console.error("Failed to load gift registry:", error);
      }
    };
    
    loadGiftRegistry();
  }, []);
  
  // Save gift registry when it changes
  useEffect(() => {
    const saveGiftRegistry = async () => {
      try {
        await AsyncStorage.setItem("giftRegistry", JSON.stringify(giftRegistry));
      } catch (error) {
        console.error("Failed to save gift registry:", error);
      }
    };
    
    saveGiftRegistry();
  }, [giftRegistry]);
  
  const toggleCategory = (id: string) => {
    if (expandedCategories.includes(id)) {
      setExpandedCategories(expandedCategories.filter(catId => catId !== id));
    } else {
      setExpandedCategories([...expandedCategories, id]);
    }
    
    // Provide haptic feedback
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };
  
  const toggleEditMode = () => {
    setEditMode(!editMode);
    setEditingCategory(null);
    setNewCategoryName("");
    setEditingItemIndex(null);
    setEditingItemText("");
    
    // Provide haptic feedback
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
  };
  
  const startEditingCategory = (id: string, name: string) => {
    setEditingCategory(id);
    setNewCategoryName(name);
    
    // Provide haptic feedback
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };
  
  const saveEditedCategory = (id: string) => {
    if (!newCategoryName.trim()) {
      Alert.alert("Error", "Category name cannot be empty");
      return;
    }
    
    setGiftRegistry(prev => 
      prev.map(cat => 
        cat.id === id ? { ...cat, category: newCategoryName } : cat
      )
    );
    
    setEditingCategory(null);
    setNewCategoryName("");
    
    // Provide haptic feedback
    if (Platform.OS !== 'web') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };
  
  const deleteCategory = (id: string) => {
    Alert.alert(
      "Delete Category",
      "Are you sure you want to delete this category?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            setGiftRegistry(prev => prev.filter(cat => cat.id !== id));
            setExpandedCategories(prev => prev.filter(catId => catId !== id));
            
            // Provide haptic feedback
            if (Platform.OS !== 'web') {
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            }
          }
        }
      ]
    );
  };
  
  const addNewItem = (categoryId: string) => {
    if (!newItemText.trim()) {
      Alert.alert("Error", "Item text cannot be empty");
      return;
    }
    
    setGiftRegistry(prev => 
      prev.map(cat => 
        cat.id === categoryId 
          ? { ...cat, items: [...cat.items, newItemText] } 
          : cat
      )
    );
    
    setNewItemText("");
    
    // Provide haptic feedback
    if (Platform.OS !== 'web') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };
  
  const startEditingItem = (categoryId: string, itemIndex: number, itemText: string) => {
    setEditingItemIndex(itemIndex);
    setEditingItemText(itemText);
    
    // Provide haptic feedback
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };
  
  const saveEditedItem = (categoryId: string, itemIndex: number) => {
    if (!editingItemText.trim()) {
      Alert.alert("Error", "Item text cannot be empty");
      return;
    }
    
    setGiftRegistry(prev => 
      prev.map(cat => 
        cat.id === categoryId 
          ? { 
              ...cat, 
              items: cat.items.map((item, idx) => 
                idx === itemIndex ? editingItemText : item
              ) 
            } 
          : cat
      )
    );
    
    setEditingItemIndex(null);
    setEditingItemText("");
    
    // Provide haptic feedback
    if (Platform.OS !== 'web') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };
  
  const deleteItem = (categoryId: string, itemIndex: number) => {
    setGiftRegistry(prev => 
      prev.map(cat => 
        cat.id === categoryId 
          ? { 
              ...cat, 
              items: cat.items.filter((_, idx) => idx !== itemIndex) 
            } 
          : cat
      )
    );
    
    // Provide haptic feedback
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
  };
  
  const addNewCategory = () => {
    const newCategory: GiftItem = {
      id: Date.now().toString(),
      category: "New Category",
      items: []
    };
    
    setGiftRegistry(prev => [...prev, newCategory]);
    setExpandedCategories(prev => [...prev, newCategory.id]);
    
    // Provide haptic feedback
    if (Platform.OS !== 'web') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  };
  
  const resetToDefault = () => {
    Alert.alert(
      "Reset Gift Registry",
      "Are you sure you want to reset the gift registry to default?",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Reset",
          style: "destructive",
          onPress: () => {
            setGiftRegistry(initialGiftRegistry);
            setExpandedCategories([]);
            setEditMode(false);
            
            // Provide haptic feedback
            if (Platform.OS !== 'web') {
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            }
          }
        }
      ]
    );
  };
  
  return (
    <ScrollView 
      style={[styles.container, { backgroundColor: colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          Gift Registry
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          If you wish to bring a gift, here are some ideas that would be appreciated
        </Text>
      </View>
      
      <View style={styles.actionButtons}>
        <Button
          title={editMode ? "Done Editing" : "Edit Registry"}
          onPress={toggleEditMode}
          variant={editMode ? "primary" : "outline"}
          icon={editMode ? <Save size={16} color="#FFFFFF" /> : <Edit2 size={16} color={colors.primary} />}
          style={styles.editButton}
        />
        
        {editMode && (
          <Button
            title="Add Category"
            onPress={addNewCategory}
            variant="secondary"
            icon={<Plus size={16} color="#FFFFFF" />}
            style={styles.addButton}
          />
        )}
      </View>
      
      <View style={styles.noteContainer}>
        <Text style={[styles.noteText, { color: colors.primary }]}>
          Your presence is the greatest gift. The following registry is only for those who have expressed interest in bringing something.
        </Text>
      </View>
      
      {giftRegistry.map((category) => (
        <View 
          key={category.id}
          style={[styles.categoryCard, { backgroundColor: colors.card, borderColor: colors.border }]}
        >
          <View style={styles.categoryHeader}>
            {editMode && editingCategory === category.id ? (
              <View style={styles.editCategoryContainer}>
                <TextInput
                  style={[styles.editCategoryInput, { color: colors.text, borderColor: colors.border }]}
                  value={newCategoryName}
                  onChangeText={setNewCategoryName}
                  placeholder="Category name"
                  placeholderTextColor={colors.textSecondary}
                />
                <TouchableOpacity 
                  style={[styles.saveButton, { backgroundColor: colors.primary }]}
                  onPress={() => saveEditedCategory(category.id)}
                >
                  <Save size={16} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity 
                style={styles.categoryTitleContainer}
                onPress={() => toggleCategory(category.id)}
              >
                <View style={[styles.iconContainer, { backgroundColor: colors.primary + "20" }]}>
                  <Gift size={20} color={colors.primary} />
                </View>
                <Text style={[styles.categoryTitle, { color: colors.text }]}>
                  {category.category}
                </Text>
              </TouchableOpacity>
            )}
            
            <View style={styles.categoryActions}>
              {editMode && !editingCategory && (
                <>
                  <TouchableOpacity 
                    style={styles.actionButton}
                    onPress={() => startEditingCategory(category.id, category.category)}
                  >
                    <Edit2 size={18} color={colors.primary} />
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={styles.actionButton}
                    onPress={() => deleteCategory(category.id)}
                  >
                    <Trash2 size={18} color={colors.error} />
                  </TouchableOpacity>
                </>
              )}
              
              {!editingCategory && (
                <TouchableOpacity onPress={() => toggleCategory(category.id)}>
                  {expandedCategories.includes(category.id) ? (
                    <ChevronUp size={20} color={colors.textSecondary} />
                  ) : (
                    <ChevronDown size={20} color={colors.textSecondary} />
                  )}
                </TouchableOpacity>
              )}
            </View>
          </View>
          
          {expandedCategories.includes(category.id) && (
            <View style={styles.itemsContainer}>
              {category.items.map((item, index) => (
                <View 
                  key={index}
                  style={[styles.itemRow, { borderColor: colors.border }]}
                >
                  {editMode && editingItemIndex === index ? (
                    <View style={styles.editItemContainer}>
                      <TextInput
                        style={[styles.editItemInput, { color: colors.text, borderColor: colors.border }]}
                        value={editingItemText}
                        onChangeText={setEditingItemText}
                        placeholder="Item description"
                        placeholderTextColor={colors.textSecondary}
                      />
                      <TouchableOpacity 
                        style={[styles.saveButton, { backgroundColor: colors.primary }]}
                        onPress={() => saveEditedItem(category.id, index)}
                      >
                        <Save size={16} color="#FFFFFF" />
                      </TouchableOpacity>
                    </View>
                  ) : (
                    <>
                      <View style={[styles.bullet, { backgroundColor: colors.primary }]} />
                      <Text style={[styles.itemText, { color: colors.text }]}>
                        {item}
                      </Text>
                      
                      {editMode && (
                        <View style={styles.itemActions}>
                          <TouchableOpacity 
                            style={styles.itemActionButton}
                            onPress={() => startEditingItem(category.id, index, item)}
                          >
                            <Edit2 size={16} color={colors.primary} />
                          </TouchableOpacity>
                          <TouchableOpacity 
                            style={styles.itemActionButton}
                            onPress={() => deleteItem(category.id, index)}
                          >
                            <Trash2 size={16} color={colors.error} />
                          </TouchableOpacity>
                        </View>
                      )}
                    </>
                  )}
                </View>
              ))}
              
              {editMode && (
                <View style={[styles.addItemContainer, { borderColor: colors.border }]}>
                  <TextInput
                    style={[styles.addItemInput, { color: colors.text }]}
                    value={newItemText}
                    onChangeText={setNewItemText}
                    placeholder="Add new item..."
                    placeholderTextColor={colors.textSecondary}
                  />
                  <TouchableOpacity 
                    style={[styles.addItemButton, { backgroundColor: colors.primary }]}
                    onPress={() => addNewItem(category.id)}
                  >
                    <Plus size={16} color="#FFFFFF" />
                  </TouchableOpacity>
                </View>
              )}
            </View>
          )}
        </View>
      ))}
      
      {editMode && (
        <Button
          title="Reset to Default"
          onPress={resetToDefault}
          variant="outline"
          style={[styles.resetButton, { borderColor: colors.error }]}
          textStyle={{ color: colors.error }}
        />
      )}
      
      <View style={styles.deliveryInfoContainer}>
        <Text style={[styles.deliveryTitle, { color: colors.text }]}>
          Delivery Information
        </Text>
        <Text style={[styles.deliveryText, { color: colors.textSecondary }]}>
          If you would like to send a gift but cannot attend the ceremony, please use the following address:
        </Text>
        <View style={[styles.addressContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.addressText, { color: colors.text }]}>
            Chinna's Family{"\n"}
            123 Blessing Street{"\n"}
            Kallumuru, Andhra Pradesh{"\n"}
            India - 500001
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "400",
    lineHeight: 22,
  },
  actionButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  editButton: {
    flex: 1,
    marginRight: 8,
  },
  addButton: {
    flex: 1,
    marginLeft: 8,
  },
  noteContainer: {
    marginHorizontal: 16,
    marginBottom: 24,
    padding: 16,
    borderRadius: 12,
    backgroundColor: "#FFF5F7",
  },
  noteText: {
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 20,
  },
  categoryCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 12,
    borderWidth: 1,
    overflow: "hidden",
  },
  categoryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  categoryTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  categoryActions: {
    flexDirection: "row",
    alignItems: "center",
  },
  actionButton: {
    marginRight: 12,
  },
  itemsContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
  },
  bullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 12,
  },
  itemText: {
    fontSize: 16,
    fontWeight: "400",
    flex: 1,
  },
  itemActions: {
    flexDirection: "row",
  },
  itemActionButton: {
    marginLeft: 8,
    padding: 4,
  },
  addItemContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
    borderTopWidth: 1,
    paddingTop: 12,
  },
  addItemInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 8,
  },
  addItemButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },
  editCategoryContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  editCategoryInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderRadius: 8,
  },
  saveButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },
  editItemContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  editItemInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderRadius: 8,
  },
  resetButton: {
    marginHorizontal: 16,
    marginBottom: 24,
  },
  deliveryInfoContainer: {
    marginHorizontal: 16,
    marginTop: 24,
    marginBottom: 40,
  },
  deliveryTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 8,
  },
  deliveryText: {
    fontSize: 16,
    fontWeight: "400",
    lineHeight: 24,
    marginBottom: 16,
  },
  addressContainer: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  addressText: {
    fontSize: 16,
    fontWeight: "500",
    lineHeight: 24,
  },
});