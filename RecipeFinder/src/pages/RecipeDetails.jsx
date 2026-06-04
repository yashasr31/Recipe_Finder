import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const RecipeDetails = () => {

    let { id } = useParams()

    let navigate = useNavigate()

    let [recipe, setRecipe] = useState({})

    let fetchOneRecipe = async () => {

        let res = await axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)

        setRecipe(res.data.meals[0])
    }

    useEffect(() => {
        fetchOneRecipe()
    }, [])

    let handlenavigate = () => {
        navigate('/recipes')
    }

    return (
        <div className='details'>

            <div className='leftDetails'>

                <img src={recipe.strMealThumb} alt="" />

            </div>

            <div className='rightDetails'>

                <span>{recipe.strCategory}</span>

                <h1>{recipe.strMeal}</h1>

                <p>
                    {recipe.strInstructions}
                </p>

                <button onClick={handlenavigate}>
                    Back To Recipes
                </button>

            </div>

        </div>
    )
}

export default RecipeDetails