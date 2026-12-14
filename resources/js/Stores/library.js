import { useFetch } from '@/Helpers/useFetch'
import axios from 'axios'
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useLibraryStore = defineStore('library', () => {
 
    const image_characters = useFetch('/image-characters');
    const image_backgrounds = useFetch('/image-backgrounds');
    const stories = useFetch('/stories');
    const chapters = useFetch('/chapters');
    const scenarios = useFetch('/scenarios');
    const scenes = useFetch('/scenes');
    const story_progress = useFetch('/story_progress');

    return { 
        image_characters,
        image_backgrounds,
        stories,
        chapters,
        scenarios,
        scenes,
        story_progress,
    }
})