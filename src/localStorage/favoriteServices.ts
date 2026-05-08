// ** Services
import {historyService} from "@/localStorage/historyServices";

// ** Type
import {IFavorite} from "@/types/api";

// ** Config
const KEY = 'ZTC-favorite-v1'
const MAX_FAVORITE = 100

const getAllStorage = (): IFavorite[] => {
    try {
        const saved = localStorage.getItem(KEY)

        return saved ? JSON.parse(saved) : []
    } catch {
        return []
    }
}

const saveAll = (arr: IFavorite[]) => {
    try {
        localStorage.setItem(KEY, JSON.stringify(arr))
    } catch {}
}

export const favoriteService = {

    // ** Get all favorite comics + merge history
    getAll(): IFavorite[] {

        const favorites = getAllStorage()

        return favorites.map(favorite => {

            const history = historyService.getBySlug(
                favorite.comic_slug
            )

            return {
                ...favorite,
                maxReadChapterName:
                    history?.maxReadChapterName ??
                    history?.chapter_name,

                maxReadPath:
                    history?.maxReadPath ??
                    history?.path
            }
        })
    },

    // ** Get comic by slug
    getBySlug(slug: string) {

        return this.getAll().find(
            item => item.comic_slug === slug
        )
    },

    // ** Check favorite
    isFavorite(slug: string) {

        return getAllStorage().some(
            item => item.comic_slug === slug
        )
    },

    // ** Add favorite
    save(favorite: IFavorite) {

        const arr = getAllStorage()

        const exists = arr.some(
            item => item.comic_slug === favorite.comic_slug
        )

        // Already exists
        if (exists) return

        // Limit max favorite
        if (arr.length >= MAX_FAVORITE) {
            arr.pop()
        }

        // Add newest to top
        arr.unshift(favorite)

        saveAll(arr)
    },

    // ** Remove favorite
    delete(slug: string) {

        const filtered = getAllStorage().filter(
            item => item.comic_slug !== slug
        )

        saveAll(filtered)
    },

    // ** Toggle favorite
    toggle(favorite: IFavorite) {

        const exists = this.isFavorite(
            favorite.comic_slug
        )

        if (exists) {

            this.delete(favorite.comic_slug)

            return false
        }

        this.save(favorite)

        return true
    },

    // ** Clear all
    clear() {
        localStorage.removeItem(KEY)
    }
}