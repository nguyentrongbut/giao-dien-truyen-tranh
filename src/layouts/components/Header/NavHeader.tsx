'use client'

// ** Next
import Link from 'next/link'
import {usePathname} from 'next/navigation'

// ** Utils
import removeExtension from '@/utils/removeExtension'

// ** Configs
import {navHeader} from '@/configs/header'

// ** Components
import InstallPWAButton from '@/components/common/InstallPWAButton'

const NavHeader = () => {

    const pathname = usePathname()

    const normalizedPath = removeExtension(
        pathname,
        '.html'
    )

    const isGenrePage =
        pathname.startsWith('/the-loai')

    return (
        <ul className='hidden xl:flex items-center gap-[25px]'>

            {navHeader.map(nav => {

                const normalizedHref =
                    removeExtension(
                        nav.href,
                        '.html'
                    )

                const isGenre =
                    isGenrePage &&
                    nav.title === 'Thể loại'

                const isActive =
                    isGenre ||
                    normalizedPath === normalizedHref

                const isExternal =
                    nav.href.startsWith('http')

                return (
                    <li key={nav.href}>

                        <Link
                            href={nav.href}
                            target={
                                isExternal
                                    ? '_blank'
                                    : undefined
                            }
                            rel={
                                isExternal
                                    ? 'noopener noreferrer'
                                    : undefined
                            }
                            className={`
                                flex items-center gap-1.5
                                hover:text-primary
                                transition-colors
                                ${isActive ? 'text-primary' : ''}
                            `}
                        >
                            <span>
                                {nav.title}
                            </span>

                        </Link>

                    </li>
                )
            })}

            <InstallPWAButton/>

        </ul>
    )
}

export default NavHeader