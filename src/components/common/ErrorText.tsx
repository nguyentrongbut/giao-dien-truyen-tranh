// ** Next
import Link from "next/link";

const ErrorText = () => {
   return  (
       <>
           <p className='text-center pt-10 pb-2'>Đã xảy ra lỗi vui lòng liên hệ Fanpage nhé!</p>
               <Link
                   className='text-center underline text-primary'
                   href="https://www.facebook.com/jlikly"
                   target="_blank"
                   rel="noopener noreferrer"
               >
                   Fanpage
               </Link>
       </>
   )
}

export default ErrorText;