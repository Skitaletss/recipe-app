import React, { Component } from 'react';
import { Ingredient } from '../types';

interface IngredientsListProps {
  ingredients: Ingredient[];
}

class IngredientsList extends Component<IngredientsListProps> {
  render() {
    const { ingredients } = this.props;
    
    return (
      <div className="card">
        <h2>🥘 Інгредієнти</h2>
        <ul className="ingredients-list">
          {ingredients.map((ingredient, index) => (
            <li key={index}>
              <span className="ingredient-name">{ingredient.name}</span>
              <span className="ingredient-amount">{ingredient.amount}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}

export default IngredientsList;
