'use client'

// ** Shadcn ui
import {
    AlertDialog, AlertDialogAction, AlertDialogCancel,
    AlertDialogContent, AlertDialogDescription, AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger
} from "@/components/ui/alert-dialog";

// ** Component
import Button from "@/components/common/Button";

// ** Icon
import {Trash} from "lucide-react";

// ** React hot toast
import toast from "react-hot-toast";

// ** Local Storage
import {favoriteService} from "@/localStorage/favoriteServices";

// ** Types
import {IFavorite} from "@/types/api";

type TFormDeleteMultiFavorite = {
    favorites: IFavorite[];
    deleteMulti: boolean;
    setDeleteMulti: (value: boolean) => void;
    selected: string[];
    setSelected: (slugs: string[]) => void;
    onRefresh: () => void;
}

const FormDeleteMultiFavorite = (
    {
        deleteMulti, setDeleteMulti, selected, setSelected, favorites, onRefresh
    }: TFormDeleteMultiFavorite) => {

    const handleDeleteMultiple = () => {
        if (selected.length > 0) {
            selected.forEach(slug => favoriteService.delete(slug))
            onRefresh()
            toast.success('Đã xoá các truyện đã chọn')
            setDeleteMulti(false)
            setSelected([])
        } else {
            toast.error('Hãy chọn ít nhất 1 truyện nhé...')
        }
    }

    const handleSelectAll = () => {
        if (selected.length === favorites.length) {
            setSelected([])
        } else {
            setSelected(favorites.map(item => item.comic_slug))
        }
    }

    if (deleteMulti) return (
        <>
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button
                        sizeCustom='xs'
                        variant='ghost'
                        className="text-red-600 dark:text-red-400 hover:text-red-600"
                        disabled={selected.length === 0}
                    >
                        <Trash className="size-3 sm:size-4"/>
                        Xác nhận xoá
                    </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>
                            Xóa các truyện đã chọn?
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                            Sau khi xóa sẽ không còn trong danh sách yêu thích nữa.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel variant='outline'>
                            Huỷ
                        </AlertDialogCancel>
                        <AlertDialogAction onClick={handleDeleteMultiple} variant='destructive'>
                            Xoá
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            {/* Selected/unSelected all Btn */}
            <Button
                sizeCustom='xs'
                variant='ghost'
                onClick={handleSelectAll}
                className={`${selected.length === favorites.length ? 'text-black/80 dark:text-white/80 hover:opacity-80' : 'text-primary opacity-80'}`}
            >
                {selected.length === favorites.length ? 'Bỏ chọn tất cả' : 'Chọn tất cả'}
            </Button>

            {/* Cancel Btn */}
            <Button
                sizeCustom='xs'
                variant='ghost'
                onClick={() => {
                    setDeleteMulti(false)
                    setSelected([])
                }}
            >
                Huỷ
            </Button>
        </>
    )

    return (
        <Button
            sizeCustom='xs'
            variant='ghost'
            className="text-red-600 dark:text-red-400 hover:text-red-600"
            onClick={() => setDeleteMulti(true)}
        >
            <Trash className="size-3 sm:size-4"/>
            Xoá nhiều truyện
        </Button>
    )
}

export default FormDeleteMultiFavorite