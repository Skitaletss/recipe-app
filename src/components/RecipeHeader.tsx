import React, { Component } from 'react';
import { Recipe } from '../types';

interface RecipeHeaderProps {
  recipe: Recipe;
}

class RecipeHeader extends Component<RecipeHeaderProps> {
  render() {
    const { recipe } = this.props;
    
    return (
      <div className="recipe-header">
        <h1>🍽️ {recipe.name}</h1>
        <p className="description">{recipe.description}</p>
        <div className="recipe-meta">
          <span className="meta-item">⏱️ {recipe.cookTime}</span>
          <span className="meta-item">👥 {recipe.servings} порцій</span>
          <span className="meta-item">📊 {recipe.difficulty}</span>
        </div>
      </div>
    );
  }
}

export default RecipeHeader;
