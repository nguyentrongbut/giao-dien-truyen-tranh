// ** Components
import {ModeToggle} from '@/components/common/ModeToggle';

// ** Layout Components
import NavHeader from '@/layouts/components/Header/NavHeader';
import NavHeaderMobile from '@/layouts/components/Header/NavHeaderMobile';
import ReadingHistoryBtn from "@/layouts/components/Header/ReadingHistoryBtn";

// ** Layout components
import Search from "@/layouts/components/Header/Search";
import Link from "next/link";

// ** Icon
import {Cat} from "lucide-react";

const Header = async ({asChild = false}: { asChild?: boolean }) => {

    return (
        <header
            className="shadow-layout z-40 fixed left-0 top-0 right-0 bg-background h-header flex justify-center items-center">
            <nav className="container flex justify-between items-center py-2.5 font-medium text-header">

                <div className="flex items-center gap-10">
                    <Link href='/'>
                        <Cat className='size-5 text-primary'/>
                    </Link>
                    {!asChild && <NavHeader/>}
                </div>
                <div className="flex items-center gap-2">
                    <Search/>
                    <ReadingHistoryBtn/>
                    <div className="hidden xl:block">
                        <ModeToggle/>
                    </div>
                    <NavHeaderMobile/>
                </div>
            </nav>
        </header>
    );
};

export default Header;