'use client'

// ** Next
import Link from 'next/link'

// ** React
import {useEffect, useState} from 'react'

// ** React hot toast
import toast from 'react-hot-toast'

// ** Shadcn ui
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import {Checkbox} from '@/components/ui/checkbox'

// ** Components
import ComicImage from '@/components/common/ComicImage'

// ** Module component
import EmptyFavorite from "@/modules/yeu-thich/EmptyFavorite";

// ** Types
import {IFavorite} from '@/types/api'

// ** Local Storage
import {favoriteService} from '@/localStorage/favoriteServices'

// ** Skeleton
import ListComicHistorySkeleton from '@/skeletons/lich-su/ListComicHistorySkeleton'

// ** Icons
import {X} from 'lucide-react'

// ** Configs
import {CONFIG_API_OTRUYEN} from '@/configs/api-otruyen'
import {CONFIG_SLUG} from '@/configs/slug'

// ** Form delete multi
import FormDeleteMultiFavorite from "@/modules/yeu-thich/FormDeleteMultiFavorite";

import {useRouter} from 'next-nprogress-bar'


const ListComicFavorite = () => {

    // ** States
    const [deleteMulti, setDeleteMulti] = useState(false)
    const [selected, setSelected] = useState<string[]>([])
    const [favorites, setFavorites] = useState<IFavorite[]>([])
    const [isLoading, setIsLoading] = useState(true)

    const router = useRouter()

    const isFavorite = favorites.length > 0

    useEffect(() => {
        setFavorites(favoriteService.getAll())
        setIsLoading(false)
    }, [])

    const refreshFavorites = () => {
        setFavorites(favoriteService.getAll())
    }

    const toggleSelect = (comic_slug: string, checked: boolean) => {
        setSelected(prev =>
            checked
                ? [...prev, comic_slug]
                : prev.filter(item => item !== comic_slug)
        )
    }

    const handleDelete = (comic_slug: string) => {
        try {
            favoriteService.delete(comic_slug)
            refreshFavorites()
            toast.success('Đã xoá khỏi yêu thích')
        } catch {
            toast.error('Có lỗi xảy ra rồi...')
        }
    }

    return (
        <>
            {isLoading ? (
                <ListComicHistorySkeleton/>
            ) : (
                <section className='min-h-[54vh] container pt-2 pb-20'>

                    <div className='flex flex-col lg:flex-row justify-between lg:items-baseline'>
                        <div className='section-header gap-2.5 sm:gap-4 flex-col md:flex-row py-5'>
                            <h1 className='heading py-0'>Yêu thích</h1>
                            <p className='desc'>Những bộ truyện bạn lưu lại nè ~</p>
                        </div>

                        {favorites.length > 1 && (
                            <div className='flex gap-4 md:gap-2 items-center'>
                                <FormDeleteMultiFavorite
                                    favorites={favorites}
                                    deleteMulti={deleteMulti}
                                    setDeleteMulti={setDeleteMulti}
                                    selected={selected}
                                    setSelected={setSelected}
                                    onRefresh={refreshFavorites}
                                />
                            </div>
                        )}
                    </div>

                    {isFavorite ? (
                        <div className='mt-4'>
                            <div
                                className='grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-y-4 gap-2 md:gap-2.5 lg:gap-3'
                            >
                                {favorites.map((item, i) => (
                                    <figure
                                        key={item.comic_slug}
                                        className='flex flex-col relative'
                                    >
                                        <div
                                            onClick={() => {
                                                if (deleteMulti) {
                                                    toggleSelect(item.comic_slug, !selected.includes(item.comic_slug))
                                                }
                                            }}
                                            className='cursor-pointer relative'
                                        >
                                            <ComicImage
                                                src={`${CONFIG_API_OTRUYEN.IMAGE_COMIC}/${item.comic_cover}`}
                                                alt={item.comic_name}
                                                size='full'
                                                priority={i <= 0}
                                                onClick={() => router.push(`/${CONFIG_SLUG.DETAIL}/${item.comic_slug}.html`)}
                                            />
                                            {deleteMulti && <div className='bg-black/60 absolute inset-0'/>}
                                        </div>

                                        <figcaption className='mt-1.5 text-center flex flex-col flex-1'>
                                            <Link
                                                href={`/${CONFIG_SLUG.DETAIL}/${item.comic_slug}`}
                                                className='w-center-fit'
                                            >
                                                <h2 className='line-clamp-2 text-sm'>
                                                    {item.comic_name}
                                                </h2>
                                            </Link>

                                            {item.maxReadPath && (
                                                <Link
                                                    href={`/${CONFIG_SLUG.READING}/${item.maxReadPath}`}
                                                    className='mt-auto w-center-fit'
                                                >
                                                    <p className='line-clamp-1 text-xs mt-1.5 text-destructive hover:underline'>
                                                        Đọc tiếp chương {item.maxReadChapterName}
                                                    </p>
                                                </Link>
                                            )}
                                        </figcaption>

                                        <div
                                            className='absolute right-0 sm:right-1.5 top-0 sm:top-1.5 p-1.5 cursor-pointer'
                                        >
                                            {deleteMulti ? (
                                                <Checkbox
                                                    checked={selected.includes(item.comic_slug)}
                                                    onCheckedChange={checked =>
                                                        toggleSelect(item.comic_slug, checked === true)
                                                    }
                                                />
                                            ) : (
                                                <AlertDialog>
                                                    <AlertDialogTrigger asChild>
                                                        <div
                                                            className='bg-red-500/60 rounded-full hover:bg-red-400 p-1 sm:p-1.5'
                                                        >
                                                            <X className='size-2.5 sm:size-3 text-white'/>
                                                        </div>
                                                    </AlertDialogTrigger>
                                                    <AlertDialogContent>
                                                        <AlertDialogHeader>
                                                            <AlertDialogTitle>
                                                                Xóa khỏi yêu thích?
                                                            </AlertDialogTitle>
                                                            <AlertDialogDescription>
                                                                Bộ truyện sẽ bị xoá khỏi danh sách yêu thích của bạn.
                                                            </AlertDialogDescription>
                                                        </AlertDialogHeader>
                                                        <AlertDialogFooter>
                                                            <AlertDialogCancel>
                                                                Huỷ
                                                            </AlertDialogCancel>
                                                            <AlertDialogAction
                                                                onClick={() => handleDelete(item.comic_slug)}
                                                            >
                                                                Xoá
                                                            </AlertDialogAction>
                                                        </AlertDialogFooter>
                                                    </AlertDialogContent>
                                                </AlertDialog>
                                            )}
                                        </div>

                                    </figure>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <EmptyFavorite/>
                    )}

                </section>
            )}
        </>
    )
}

export default ListComicFavorite