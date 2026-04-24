import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './PricingPage.css';

const plans = [
  {
    name: 'Free',
    price: { monthly: 0, yearly: 0 },
    description: 'Start your learning journey for free',
    icon: '🌱',
    color: '#10b981',
    features: [
      '5 free courses access',
      'Community forum access',
      'Basic learning paths',
      'Course preview videos',
      'Certificate of completion (free courses)',
    ],
    notIncluded: [
      'Premium courses',
      'Mentor support',
      'Job placement assistance',
      'Live sessions',
    ],
    cta: 'Get Started Free',
    href: '/register',
  },
  {
    name: 'Pro',
    price: { monthly: 999, yearly: 7999 },
    description: 'Perfect for individual learners',
    icon: '🚀',
    color: '#6c63ff',
    popular: true,
    features: [
      'Access to ALL 100+ courses',
      'New courses added monthly',
      'Downloadable resources',
      'Certificate of completion',
      'Community + Discord access',
      'Priority email support',
      '2 live Q&A sessions/month',
      'Project-based learning',
    ],
    notIncluded: [
      '1-on-1 mentor sessions',
      'Job placement assistance',
    ],
    cta: 'Start Pro Plan',
    href: '/register?plan=pro',
  },
  {
    name: 'Enterprise',
    price: { monthly: 2999, yearly: 24999 },
    description: 'For teams and organizations',
    icon: '🏢',
    color: '#ec4899',
    features: [
      'Everything in Pro',
      'Up to 25 team members',
      'Team analytics dashboard',
      '4 live Q&A sessions/month',
      '2 x 1-on-1 mentor sessions/month',
      'Custom learning paths',
      'Job placement assistance',
      'Resume & interview prep',
      'Dedicated account manager',
      'Priority 24/7 support',
    ],
    notIncluded: [],
    cta: 'Contact Sales',
    href: '/contact',
  },
];

const faqs = [
  { q: 'Can I cancel anytime?', a: 'Yes! You can cancel your subscription at any time. Your access continues until the end of the billing period.' },
  { q: 'Is there a free trial?', a: 'We offer a 7-day free trial for the Pro plan. No credit card required to start.' },
  { q: 'Do you offer refunds?', a: 'Yes, we offer a 30-day money-back guarantee. If you are not satisfied, we will refund you — no questions asked.' },
  { q: 'Can I switch plans?', a: 'Absolutely! You can upgrade or downgrade your plan at any time from your account settings.' },
  { q: 'Are certificates included?', a: 'Yes! All plans include certificates of completion. Pro and Enterprise certificates are recognized by top tech companies.' },
  { q: 'Do you offer student discounts?', a: 'Yes! Students get 50% off on all paid plans. Contact us with your student ID to avail the discount.' },
];

const PricingPage = () => {
  const [billing, setBilling] = useState('yearly');

  return (
    <div className="pricing-page">
      {/* Hero */}
      <div className="pricing-hero">
        <div className="container">
          <div className="badge">💎 Pricing</div>
          <h1>Simple, Transparent Pricing</h1>
          <p>Invest in your career. Cancel anytime.</p>

          <div className="billing-toggle">
            <button
              className={billing === 'monthly' ? 'active' : ''}
              onClick={() => setBilling('monthly')}
            >Monthly</button>
            <button
              className={billing === 'yearly' ? 'active' : ''}
              onClick={() => setBilling('yearly')}
            >Yearly <span className="save-badge">Save 33%</span></button>
          </div>
        </div>
      </div>

      {/* Plans */}
      <div className="container">
        <div className="plans-grid">
          {plans.map(plan => (
            <div key={plan.name} className={`plan-card ${plan.popular ? 'popular' : ''}`} style={{ '--plan-color': plan.color }}>
              {plan.popular && <div className="popular-badge">⭐ Most Popular</div>}
              <div className="plan-header">
                <span className="plan-icon">{plan.icon}</span>
                <h2 className="plan-name" style={{ color: plan.color }}>{plan.name}</h2>
                <p className="plan-desc">{plan.description}</p>
                <div className="plan-price">
                  <span className="currency">₹</span>
                  <span className="amount">{plan.price[billing].toLocaleString()}</span>
                  <span className="period">/{billing === 'monthly' ? 'mo' : 'yr'}</span>
                </div>
                {billing === 'yearly' && plan.price.monthly > 0 && (
                  <p className="monthly-equiv">₹{Math.round(plan.price.yearly / 12).toLocaleString()}/month</p>
                )}
              </div>

              <Link to={plan.href} className="plan-cta" style={{ background: plan.color }}>
                {plan.cta} →
              </Link>

              <div className="plan-features">
                <p className="features-title">What's included:</p>
                <ul>
                  {plan.features.map(f => (
                    <li key={f} className="included">
                      <span className="check">✓</span> {f}
                    </li>
                  ))}
                  {plan.notIncluded.map(f => (
                    <li key={f} className="not-included">
                      <span className="cross">✗</span> {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Comparison note */}
        <div className="pricing-note">
          <p>🔒 All plans include SSL security, data privacy protection, and 99.9% uptime guarantee</p>
          <p>💳 Accept UPI, Credit/Debit Cards, Net Banking, and EMI options</p>
        </div>

        {/* FAQ */}
        <div className="pricing-faq">
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '16px' }}>Frequently Asked Questions</h2>
          <p className="section-subtitle" style={{ textAlign: 'center' }}>Everything you need to know about pricing</p>
          <div className="faq-grid">
            {faqs.map((faq, i) => (
              <div key={i} className="faq-item">
                <h4>{faq.q}</h4>
                <p>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingPage;
