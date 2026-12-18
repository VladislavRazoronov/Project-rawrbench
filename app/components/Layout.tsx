import Link from 'next/link';
import Image from "next/image";


const Navbar = () => {
    return (
        <div>
            <div className='flex topbnr'>
                <Image className="dark:invert"
                src="/rawrbench.svg"
                alt="Rawrbench logo"
                width={150}
                height={40}
                />
                <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
                    Web store for blockbench models 
                </h1>
            </div>
            <nav className="navbar navbar-expand-lg 
                            navbar-dark bg-navy 
                            bg-opacity-75 text-light flex">
                <div className="container">
                    <Link className="navbar-brand 
                                    text-light font-bold"
                        href="/">
                        Catalog
                    </Link>
                    <div className="collapse navbar-collapse"
                        id="navbarNav">
                        <ul className="navbar-nav mr-auto">
                            <li className="nav-item">
                                <Link href="/about"
                                    className="nav-item nav-link 
                                                 text-light">
                                    
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link href="/Contact"
                                    className="nav-item nav-link 
                                                 text-light">
                                    
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link href="services"
                                    className="nav-item nav-link 
                                                text-light">
                                    
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="container">
                    <Link className="navbar-brand 
                                    text-light font-bold"
                        href="/misc">
                        Misc
                    </Link>
                </div>
                <div className="container">
                    <Link className="navbar-brand 
                                    text-light font-bold"
                        href="/comms">
                        Commissions
                    </Link>
                </div>
                <div className="container">
                    <Link className="navbar-brand 
                                    text-light font-bold"
                        href="/about">
                        About
                    </Link>
                </div>
                <div className="container">
                    <Link className="navbar-brand 
                                    text-light font-bold"
                        href="/cart">
                        Cart
                    </Link>
                </div>
            </nav>
        </div>
    );
};
export const Bottom = () =>{
    return(
        <footer className="bgDark ">
            <h3>Some legal information</h3>
            <h3>AI policy disclosure: No Generative AI was used in creation of any
                 of the models hosted on this site as well as creation fo this website.
                 All work was performed utilizing NS(Natural Stupidity)</h3>
        </footer>
    )
}

export default Navbar;