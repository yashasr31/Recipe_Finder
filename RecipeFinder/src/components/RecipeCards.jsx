import React from 'react'
import { useNavigate } from 'react-router-dom'

const RecipeCard = ({ item }) => {

    let navigate = useNavigate()
    let {strMealThumb,strCategory,strMeal,idMeal} = item

    let handlenavigate = () => {
        navigate(`/recipes/${idMeal}`)
    }
    return (
        <div className='card'>

            <div className='imageBox'>

                <img src={strMealThumb} alt="" />

                <div className='overlay'></div>

                <span className='category'>
                    {strCategory}
                </span>

            </div>

            <div className='recipeContent'>

                <h2>{strMeal}</h2>

                <p>
                    Simple homemade recipe with rich flavor and easy cooking steps for daily meals.
                </p>

                <div className='bottomContent'>

                    <span className='recipeTag'>
                        Easy Recipe
                    </span>

                    <button onClick={handlenavigate}>
                        View
                    </button>

                </div>

            </div>

        </div>
    )
}

export default RecipeCard