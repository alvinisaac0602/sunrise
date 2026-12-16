import { useState } from 'react'
import './App.css'

const navigation = [
  { label: 'Home', path: '/' },
  { label: 'Investment goals', path: '/goals' },
  { label: 'Payments', path: '/payment' },
  { label: 'About us', path: '/about' },
  { label: 'FAQs', path: '/faqs' },
  { label: 'Contact', path: '/contact' },
]

const goals = [
  {
    number: '01',
    name: 'Rent',
    description:
      'Plan ahead for rental obligations and future housing expenses. Consider the amount you may need, when it may be needed, and how this goal fits alongside your other financial priorities.',
  },
  {
    number: '02',
    name: 'Buy a house',
    description:
      'Give a future home purchase a clear place in your financial plans. Think through your preferred timeframe and the costs that may be involved before considering any product.',
  },
  {
    number: '03',
    name: 'Buy a car',
    description:
      'Organize your plans around a future vehicle purchase, including when you might need it and what other expenses could affect your budget.',
  },
  {
    number: '04',
    name: 'Buy land',
    description:
      'Set a longer-term objective for acquiring land for a future home or another purpose. Take time to consider your intended use, timing, and the costs of ownership.',
  },
  {
    number: '05',
    name: 'Retirement',
    description:
      'Think ahead about the financial goals you may have later in life. Your priorities and time horizon are personal, so review any future product information carefully.',
  },
]

const faqs = [
  {
    question: 'What is goal-based investment planning?',
    answer:
      'Goal-based planning begins by identifying a personal objective and considering the timeframe and resources associated with it. It can help organize questions and priorities, but it does not remove investment risk or guarantee that a goal will be reached. A product should be assessed against your own circumstances and its complete terms.',
  },
  {
    question: 'What products are available through this website?',
    answer:
      'No investment product is currently being offered through this website. The goal descriptions are informational only. Product documentation, eligibility rules, rates, and terms will need to be reviewed and approved before an offer can be presented.',
  },
  {
    question: 'Are investment rates and returns available yet?',
    answer:
      'No approved rates or return assumptions are published here. Rates and calculation conventions must be reviewed before they can be used. If a calculator is introduced later, it will explain its assumptions and label projections clearly; projected results will not be presented as guaranteed returns.',
  },
  {
    question: 'How would a future calculator work?',
    answer:
      'A future calculator may let visitors choose a goal, enter an amount, and select a term. It is not active because product rates and calculation methods have not been approved. No example figures on this website should be treated as an offer or a promise of performance.',
  },
  {
    question: 'How do withdrawals and investment maturity work?',
    answer:
      'Withdrawal access and maturity conditions depend on the terms of a specific approved product. Those conditions, including any limits, fees, dates, and processing requirements, should be disclosed before an investor makes a commitment. No withdrawal or maturity service is currently available through this website.',
  },
  {
    question: 'Are returns guaranteed or is principal protected?',
    answer:
      'This website makes no promise that an investment will earn a particular return or that principal will be protected. Investments can involve loss and other risks. Review the formal disclosures for any future product and seek independent advice if you need help assessing its suitability.',
  },
  {
    question: 'Can I create an investor account now?',
    answer:
      'Investor registration and account access are not available in this website phase. Any future onboarding process will need to explain the required information, verification steps, account terms, and privacy protections before registration begins.',
  },
  {
    question: 'Can I make a payment or deposit through this website?',
    answer:
      'No. The Payments page is a visual interface only. It does not collect payment details, accept deposits, or process transactions. Do not send funds based on information on this website.',
  },
  {
    question: 'How can I contact Sun River?',
    answer:
      'Verified contact channels have not yet been published on this website. The Contact page will be updated when official details are confirmed. We do not want to display unverified telephone numbers, email addresses, or office information.',
  },
]

