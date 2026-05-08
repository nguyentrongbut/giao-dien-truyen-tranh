'use client'

// ** React
import {useEffect, useState} from 'react'

// ** Next
import {
    useRouter,
    useSearchParams
} from 'next/navigation'

// ** Shadcn ui
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot
} from '@/components/ui/input-otp'

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle
} from '@/components/ui/card'

// ** Icons
import {
    CheckCircle2,
    LockKeyhole
} from 'lucide-react'

// ** Toast
import toast from 'react-hot-toast'

// ** Service
import {gateService} from '@/cookie/gateServices'

const CORRECT_OTP = '1941'

const GatePage = () => {

    const router = useRouter()

    const searchParams = useSearchParams()

    const from =
        searchParams.get('from') || '/'

    // ** States
    const [otp, setOtp] = useState('')

    const [error, setError] = useState(false)

    const [success, setSuccess] = useState(false)

    // ** Redirect if unlocked
    useEffect(() => {

        if (gateService.isUnlocked()) {
            router.replace(from)
        }

    }, [from, router])

    // ** Handle input
    const handleChange = (
        value: string
    ) => {

        setError(false)

        setOtp(value)

        if (value.length === 4) {
            handleVerify(value)
        }
    }

    // ** Verify otp
    const handleVerify = (
        value: string
    ) => {

        // ===== Success =====
        if (value === CORRECT_OTP) {

            setSuccess(true)

            gateService.unlock()

            toast.success(
                'Đúng rồi! Đang chuyển hướng...'
            )

            setTimeout(() => {
                router.replace(from)
            }, 700)

            return
        }

        // ===== Error =====
        setError(true)

        setOtp('')

        toast.error(
            'Mã không đúng, vui lòng thử lại!'
        )
    }

    // ** Input styles
    const slotClassName = [

        'size-14 text-xl',

        error
            ? 'border-destructive text-destructive'
            : '',

        success
            ? 'border-green-500 text-green-500'
            : '',

    ]
        .filter(Boolean)
        .join(' ')

    return (
        <main
            className='
                min-h-screen
                flex
                items-center
                justify-center
                bg-background
                px-4
            '
        >

            <Card className='w-full max-w-sm'>

                <CardHeader className='items-center text-center'>

                    <CardTitle>
                        Nhập mã truy cập
                    </CardTitle>

                    <CardDescription>
                        Vui lòng nhập mã 4 chữ số để tiếp tục
                    </CardDescription>

                </CardHeader>

                <CardContent
                    className='
                        flex
                        flex-col
                        items-center
                        gap-6
                    '
                >

                    <InputOTP
                        maxLength={4}
                        value={otp}
                        onChange={handleChange}
                        disabled={success}
                        autoFocus
                    >

                        <InputOTPGroup>

                            <InputOTPSlot
                                index={0}
                                className={slotClassName}
                            />

                            <InputOTPSlot
                                index={1}
                                className={slotClassName}
                            />

                            <InputOTPSlot
                                index={2}
                                className={slotClassName}
                            />

                            <InputOTPSlot
                                index={3}
                                className={slotClassName}
                            />

                        </InputOTPGroup>

                    </InputOTP>

                    <p
                        className='
                            text-xs
                            text-muted-foreground
                            text-center
                        '
                    >
                        Nhập đúng mã để tiếp tục truy cập
                    </p>

                </CardContent>

            </Card>

        </main>
    )
}

export default GatePage