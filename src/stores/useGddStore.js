import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';

const initialGddState = {
    id: '',
    lastModified: 0,
    overview: {
        projectName: '',
        genre: '',
        subGenre: '',
        concept: '',
        description: '',
    },
    gameplay: {
        flowSummary: '',
        objectives: '',
        progression: '',
    },
    story: {
        content: '',
        worldSettings: '',
        locations: [],
        levels: [],
    },
    characters: [],
    technics: {
        physics: '',
        movement: '',
        objects: '',
        actions: '',
        combat: '',
        economy: '',
        ai: '',
        development: '',
    },
    art: {
        lookAndFeel: '',
        visualEffects: '',
        audio: '',
    },
    additional: {
        targetAudience: '',
        platforms: '',
        monetization: '',
    }
};

const useGddStore = create(
    persist(
        (set, get) => ({
            gdds: [], // List of metadata { id, name, lastModified }
            currentGdd: null,

            createGdd: (projectName, genre, subGenre) => {
                const newGdd = {
                    ...initialGddState,
                    id: uuidv4(),
                    lastModified: Date.now(),
                    overview: {
                        ...initialGddState.overview,
                        projectName,
                        genre,
                        subGenre
                    }
                };

                set((state) => ({
                    gdds: [
                        ...state.gdds,
                        newGdd
                    ],
                    currentGdd: newGdd
                }));

                return newGdd.id;
            },

            loadGdd: (id) => {
                // In a real app with backend, we would fetch here.
                // For local storage, we rely on the persisted 'currentGdd' or find it if we decide to store all full objects in 'gdds' array.
                // However, storing massive objects in one array in LS is risky. 
                // Strategy: 'gdds' has metadata. We could store each GDD in a separate LS key, but for simplicity in this prototype, 
                // we will assume the store persists the WHOLE state including all GDDs fully if we want.
                // Let's optimize: We'll store full GDDs in the 'gdds' array for this version (MVP).

                const target = get().gdds.find(g => g.id === id);
                if (target) {
                    // If 'gdds' only had metadata, we'd need another way. 
                    // But since we are using persist middleware on the whole store, 'gdds' array holds everything.
                    // To keep 'gdds' light, ideally we separate, but let's stick to simple array of objects for now.
                    // Wait, if gdds is just metadata, where is the content?
                    // Correction: For this MVP, let's keep all GDD data in the 'gdds' array to allow easy persistence without complex key management.
                    set({ currentGdd: target });
                }
            },

            updateSection: (section, data) => {
                set((state) => {
                    if (!state.currentGdd) return state;

                    const updatedGdd = {
                        ...state.currentGdd,
                        [section]: { ...state.currentGdd[section], ...data },
                        lastModified: Date.now()
                    };

                    // Update in the list as well
                    const updatedList = state.gdds.map(g => g.id === updatedGdd.id ? updatedGdd : g);

                    return {
                        currentGdd: updatedGdd,
                        gdds: updatedList
                    };
                });
            },

            updateCharacter: (character) => {
                set((state) => {
                    if (!state.currentGdd) return state;

                    const chars = [...state.currentGdd.characters];
                    const index = chars.findIndex(c => c.id === character.id);
                    if (index >= 0) {
                        chars[index] = character;
                    } else {
                        chars.push(character);
                    }

                    const updatedGdd = {
                        ...state.currentGdd,
                        characters: chars,
                        lastModified: Date.now()
                    };
                    const updatedList = state.gdds.map(g => g.id === updatedGdd.id ? updatedGdd : g);

                    return { currentGdd: updatedGdd, gdds: updatedList };
                });
            },

            deleteCharacter: (characterId) => {
                set((state) => {
                    if (!state.currentGdd) return state;

                    const updatedGdd = {
                        ...state.currentGdd,
                        characters: state.currentGdd.characters.filter(c => c.id !== characterId),
                        lastModified: Date.now()
                    };
                    const updatedList = state.gdds.map(g => g.id === updatedGdd.id ? updatedGdd : g);

                    return { currentGdd: updatedGdd, gdds: updatedList };
                });
            },

            deleteGdd: (id) => {
                set((state) => ({
                    gdds: state.gdds.filter(g => g.id !== id),
                    currentGdd: state.currentGdd?.id === id ? null : state.currentGdd
                }));
            }
        }),
        {
            name: 'sk-gdd-storage',
        }
    )
);

export default useGddStore;
