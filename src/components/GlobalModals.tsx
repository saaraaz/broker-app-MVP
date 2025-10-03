import React from "react";
import { useSavedStore } from "@/src/stores/savedStore";
import { CreateListModal, SaveToListModal } from "@/src/components/saved";

/**
 * GlobalModals - Centralized modal management
 *
 * This component renders all modals that need to be accessed globally across the app.
 * By rendering them once at the root level, we avoid:
 * - Multiple modal instances fighting for visibility
 * - Modal nesting issues (React Native doesn't handle nested modals well)
 * - Screen freezing bugs when modals close
 *
 * All modal state is managed through Zustand stores for centralized control.
 */
export default function GlobalModals() {
  const {
    isCreateListModalVisible,
    isSaveToListModalVisible,
    currentPropertyToSave,
    saveProperty,
    closeCreateListModal,
    closeSaveToListModal,
  } = useSavedStore();

  const handleSaveToList = (listId: string) => {
    if (currentPropertyToSave) {
      saveProperty(currentPropertyToSave, listId);
      closeSaveToListModal();
    }
  };

  return (
    <>
      {/* Save To List Modal */}
      <SaveToListModal
        visible={isSaveToListModalVisible}
        onClose={closeSaveToListModal}
        property={currentPropertyToSave}
        onSave={handleSaveToList}
      />

      {/* Create List Modal */}
      <CreateListModal
        visible={isCreateListModalVisible}
        onClose={closeCreateListModal}
        onListCreated={(newListId) => {
          // Auto-save property to newly created list if one is pending
          if (currentPropertyToSave) {
            saveProperty(currentPropertyToSave, newListId);
          }
          // Close both modals
          closeCreateListModal();
          closeSaveToListModal();
        }}
      />
    </>
  );
}
