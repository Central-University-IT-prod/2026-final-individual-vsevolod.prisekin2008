export const getCreditsStyles = (starsShadow: string) => `
  @import url('https://fonts.googleapis.com/css2?family=Pathway+Gothic+One&display=swap');

  .star-wars-font {
      font-family: 'Pathway Gothic One', sans-serif;
  }

  /* Logo */
  .logo-container {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 100%;
      text-align: center;
      opacity: 0;
      animation: logoAnim 4s ease-out 0s forwards;
      pointer-events: none;
  }

  .game-logo {
      font-family: 'Arial Black', sans-serif;
      text-transform: uppercase;
      line-height: 0.8;
      color: #FFE81F;
      -webkit-text-stroke: 2px #d4b80a;
      transform: scale(2);
      opacity: 0;
  }

  @keyframes logoAnim {
      0% { transform: translate(-50%, -50%) scale(2); opacity: 0; }
      20% { opacity: 1; }
      80% { opacity: 1; }
      100% { transform: translate(-50%, -50%) scale(0.1); opacity: 0; }
  }

  /* Crawl */
  .crawl-container {
      perspective: 1200px; /* Even flatter to keep top wide */
      height: 100%;
      width: 100%;
      position: relative;
      overflow: hidden;
      display: flex;
      justify-content: center;
  }

  .crawl-content {
      position: absolute;
      top: 100%; 
      width: 98%; 
      max-width: none;
      text-align: justify;
      transform-origin: 50% 100%;
      animation: crawl 60s linear forwards; 
      color: #FFE81F;
      font-weight: 700;
      font-size: 8rem; 
      line-height: 1.2;
      letter-spacing: 0.05em;
      padding: 0 1%;
      will-change: transform; /* Performance optimization */
  }
  
  .crawl-title-sm {
      font-size: 0.8em; 
      margin-bottom: 0.5em;
      text-align: center;
  }
  
  .crawl-title-lg {
      font-size: 1.5em; 
      margin-bottom: 1em;
      text-align: center;
      text-transform: uppercase;
  }

  @keyframes crawl {
      0% {
          top: 100%; 
          transform: rotateX(15deg) translateZ(0); 
      }
      100% {
          top: -2000%; /* Move way further up to ensure long text fully exits */
          transform: rotateX(20deg) translateZ(-5000px);
      }
  }
  
  .fade-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 50vh; /* Reduced slightly from 60vh to give more visible space */
      background: linear-gradient(to bottom, #000 10%, transparent 100%);
      z-index: 20;
      pointer-events: none;
  }

  .stars {
      position: absolute;
      width: 1px;
      height: 1px;
      background: transparent;
      box-shadow: ${starsShadow};
      animation: animStar 100s linear infinite;
      will-change: transform;
  }

  @keyframes animStar {
      from { transform: translateY(0px); }
      to { transform: translateY(-2000px); }
  }

  @media (max-width: 768px) {
    .crawl-content {
      font-size: 250%; /* Smaller to fit more words */
      width: 90%;
      padding: 0 5%;
      top: 60%;
      line-height: 1.4;
      animation-name: crawl-mobile;
      animation-duration: 90s; /* Slower crawl on mobile */
    }

    .crawl-title-lg {
      font-size: 1.8em;
      margin-bottom: 0.8em;
    }
    
    .crawl-title-sm {
      font-size: 1em;
    }

    @keyframes crawl-mobile {
      0% {
          top: 60%; 
          transform: rotateX(20deg) translateZ(0); 
      }
      100% {
          top: -3000%;
          transform: rotateX(25deg) translateZ(-2000px);
      }
    }
  }
`;
