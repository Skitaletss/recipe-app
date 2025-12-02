import React, { Component } from 'react';
import './App.css';
import RecipeHeader from './components/RecipeHeader';
import RecipeImage from './components/RecipeImage';
import IngredientsList from './components/IngredientsList';
import CookingSteps from './components/CookingSteps';
import { Recipe } from './types';

interface AppState {
  recipe: Recipe;
}

class App extends Component<{}, AppState> {
  constructor(props: {}) {
    super(props);
    
    this.state = {
      recipe: {
        name: 'Борщ український',
        description: 'Традиційна українська страва, яка славиться своїм насиченим смаком та яскравим червоним кольором.',
        cookTime: '2 години',
        servings: 6,
        difficulty: 'Середня',
        ingredients: [
          { name: 'Яловичина', amount: '500 г' },
          { name: 'Буряк', amount: '2 шт' },
          { name: 'Капуста', amount: '300 г' },
          { name: 'Картопля', amount: '3 шт' },
          { name: 'Морква', amount: '1 шт' },
          { name: 'Цибуля', amount: '1 шт' },
          { name: 'Томатна паста', amount: '2 ст.л.' },
          { name: 'Часник', amount: '3 зубчики' },
          { name: 'Лавровий лист', amount: '2 шт' },
          { name: 'Олія рослинна', amount: '3 ст.л.' },
          { name: 'Сіль, перець', amount: 'за смаком' },
          { name: 'Сметана', amount: 'для подачі' }
        ],
        steps: [
          'Яловичину помити, нарізати кубиками та варити в 2,5 л води протягом 1 години. Зняти піну.',
          'Буряк очистити та натерти на крупній тертці. Можна нарізати соломкою.',
          'Цибулю та моркву подрібнити. Обсмажити на олії до золотистого кольору.',
          'Додати до цибулі та моркви буряк, томатну пасту. Тушкувати 10 хвилин.',
          'Картоплю очистити та нарізати кубиками. Капусту нашаткувати.',
          'В бульйон додати картоплю, варити 10 хвилин.',
          'Додати капусту, варити ще 10 хвилин.',
          'Додати тушковані овочі (буряк, морква, цибуля), лавровий лист.',
          'Варити ще 10-15 хвилин. Додати подрібнений часник, сіль та перець за смаком.',
          'Дати борщу настоятися 15-20 хвилин під кришкою. Подавати зі сметаною та свіжим хлібом.'
        ],
        image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&h=600&fit=crop&q=80'
      }
    };
  }

  componentDidMount() {
    console.log('Recipe app mounted');
  }

  render() {
    const { recipe } = this.state;

    return (
      <div className="app">
        <div className="container">
          <RecipeHeader recipe={recipe} />
          <RecipeImage image={recipe.image} name={recipe.name} />
          <div className="content-grid">
            <IngredientsList ingredients={recipe.ingredients} />
            <CookingSteps steps={recipe.steps} />
          </div>
        </div>
      </div>
    );
  }
}

export default App;
