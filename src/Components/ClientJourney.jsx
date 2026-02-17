import React from 'react';
import { ArrowRight, MessageSquare, Settings, Rocket, TrendingUp } from 'lucide-react';
import './ClientJourney.css'; // Make sure to import the CSS file

export default function ClientJourney() {
  const steps = [
    {
      icon: MessageSquare,
      title: "Consultation",
      description: "Share your trading strategy and goals with our experts",
      gradientClass: "step-icon-gradient-1"
    },
    {
      icon: Settings,
      title: "Development",
      description: "We build your custom EA using MQL4, MQL5, or Python",
      gradientClass: "step-icon-gradient-2"
    },
    {
      icon: Rocket,
      title: "Testing & Deploy",
      description: "Rigorous backtesting and live deployment on MT4/MT5",
      gradientClass: "step-icon-gradient-3"
    },
    {
      icon: TrendingUp,
      title: "Support & Optimize",
      description: "Ongoing monitoring and performance optimization",
      gradientClass: "step-icon-gradient-4"
    }
  ];

  return (
    <section className="client-journey-section">
      {/* Decorative Elements - Simplified/Static for CSS */}
      <div className="deco-element deco-top-left">
        <svg width="200" height="200" viewBox="0 0 200 200">
          <circle cx="20" cy="20" r="8" fill="currentColor" />
          <line x1="20" y1="28" x2="20" y2="80" stroke="currentColor" strokeWidth="2" />
          <circle cx="20" cy="80" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
          <line x1="20" y1="80" x2="60" y2="80" stroke="currentColor" strokeWidth="2" />
          <circle cx="60" cy="80" r="5" fill="currentColor" />
          <line x1="65" y1="80" x2="100" y2="80" stroke="currentColor" strokeWidth="2" />
          <rect x="95" y="75" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>

      <div className="deco-element deco-top-right">
        <svg width="250" height="200" viewBox="0 0 250 200">
          <circle cx="230" cy="20" r="12" fill="currentColor" />
          <line x1="230" y1="32" x2="230" y2="100" stroke="currentColor" strokeWidth="2" />
          <line x1="230" y1="100" x2="180" y2="100" stroke="currentColor" strokeWidth="2" />
          <circle cx="180" cy="100" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
          <line x1="174" y1="100" x2="140" y2="100" stroke="currentColor" strokeWidth="2" />
          <circle cx="140" cy="100" r="4" fill="currentColor" />
          <line x1="220" y1="50" x2="190" y2="50" stroke="currentColor" strokeWidth="2" />
          <rect x="185" y="45" width="10" height="10" fill="currentColor" />
        </svg>
      </div>

      <div className="deco-element deco-bottom-left">
        <svg width="200" height="200" viewBox="0 0 200 200">
          <circle cx="20" cy="180" r="10" fill="currentColor" />
          <line x1="30" y1="180" x2="80" y2="180" stroke="currentColor" strokeWidth="2" />
          <circle cx="80" cy="180" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
          <line x1="80" y1="175" x2="80" y2="140" stroke="currentColor" strokeWidth="2" />
          <circle cx="80" cy="140" r="4" fill="currentColor" />
          <line x1="84" y1="140" x2="120" y2="140" stroke="currentColor" strokeWidth="2" />
          <rect x="115" y="135" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>

      <div className="deco-element deco-bottom-right">
        <svg width="250" height="250" viewBox="0 0 250 250">
          <circle cx="230" cy="230" r="14" fill="currentColor" />
          <line x1="216" y1="230" x2="170" y2="230" stroke="currentColor" strokeWidth="2" />
          <circle cx="170" cy="230" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
          <line x1="170" y1="224" x2="170" y2="180" stroke="currentColor" strokeWidth="2" />
          <circle cx="170" cy="180" r="5" fill="currentColor" />
          <line x1="165" y1="180" x2="140" y2="180" stroke="currentColor" strokeWidth="2" />
          <rect x="135" y="175" width="10" height="10" fill="currentColor" />
          <line x1="200" y1="200" x2="200" y2="170" stroke="currentColor" strokeWidth="2" />
          <circle cx="200" cy="170" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>
      
      {/* Additional decorative elements - Converted to simple divs */}
      <div className="deco-dot-1"></div>
      <div className="deco-dot-2"></div>
      <div className="deco-dot-3"></div>
      
      <div className="client-journey-container">
        {/* Header */}
        <div className="journey-header">
          <div className="how-it-works-tag">
            <span className="how-it-works-text">HOW IT WORKS</span>
          </div>
          <h2 className="journey-title">
            Your Path to
            <br />
            <span className="journey-title-automated">
              Automated Trading Success
            </span>
          </h2>
          <p className="journey-subtitle">
            From idea to execution in four simple steps
          </p>
        </div>

        {/* Steps Grid */}
        <div className="steps-grid">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="step-item-wrapper"
              >
                {/* Card */}
                <div className="step-card">
                  {/* Step Number */}
                  <div className="step-number">
                    {index + 1}
                  </div>

                  {/* Icon */}
                  <div className={`step-icon-box ${step.gradientClass}`}>
                    <Icon className="step-icon" />
                  </div>

                  {/* Content */}
                  <h3 className="step-title">
                    {step.title}
                  </h3>
                  <p className="step-description">
                    {step.description}
                  </p>
                </div>

                {/* Connection Arrow (desktop only) */}
                {index < steps.length - 1 && (
                  <div className="step-arrow-connector">
                    <ArrowRight className="step-arrow-icon" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="journey-cta-container">
          <button className="journey-cta-button">
            Start Your Project
            <ArrowRight className="journey-cta-icon" />
          </button>
        </div>
      </div>
    </section>
  );
}