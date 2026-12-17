import { useLibraryStore } from "./Stores/library"

export function initializeStores() {
  const libraryStore = useLibraryStore()

  if(!libraryStore.characters.data || libraryStore.characters.data.length == 0) libraryStore.characters.fetchData();
  if(!libraryStore.events.data || libraryStore.events.data.length == 0) libraryStore.events.fetchData();
}