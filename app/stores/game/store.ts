import { create } from 'zustand'
import type { GameStore } from './types';
import service from '@app/services';
import { ApiStatusCode } from '@app/enums/status-code';

export const useGameStore = create<GameStore>(
  (set) => ({
    // GAME FILTER OPTIONS
    brands: null,
    gametypes: null,
    subtypes: null,
    getGameFilterOptions: async () => {
      const response = await service.game.getGameFilterOptions()
      set({ brands: response.data?.brands })
      set({ gametypes: response.data?.gametypes })
      set({ subtypes: response.data?.subtypes })
    },

    // GAME LIST
    gameList: null,
    gameListLoading: false,
    getGameList: async (data) => {
      set({ gameListLoading: true })
      try {
        let brandcode = data.brandcode
        if (brandcode === 'all') {
          brandcode = '';
        }

        let gametype = data.gametype
        if (gametype === 'all') {
          gametype = '';
        }

        const response = await service.game.getGameList({ ...data, brandcode, gametype })
        set({ gameList: response.data })
      } catch (error) {
        console.error('Error fetching game list data:', error);
      } finally {
        set({ gameListLoading: false });
      }
    },

    // GAMETYPE SPECIFIC SETTINGS
    gameTypeSpecificSettings: null,
    gameTypeSpecificSettingsLoading: false,
    getGameTypeSpecificSettings: async () => {
      set({ gameTypeSpecificSettingsLoading: true })
      try {
        const response = await service.game.getGameTypeSpecificSettings()
        set({ gameTypeSpecificSettings: response.data })
      } catch (error) {
        console.error('Error fetching game type specific settings data:', error);
      } finally {
        set({ gameTypeSpecificSettingsLoading: false });
      }
    },
    updateGameTypeSpecificSettings: async (data) => {
      try {
        const response = await service.game.updateGameTypeSpecificSettings(data)

        if (response.status !== ApiStatusCode.Success) return false

        set((state) => {
          if (!state.gameTypeSpecificSettings) return {}

          const updatedLimits = state.gameTypeSpecificSettings.limits.map((item) => {
            const isMatch = item.gametype === data.gameType

            if (isMatch) {
              return {
                ...item,
                min: data.min,
                max: data.max,
                win: data.win,
                used: data.used,
              }
            }

            return item
          })

          return {
            gameTypeSpecificSettings: {
              ...state.gameTypeSpecificSettings,
              limits: updatedLimits,
            },
          }
        })
        return true
      } catch (error) {
        console.error('Error updating game type specific settings:', error);
        return false
      }
    },

    // SUBTYPE SPECIFIC SETTINGS
    subTypeSpecificSettings: null,
    subTypeSpecificSettingsLoading: false,
    getSubTypeSpecificSettings: async () => {
      set({ subTypeSpecificSettingsLoading: true })
      try {
        const response = await service.game.getSubTypeSpecificSettings()
        set({ subTypeSpecificSettings: response.data })
      } catch (error) {
        console.error('Error fetching sub type specific settings data:', error);
      } finally {
        set({ subTypeSpecificSettingsLoading: false });
      }
    },
    updateSubTypeSpecificSettings: async (data) => {
      try {
        const response = await service.game.updateSubTypeSpecificSettings(data)

        if (response.status !== ApiStatusCode.Success) return false

        set((state) => {
          if (!state.subTypeSpecificSettings) return {}

          const updatedLimits = state.subTypeSpecificSettings.limits.map((item) => {
            const isMatch = item.subtype === data.subtype

            if (isMatch) {
              return {
                ...item,
                min: data.min,
                max: data.max,
                win: data.win,
                used: data.used,
              }
            }

            return item
          })

          return {
            subTypeSpecificSettings: {
              ...state.subTypeSpecificSettings,
              limits: updatedLimits,
            },
          }
        })
        return true
      } catch (error) {
        console.error('Error updating sub type specific settings:', error);
        return false
      }
    },

    // BRAND SPECIFIC SETTINGS
    brandSpecificSettings: null,
    brandSpecificSettingsLoading: false,
    getBrandSpecificSettings: async (data) => {
      set({ brandSpecificSettingsLoading: true })
      try {
        let brandcode = data.brandcode
        if (brandcode === 'all') {
          brandcode = '';
        }

        const response = await service.game.getBrandSpecificSettings({ ...data, brandcode })
        set({ brandSpecificSettings: response.data })
      } catch (error) {
        console.error('Error fetching brand specific settings data:', error);
      } finally {
        set({ brandSpecificSettingsLoading: false });
      }
    },
    updateBrandSpecificSettings: async (data) => {
      try {
        const response = await service.game.updateBrandSpecificSettings(data)

        if (response.status !== ApiStatusCode.Success) return false

        set((state) => {
          if (!state.brandSpecificSettings) return {}

          const updatedLimits = state.brandSpecificSettings.limits.map((item) => {
            const isMatch = item.brandcode === data.brandcode

            if (isMatch) {
              return {
                ...item,
                min: data.min,
                max: data.max,
                win: data.win,
                used: data.used,
              }
            }

            return item
          })

          return {
            brandSpecificSettings: {
              ...state.brandSpecificSettings,
              limits: updatedLimits,
            },
          }
        })
        return true
      } catch (error) {
        console.error('Error updating brand specific settings:', error);
        return false
      }
    },

    // GAME SPECIFIC SETTINGS
    gameSpecificSettings: null,
    gameSpecificSettingsLoading: false,
    getGameSpecificSettings: async (data) => {
      set({ gameSpecificSettingsLoading: true })
      try {
        let brandcode = data.brandcode
        if (brandcode === 'all') {
          brandcode = '';
        }

        const response = await service.game.getGameSpecificSettings({ ...data, brandcode })
        set({ gameSpecificSettings: response.data })
      } catch (error) {
        console.error('Error fetching game specific settings data:', error);
      } finally {
        set({ gameSpecificSettingsLoading: false });
      }
    },
    updateGameSpecificSettings: async (data) => {
      try {
        const response = await service.game.updateGameSpecificSettings(data)

        if (response.status !== ApiStatusCode.Success) return false

        set((state) => {
          if (!state.gameSpecificSettings) return {}

          const updatedLimits = state.gameSpecificSettings.limits.map((item) => {
            const isMatch = item.brandcode === data.brandcode && item.gamecode === data.gamecode

            if (isMatch) {
              return {
                ...item,
                min: data.min,
                max: data.max,
                win: data.win,
                used: data.used,
              }
            }

            return item
          })

          return {
            gameSpecificSettings: {
              ...state.gameSpecificSettings,
              limits: updatedLimits,
            },
          }
        })
        return true
      } catch (error) {
        console.error('Error updating game specific settings:', error);
        return false
      }
    }
  })
);