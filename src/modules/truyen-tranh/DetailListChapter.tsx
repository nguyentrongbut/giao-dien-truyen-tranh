// ** Type
import {TOtruyenChapter, TOtruyenChapterServer} from "@/types/api.otruyen";

// ** Module Component
import RangeBtnPagination from "@/modules/truyen-tranh/RangeBtnPagination";

// ** Component
import GiscusComments from "@/components/common/GiscusComments";

type TDetailListChapterProps = {
    listChapter: TOtruyenChapterServer[]
    slug: string
    name: string
}
const DetailListChapter = ({listChapter, slug, name}: TDetailListChapterProps) => {

    if (listChapter.length === 0) return (
        <>
            <section className='p-5 lg:w-[70%] xl:w-[76%] h-min bg-section-detail'>
                <p className="text-center m-6 text-sm py-12 sm:py-20">
                    Hiện tại truyện đang cập nhật, hãy quay lại sau nhé !
                </p>
            </section>
        </>
    );

    return (
        <section className='p-5 lg:w-[70%] xl:w-[76%] h-min bg-section-detail'>
            <h2 className='text-base sm:text-lg font-medium'>Danh sách chương</h2>
            <RangeBtnPagination chapters={listChapter[0].server_data as TOtruyenChapter[]} slug={slug}/>
            <section className="mt-10">
                <h2 className='mb-4 text-lg font-medium'>Bình luận truyện</h2>
                <div className="max-h-[600px] overflow-y-auto custom-scroll px-2 border border-transparent">
                    <GiscusComments />
                </div>
            </section>
        </section>
    )
}

export default DetailListChapter