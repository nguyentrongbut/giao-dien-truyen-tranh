'use client'

// ** React
import {useEffect, useState} from 'react'

// ** Icons
import {Heart} from 'lucide-react'

// ** Component
import Button from '@/components/common/Button'

// ** Toast
import toast from 'react-hot-toast'

// ** Service
import {favoriteService} from "@/localStorage/favoriteServices";

// ** Skeleton
import FavoriteBtnSkeleton from '@/skeletons/truyen-tranh/FavoriteBtnSkeleton'

// ** Type
import {IFavorite} from "@/types/api";

type TFavoriteBtn = {
    slug: string
    comicName: string
    comicCover: string
    isBorder?: boolean
}

const FavoriteBtn = ({
                         slug,
                         comicName,
                         comicCover,
                         isBorder = true
                     }: TFavoriteBtn) => {

    // ** States
    const [isFavorite, setIsFavorite] = useState(false)

    const [isLoading, setIsLoading] = useState(true)

    // ** Check favorite
    useEffect(() => {

        setIsFavorite(
            favoriteService.isFavorite(slug)
        )

        setIsLoading(false)

    }, [slug])

    // ** Toggle favorite
    const handleToggleFavorite = () => {

        const payload: IFavorite = {
            comic_slug: slug,
            comic_name: comicName,
            comic_cover: comicCover
        }

        const added = favoriteService.toggle(payload)

        setIsFavorite(added)

        toast.success(
            added
                ? 'Đã thêm truyện vào danh sách yêu thích'
                : 'Đã bỏ truyện khỏi danh sách yêu thích'
        )
    }

    // ** Loading
    if (isLoading) {
        return <FavoriteBtnSkeleton/>
    }

    return (
        <Button
            sizeCustom='xs'
            variant={
                isBorder
                    ? 'outline'
                    : 'default'
            }
            className='rounded-xs w-full sm:max-w-[140px]'
            width='full'
            onClick={handleToggleFavorite}
        >

            {isFavorite ? (
                <>
                    <Heart
                        className='
                            text-red-500
                            fill-red-500
                        '
                    />

                    <span>
                        Bỏ yêu thích
                    </span>
                </>
            ) : (
                <>
                    <Heart/>
                    <span>
                        Yêu thích
                    </span>
                </>
            )}
        </Button>
    )
}

export default FavoriteBtn