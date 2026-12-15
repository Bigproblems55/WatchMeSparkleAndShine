
import Image from 'next/image';
import Link from 'next/link';
import Menu from './menu';
import { APP_NAME } from '@/lib/constants';
import CategoryDrawer from './category-drawer';
import Search from './search';
const Header = () => {
    return  <header className='w-full marg-homeframe' >
        <div className='wrapper flex-between'>
            <div className='flex-start'>
                <CategoryDrawer />
                <Link href='/' className='flex-start'>
                    <Image src='/images/logo.svg' alt={`${APP_NAME} logo`} 
                        height={48} 
                        width={48} 
                        priority={true} // Because main image and warning if you don't
                        />
                        <span className="font-great-vibes hidden lg:block text-3xl ml-3">
                            {APP_NAME}
                        </span>
                </Link>
            </div>
            <div className='flex items-center gap-10'>
                <div className="hidden md:block">
                    <Search />
                </div>
                
                <Menu />
            </div>
        </div>
    </header>;
};
 
export default Header;
