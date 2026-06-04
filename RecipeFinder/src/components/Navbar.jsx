import React, { useContext } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Navbar = () => {

    let { appName } = useContext(AppContext)

    let location = useLocation()

    return (
        <div className='navbar'>

            <div className='logo'>
                <h2>{appName}</h2>
            </div>

            <div className='navLinks'>

                <Link
                    className={location.pathname === '/' }
                    to='/'
                >
                    Home
                </Link>

                <Link
                    className={location.pathname === '/recipes'}
                    to='/recipes'
                >
                    Recipes
                </Link>

            </div>

        </div>
    )
}

export default Navbar