function Brand({ footer = false }) {
  return (
    <a className="brand" href="/" aria-label="Sun River home">
      <svg className="brand-mark" viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="13" r="7" />
        <path d="M5 25c5-4 10-4 15 0s10 4 15 0M5 32c5-4 10-4 15 0s10 4 15 0" />
      </svg>
      <span className="brand-name">
        SUN RIVER
        {footer && <span className="brand-caption">REAL ESTATE &amp; PLANNING</span>}
      </span>
    </a>
  )
}

function SiteHeader({ activePath }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand />
        <nav className="header-nav" aria-label="Main navigation">
          {navigation.map(({ label, path }) => (
            <a
              aria-current={path === activePath ? 'page' : undefined}
              href={path}
              key={path}
            >
              {label}
            </a>
          ))}
        </nav>
        <a className="button button-small button-outline header-cta" href="/payment">
          Payment options
        </a>
      </div>
    </header>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-wrap footer-main">
        <div className="footer-brand">
          <Brand footer />
          <p>
            A considered approach to planning around important life goals,
            with clear information at every step.
          </p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <span className="footer-heading">Explore</span>
          {navigation.slice(1).map(({ label, path }) => (
            <a href={path} key={path}>{label}</a>
          ))}
        </nav>
        <div className="footer-disclosure">
          <span className="footer-heading">Important information</span>
          <p>
            All investments involve risk, including the possible loss of
            capital. Product details, rates, terms, and availability are
            subject to review and approval. Content on this website is general
            information only; it is not an offer, personal financial advice,
            or a guarantee of returns.
          </p>
        </div>
      </div>
      <div className="section-wrap footer-bottom">
        <span>© {new Date().getFullYear()} Sun River</span>
        <span>Information on this website is for general purposes only.</span>
      </div>
    </footer>
  )
}

function PageHeading({ eyebrow, title, description }) {
  return (
    <div className="page-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {description && <p className="page-intro">{description}</p>}
    </div>
  )
}

