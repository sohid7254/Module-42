import React from 'react';
import Link from './Link';
const navigationData = [
    {
        name: "Home",
        path: "/",
        id: 1,
    },
    {
        name: "Products",
        path: "/products",
        id: 2,
    },
    {
        name: "About Us",
        path: "/about",
        id: 3,
    },
    {
        name: "Services",
        path: "/services",
        id: 4,
    },
    {
        name: "Contact",
        path: "/contact",
        id: 5,
    },
];
const Navbar = () => {
    return (
        <nav>
            <ul className='flex'>
                {
                    navigationData.map(route => <Link key={route.id} route={route}></Link>)
                }
            </ul>
            {/* <ul className='flex'>
                {
                    navigationData.map((route) => (
                    <li className="mr-10">
                        <a href={route.path}>{route.name}</a>
                    </li>
                ))}
            </ul> */}
            {/* <ul>
                <li className='mr-10'><a href="">Home</a></li>
                <li><a href="">Blog</a></li>
                <li><a href="">FAQ</a></li>
            </ul> */}
        </nav>
    );
};

export default Navbar;