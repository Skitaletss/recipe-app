import React, { Component } from 'react';

interface RecipeImageProps {
  image: string;
  name: string;
}

class RecipeImage extends Component<RecipeImageProps> {
  render() {
    const { image, name } = this.props;
    
    return (
      <div className="recipe-image">
        <img src={image} alt={name} />
      </div>
    );
  }
}

export default RecipeImage;