function HomePage() {
  return (
    <>
      <section className="hero section-wrap">
        <div className="hero-copy">
          <p className="eyebrow"><span /> REAL ESTATE &amp; GOAL-BASED PLANNING</p>
          <h1>Build your future, one financial goal at a time.</h1>
          <p className="hero-description">
            Sun River is shaping a thoughtful way to plan toward life&apos;s
            important goals through real-estate-related opportunities. We want
            people to be able to start with what matters to them, take time to
            understand the options, and make decisions with a clear view of the
            information available.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="/goals">
              Explore investment goals <span aria-hidden="true">→</span>
            </a>
            <a className="text-link" href="/about">
              Learn about Sun River <span aria-hidden="true">↗</span>
            </a>
          </div>
          <p className="hero-note">
            Product terms, rates, and availability are not yet published.
            Details will be shared only after the required financial and legal
            review.
          </p>
        </div>
        <div className="hero-visual">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85"
            alt="Bright contemporary home framed by greenery"
            fetchPriority="high"
          />
          <div className="image-caption">
            <span className="caption-mark" aria-hidden="true">✳</span>
            <span>
              <strong>Plan with purpose</strong>
              <small>A considered approach to future goals</small>
            </span>
          </div>
        </div>
      </section>

      <section className="intro-band" aria-label="Sun River approach">
        <div className="section-wrap intro-grid">
          <p>Begin with a goal that reflects your own priorities and plans.</p>
          <span className="intro-divider" aria-hidden="true" />
          <p>Take time to understand the terms before making a decision.</p>
          <span className="intro-divider" aria-hidden="true" />
          <p>Consider risks carefully; no return is promised or guaranteed.</p>
        </div>
      </section>

      <section className="home-goals-section">
        <div className="section-wrap">
          <div className="section-heading section-heading-row">
            <div>
              <p className="eyebrow">GOALS THAT GUIDE YOUR PLANS</p>
              <h2>Start with what you want to make possible.</h2>
            </div>
            <p className="section-intro">
              Housing, transport, land, and retirement can each call for
              different priorities and timelines. Explore these goal areas as
              planning prompts—not as available investment offers.
            </p>
          </div>
          <div className="goal-grid home-goal-grid">
            {goals.map((goal) => (
              <article className="goal-card" key={goal.number}>
                <div className="goal-card-top">
                  <span className="goal-number">{goal.number}</span>
                  <span className="goal-arrow" aria-hidden="true">↗</span>
                </div>
                <h3>{goal.name}</h3>
                <p>{goal.description}</p>
                <span className="goal-status">Planning area</span>
              </article>
            ))}
          </div>
          <div className="home-goals-footer">
            <p>
              Product availability, investment terms, eligibility, and rates
              remain subject to review and approval.
            </p>
            <a className="text-link" href="/goals">
              Read about each goal <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <section className="section-wrap process-section">
        <div className="section-heading">
          <p className="eyebrow">A CLEARER WAY TO PLAN</p>
          <h2>Start with the goal. Take time with the details.</h2>
          <p className="section-intro process-intro">
            A considered financial decision takes more than a target amount.
            Understanding the product, its conditions, and its risks is an
            important part of deciding whether it fits your needs.
          </p>
        </div>
        <div className="process-grid">
          <article className="process-item">
            <span className="process-number">01</span>
            <h3>Choose a goal</h3>
            <p>
              Decide what you are planning for and the timeframe you have in
              mind. Consider how this goal relates to your wider financial
              commitments and priorities.
            </p>
          </article>
          <article className="process-item">
            <span className="process-number">02</span>
            <h3>Review the information</h3>
            <p>
              Read the product terms, applicable fees, risks, and withdrawal
              conditions. Ask questions about anything you do not understand
              before considering a commitment.
            </p>
          </article>
          <article className="process-item">
            <span className="process-number">03</span>
            <h3>Make an informed choice</h3>
            <p>
              Compare the information with your own circumstances. Take the
              time you need, and consider independent professional advice
              where appropriate.
            </p>
          </article>
        </div>
      </section>

      <section className="calculator-section">
        <div className="section-wrap calculator-panel">
          <div className="calculator-copy">
            <p className="eyebrow">PLAN WITH CLARITY</p>
            <h2>A calculator built on approved information.</h2>
            <p>
              A calculator can be useful when its assumptions are clear and
              based on approved product information. Sun River is preparing
              this feature, but it will remain unavailable until the relevant
              rates, terms, and calculation methods have been reviewed and
              approved.
            </p>
            <span className="status-pill"><span /> Not yet available</span>
          </div>
          <div className="calculator-placeholder" aria-label="Calculator not yet available">
            <div className="placeholder-top">
              <span>Potential earnings</span>
              <span className="placeholder-lock" aria-hidden="true">○</span>
            </div>
            <div className="placeholder-line placeholder-line-wide" />
            <div className="placeholder-line" />
            <div className="placeholder-result">
              <span>Calculation preview</span>
              <strong>Available after approval</strong>
            </div>
            <button className="button button-disabled" type="button" disabled>
              Calculator coming soon
            </button>
          </div>
        </div>
      </section>

      <section className="section-wrap dashboard-section">
        <div className="dashboard-copy">
          <p className="eyebrow">INVESTOR EXPERIENCE</p>
          <h2>A clear view of your plan, when it is ready.</h2>
          <p>
            Investor accounts and portfolio tools are part of a future
            development phase. A future portal may bring relevant account
            information together, but it will only be introduced when account
            access, onboarding, privacy, and compliance processes are ready.
            No account or investment records are shown here.
          </p>
        </div>
        <div className="dashboard-card">
          <div className="dashboard-card-header">
            <span className="dashboard-dot" />
            <span>Investor overview</span>
            <span className="dashboard-preview-label">PREVIEW</span>
          </div>
          <div className="dashboard-empty">
            <span className="dashboard-empty-icon" aria-hidden="true">↗</span>
            <strong>Your plan overview</strong>
            <p>
              Portfolio tools will appear here in a future phase. This preview
              contains no investor data or financial records.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}

function GoalsPage() {
  return (
    <section className="content-page section-wrap">
      <PageHeading
        eyebrow="INVESTMENT GOALS"
        title="What are you working toward?"
        description="A clear goal can help organize the questions you want to ask and the timeframe you want to consider. Explore these common planning areas, then review the important information before making any financial decision."
      />
      <p className="goals-context">
        The goal areas below are provided to help you think about your priorities.
        They are not active investment products, and they do not include approved
        rates, minimum amounts, durations, or withdrawal conditions. Those details
        must be confirmed and disclosed before any product can be presented as
        available.
      </p>
      <div className="goal-grid">
        {goals.map((goal) => (
          <article className="goal-card" key={goal.number}>
            <div className="goal-card-top">
              <span className="goal-number">{goal.number}</span>
              <span className="goal-arrow" aria-hidden="true">↗</span>
            </div>
            <h2>{goal.name}</h2>
            <p>{goal.description}</p>
            <span className="goal-status">Planning area · product pending review</span>
          </article>
        ))}
      </div>
      <div className="page-disclosure">
        These descriptions are general information only. No investment product,
        return, rate, or offer is being made on this page. Do not send funds
        based on these descriptions.
      </div>
    </section>
  )
}

function AboutPage() {
  return (
    <section className="content-page section-wrap">
      <PageHeading
        eyebrow="ABOUT SUN RIVER"
        title="Make room for the goals that matter."
        description="Sun River is developing a goal-based approach to real estate and financial planning, with an emphasis on clear information and careful consideration."
      />
      <div className="about-page-copy">
        <p>
          The aim is to help people think clearly about what they are working
          toward and understand the information available to them. A financial
          goal can be deeply personal, and the path toward it may depend on
          many factors: timing, affordability, changing circumstances, and
          tolerance for risk.
        </p>
        <p>
          We believe decisions should begin with clear product details,
          understandable terms, and an honest view of risk. Information should
          make it easier for people to ask useful questions, compare the
          available options, and decide whether something is appropriate for
          their own circumstances.
        </p>
        <p>
          This website is an early step in that work. It introduces the
          planning areas Sun River is considering, but it does not yet provide
          active investment products, investor accounts, payment services, or
          personalized financial advice.
        </p>
        <p>
          Product terms, rates, eligibility, and service details will be shared
          only after the appropriate financial, legal, and operational review.
          Until then, the information here should be treated as general
          background—not as a recommendation, invitation to invest, or promise
          of an outcome.
        </p>
      </div>
      <div className="about-principles">
        <article>
          <span className="process-number">01</span>
          <h2>Goals before numbers</h2>
          <p>
            Start by defining what matters to you. Different people have
            different needs, timeframes, and responsibilities, so no single
            planning approach should be assumed to fit everyone.
          </p>
        </article>
        <article>
          <span className="process-number">02</span>
          <h2>Clarity before commitment</h2>
          <p>
            Understand the terms, risks, fees, and conditions before making a
            decision. Important details should be accessible before anyone is
            asked to make a financial commitment.
          </p>
        </article>
        <article>
          <span className="process-number">03</span>
          <h2>Responsible communication</h2>
          <p>
            Product information should be presented accurately and in context.
            Projections should explain their assumptions and must never be
            confused with guaranteed or realized performance.
          </p>
        </article>
      </div>
      <div className="page-disclosure about-disclosure">
        Nothing on this page confirms a regulatory licence, approval, property
        ownership, insurance, partnership, or investment performance.
      </div>
    </section>
  )
}

function FaqPage() {
  return (
    <section className="content-page section-wrap faq-page">
      <PageHeading
        eyebrow="FREQUENTLY ASKED QUESTIONS"
        title="Questions, answered clearly."
        description="Find general information about Sun River’s current website, the goal areas shown here, and what is not yet available. Product-specific terms and disclosures will be published only after they have been reviewed."
      />
      <div className="faq-list">
        {faqs.map((faq) => (
          <details className="faq-item" key={faq.question}>
            <summary>{faq.question}<span aria-hidden="true">+</span></summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function ContactPage() {
  return (
    <section className="content-page section-wrap contact-page">
      <PageHeading
        eyebrow="CONTACT SUN RIVER"
        title="We would like to hear from you."
        description="We want people to be able to reach the right team with clear questions and receive accurate information. Sun River’s official contact channels are being prepared and will be added here when confirmed."
      />
      <div className="contact-card">
        <span className="caption-mark" aria-hidden="true">✳</span>
        <div>
          <h2>Official contact details will be published here</h2>
          <p>
            We are not displaying a telephone number, email address, office
            location, or social account until those details have been verified.
            This helps avoid directing enquiries to an incorrect or unofficial
            channel. Please return to this page for confirmed contact
            information.
          </p>
          <p>
            When contact channels are available, this page can also explain
            which types of enquiries they support and what information may be
            needed to help respond. Do not send payment details, passwords, or
            sensitive identity documents through an unverified channel.
          </p>
        </div>
      </div>
    </section>
  )
}

function formatAmount(value) {
  const digits = value.replace(/\D/g, '')
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

function PaymentPage() {
  const [goal, setGoal] = useState('')
  const [amount, setAmount] = useState('')
  const [method, setMethod] = useState('')

  const selectedGoal = goals.find((item) => item.name === goal)
  const paymentMethods = [
    {
      id: 'airtel',
      name: 'Airtel Money',
      detail: 'Mobile money',
      logo: '/payment-airtel.svg',
    },
    {
      id: 'mtn',
      name: 'MTN MoMo',
      detail: 'Mobile money',
      logo: '/payment-mtn.svg',
    },
    {
      id: 'visa',
      name: 'Visa card',
      detail: 'Credit or debit card',
      logo: '/payment-visa.svg',
    },
  ]
  const selectedMethod = paymentMethods.find((item) => item.id === method)

  return (
    <section className="content-page section-wrap payment-page">
      <PageHeading
        eyebrow="PAYMENT"
        title="Choose how you would like to pay."
        description="Select a payment method and review the details before continuing. Airtel Money, MTN MoMo, and Visa are shown here as interface options."
      />

      <div className="payment-warning" role="note">
        <span className="payment-warning-icon" aria-hidden="true">!</span>
        <div>
          <strong>Payments are not available yet</strong>
          <p>
            This page is a visual interface only. It is not connected to a
            payment service, does not submit transactions, and cannot charge
            you. Do not enter real phone, card, PIN, or password details.
          </p>
        </div>
      </div>

      <div className="payment-layout">
        <form className="payment-form" onSubmit={(event) => event.preventDefault()}>
          <div className="payment-form-heading">
            <p className="eyebrow">PAYMENT DETAILS</p>
            <h2>Enter payment details</h2>
            <p>
              Choose a planning goal and amount, then select your preferred
              payment method. The fields below are for display only and will
              not send information anywhere.
            </p>
          </div>

          <label className="payment-field" htmlFor="payment-goal">
            <span>Planning goal</span>
            <select
              id="payment-goal"
              value={goal}
              onChange={(event) => setGoal(event.target.value)}
            >
              <option value="">Choose a planning goal</option>
              {goals.map((item) => (
                <option key={item.number} value={item.name}>{item.name}</option>
              ))}
            </select>
            <small>Planning areas only; no investment products are currently available.</small>
          </label>

          <label className="payment-field" htmlFor="payment-amount">
            <span>Amount</span>
            <div className="amount-input">
              <span>UGX</span>
              <input
                autoComplete="off"
                id="payment-amount"
                inputMode="numeric"
                onChange={(event) => setAmount(event.target.value.replace(/\D/g, ''))}
                placeholder="Enter an amount"
                type="text"
                value={amount}
              />
            </div>
            <small>Enter an amount to view the layout. No payment will be initiated.</small>
          </label>

          <fieldset className="payment-methods">
            <legend>Payment method</legend>
            <p>Select one of the displayed options.</p>
            <div className="payment-method-list">
              {paymentMethods.map((item) => (
                <label
                  className={`payment-method payment-${item.id}${method === item.id ? ' selected' : ''}`}
                  key={item.id}
                >
                  <input
                    checked={method === item.id}
                    name="payment-method"
                    onChange={() => setMethod(item.id)}
                    type="radio"
                    value={item.id}
                  />
                  <img className={`payment-logo payment-logo-${item.id}`} src={item.logo} alt="" />
                  <span className="method-copy">
                    <strong>{item.name}</strong>
                    <small>{item.detail}</small>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          {selectedMethod && (
            <div className={`provider-details provider-${method}`} aria-live="polite">
              <div className="provider-details-heading">
                <img
                  className={`payment-logo payment-logo-${selectedMethod.id}`}
                  src={selectedMethod.logo}
                  alt=""
                />
                <span>
                  <strong>{selectedMethod.name}</strong>
                  <small>{selectedMethod.detail}</small>
                </span>
              </div>
              {method === 'visa' ? (
                <div className="card-field-preview" aria-label="Visa card fields illustration">
                  <div className="static-payment-field">
                    <span>Card number</span>
                    <strong>Available when payments are enabled</strong>
                  </div>
                  <div className="static-payment-field">
                    <span>Expiry date</span>
                    <strong>MM / YY</strong>
                  </div>
                  <div className="static-payment-field">
                    <span>Security code</span>
                    <strong>•••</strong>
                  </div>
                </div>
              ) : (
                <div className="mobile-money-preview">
                  <div className="static-payment-field">
                    <span>Mobile number</span>
                    <strong>Available when payments are enabled</strong>
                  </div>
                  <p>
                    A payment prompt and confirmation steps can be shown here
                    once this method is connected and ready.
                  </p>
                </div>
              )}
            </div>
          )}

          <button className="button button-disabled payment-submit" disabled type="submit">
            Continue
          </button>
          <p className="payment-form-note">
            Continuing is disabled until the relevant product approvals,
            payment setup, and transaction verification are in place.
          </p>
        </form>

        <aside className="payment-summary" aria-label="Payment summary">
          <p className="eyebrow">ORDER SUMMARY</p>
          <h2>Your selections</h2>
          <dl>
            <div>
              <dt>Planning goal</dt>
              <dd>{selectedGoal ? selectedGoal.name : 'Not selected'}</dd>
            </div>
            <div>
              <dt>Amount</dt>
              <dd>{amount ? `UGX ${formatAmount(amount)}` : 'Not entered'}</dd>
            </div>
            <div>
              <dt>Payment method</dt>
              <dd>
                {paymentMethods.find((item) => item.id === method)?.name || 'Not selected'}
              </dd>
            </div>
          </dl>
          <div className="payment-total">
            <span>Total</span>
            <strong>Not calculated</strong>
          </div>
          <p>
            A final total cannot be shown until product pricing, fees, and
            transaction terms are approved and configured.
          </p>
        </aside>
      </div>
    </section>
  )
}

function NotFoundPage() {
  return (
    <section className="content-page section-wrap not-found-page">
      <PageHeading
        eyebrow="PAGE NOT FOUND"
        title="This page isn't available."
        description="The link may have changed. Return to the homepage to continue."
      />
      <a className="button button-primary" href="/">Back to home</a>
    </section>
  )
}

function App() {
  const activePath = window.location.pathname.replace(/\/+$/, '') || '/'
  const pages = {
    '/': <HomePage />,
    '/goals': <GoalsPage />,
    '/payment': <PaymentPage />,
    '/about': <AboutPage />,
    '/faqs': <FaqPage />,
    '/contact': <ContactPage />,
  }

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader activePath={activePath} />
      <main id="main-content">
        {pages[activePath] || <NotFoundPage />}
      </main>
      <SiteFooter />
    </div>
  )
}

export default App
