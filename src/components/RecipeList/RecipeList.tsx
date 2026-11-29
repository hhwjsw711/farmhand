import React, { useState } from 'react'

import SearchBar from '../SearchBar/index.js'
import Recipe from '../Recipe/index.js'

export function RecipeList({
  allRecipes,
  learnedRecipes,
}: {
  allRecipes: Record<string, farmhand.recipe>
  learnedRecipes: string[]
}) {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredRecipes = searchQuery
    ? learnedRecipes.filter((recipeId: string) =>
        allRecipes[recipeId]?.name
          ?.toLowerCase()
          .includes(searchQuery.toLowerCase())
      )
    : learnedRecipes

  const numLearnedRecipes = filteredRecipes.length
  const totalRecipes = Object.keys(allRecipes).length

  return (
    <>
      <h3>
        已学会配方（{numLearnedRecipes} / {totalRecipes}）
      </h3>
      {learnedRecipes.length > 0 && (
        <SearchBar placeholder="搜索配方…" onSearch={setSearchQuery} />
      )}
      {filteredRecipes.length > 0 && (
        <ul className="card-list">
          {filteredRecipes.map((recipeId: string) => (
            <li key={recipeId}>
              <Recipe
                {...{
                  recipe: allRecipes[recipeId],
                }}
              />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
