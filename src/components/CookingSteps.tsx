import React, { Component } from 'react';

interface CookingStepsProps {
  steps: string[];
}

class CookingSteps extends Component<CookingStepsProps> {
  render() {
    const { steps } = this.props;
    
    return (
      <div className="card">
        <h2>👨‍🍳 Приготування</h2>
        <ol className="cooking-steps">
          {steps.map((step, index) => (
            <li key={index}>
              <span className="step-number">Крок {index + 1}</span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </div>
    );
  }
}

export default CookingSteps;
