// History
export interface IHistory {
    _id: string
    title: string
    slug: string
    thumb: string
    chapter_id: string
    chapter_name: string
    image_name: number
    path: string
    maxReadChapterName?: string
    maxReadPath?: string
}

// ** Favorite
export type IFavorite = {
    comic_slug: string
    comic_name: string
    comic_cover: string

    // ** From history
    maxReadChapterName?: string
    maxReadPath?: string
}