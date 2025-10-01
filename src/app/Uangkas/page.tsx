import Link from 'next/link'

const Navbar = () => {
        return (
            <>
            <nav className='bg-pink-500'>
                <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                    <div className='flex items-center justify-between h-16'>
                        <div className='flex items-center'>
                            <div className='flex-shrink-0 text-center'>
                                <a href="/" className='text-white'>
                                LOGO
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='hidden md:block'>
                    <div className='ml-4 flex items center'></div>
                </div>
            </nav>
            {/* <nav>
                <div className='logo'>
                    <h1>Ninja List</h1>
                </div>
                <Link href='/'>home</Link>
                <Link href="/about">Aboout</Link>
                <Link href="/ninjas">Ninja Listing</Link>
            </nav> */}
            </>
        )
    }

export default Navbar;


