// ** React
import {Suspense} from "react";

// ** Modules
import GatePage from '@/modules/cong/GatePage'

// ** Metadata
import type {Metadata} from 'next'

export const metadata: Metadata = {

    title: 'Cổng vào | ZTruyen',

    description:
        'Trang xác thực truy cập vào nội dung giới hạn trên ZTruyen.',

    robots: {
        index: false,
        follow: false,
    },

    alternates: {
        canonical: '/cong'
    }
}

const Gate = () => {

    return (
        <>
            <Suspense fallback={null}>
                <GatePage/>
            </Suspense>
        </>
    )
}

export default Gate