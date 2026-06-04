import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {

    let navigate = useNavigate()

    let handlenavigate = () => {
        navigate('/recipes')
    }

    return (
        <div className='home'>

            <div className='leftHome'>

                <h1>
                    Find Simple & Tasty Recipes For Everyday Cooking
                </h1>

                <p>
                    Explore different food recipes, cooking ideas and quick meals from around the world.
                </p>

                <button onClick={handlenavigate}>
                    Explore Recipes
                </button>

            </div>

            <div className='rightHome'>

                <img
                    src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1170&auto=format&fit=crop'
                    alt=''
                />

            </div>

        </div>
    )
}

export default Home