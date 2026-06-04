import axios from 'axios'
import React, { useEffect, useRef, useState } from 'react'
import RecipeCard from '../components/RecipeCards'

const Recipes = () => {

    let [recipes, setRecipes] = useState([])
    let [search, setSearch] = useState('')

    let inputRef = useRef()

    let fetchApi = async () => {

        let res = await axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`)

        setRecipes(res.data.meals)
    }

    useEffect(() => {
        fetchApi()
    }, [])

    let handlesearch = (e) => {
        setSearch(e.target.value)
    }

    return (
        <div className='recipesPage'>

            <div className='topSection'>

                <div className='textContent'>

                    <h1>Explore Recipes</h1>

                    <p>
                        Search and discover delicious recipes for your daily cooking.
                    </p>

                </div>

                <div className='searchBox'>

                    <input
                        ref={inputRef}
                        type='text'
                        placeholder='Search Recipes...'
                        value={search}
                        onChange={handlesearch}
                    />

                    <button onClick={fetchApi}>
                        Search
                    </button>

                </div>

            </div>

            <div className='recipeCount'>

                <h3>
                    Total Recipes : {recipes.length}
                </h3>

            </div>

            <div className='cardContainer'>

                {
                    recipes.length > 0 ?

                        recipes.map((item,index) => {
                            
                            return <RecipeCard key={index} item={item} />
                        })

                        :

                        <div className='emptyRecipes'>

                            <h2>No Recipes Found</h2>

                            <p>
                                Try searching with another recipe name.
                            </p>

                        </div>
                }

            </div>

        </div>
    )
}

export default Recipes