import styled from 'styled-components';

const Loader = () => {
  return (
    <StyledWrapper>
      <div className="container">
        <div className="loader">
          <span><span /><span /><span /><span /></span>
          <div className="base">
            <span />
            <div className="face" />
          </div>
        </div>
        <div className="longfazers">
          <span /><span /><span /><span />
        </div>
      </div>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  /* Fixed dimensions to prevent layout shifting */
  width: 300px; 
  height: 200px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden; /* Keeps the "speed lines" inside the box */
  margin: 0 auto;

  .container {
    position: relative;
    width: 100%;
    height: 100%;
  }

  .loader {
    position: absolute;
    top: 50%;
    left: 40%; /* Adjusted to center the body of the loader */
    margin-left: -50px;
    margin-top: -10px;
    animation: speeder 0.4s linear infinite;
  }

  .loader > span {
    height: 5px;
    width: 35px;
    background: #000;
    position: absolute;
    top: -19px;
    left: 60px;
    border-radius: 2px 10px 1px 0;
  }

  .base span {
    position: absolute;
    width: 0;
    height: 0;
    border-top: 6px solid transparent;
    border-right: 100px solid #000;
    border-bottom: 6px solid transparent;
  }

  .base span:before {
    content: "";
    height: 22px;
    width: 22px;
    border-radius: 50%;
    background: #000;
    position: absolute;
    right: -110px;
    top: -16px;
  }

  .base span:after {
    content: "";
    position: absolute;
    width: 0;
    height: 0;
    border-top: 0 solid transparent;
    border-right: 55px solid #000;
    border-bottom: 16px solid transparent;
    top: -16px;
    right: -98px;
  }

  .face {
    position: absolute;
    height: 12px;
    width: 20px;
    background: #000;
    border-radius: 20px 20px 0 0;
    transform: rotate(-40deg);
    right: -125px;
    top: -15px;
  }

  .face:after {
    content: "";
    height: 12px;
    width: 12px;
    background: #000;
    right: 4px;
    top: 7px;
    position: absolute;
    transform: rotate(40deg);
    transform-origin: 50% 50%;
    border-radius: 0 0 0 2px;
  }

  /* Faster lines behind the character */
  .loader > span > span {
    width: 30px;
    height: 1px;
    background: #000;
    position: absolute;
    animation: fazer1 0.2s linear infinite;
  }

  .loader > span > span:nth-child(2) { top: 3px; animation: fazer2 0.4s linear infinite; }
  .loader > span > span:nth-child(3) { top: 1px; animation: fazer3 0.4s linear infinite; animation-delay: -1s; }
  .loader > span > span:nth-child(4) { top: 4px; animation: fazer4 1s linear infinite; animation-delay: -1s; }

  @keyframes fazer1 { 0% { left: 0; } 100% { left: -80px; opacity: 0; } }
  @keyframes fazer2 { 0% { left: 0; } 100% { left: -100px; opacity: 0; } }
  @keyframes fazer3 { 0% { left: 0; } 100% { left: -50px; opacity: 0; } }
  @keyframes fazer4 { 0% { left: 0; } 100% { left: -150px; opacity: 0; } }

  @keyframes speeder {
    0% { transform: translate(2px, 1px) rotate(0deg); }
    20% { transform: translate(-2px, 0px) rotate(1deg); }
    50% { transform: translate(-1px, 3px) rotate(-1deg); }
    80% { transform: translate(-2px, -1px) rotate(1deg); }
    100% { transform: translate(1px, -2px) rotate(-1deg); }
  }

  /* Environment speed lines */
  .longfazers {
    position: absolute;
    width: 100%;
    height: 100%;
  }

  .longfazers span {
    position: absolute;
    height: 2px;
    width: 30px; /* Reduced from % to px for consistency */
    background: #000;
    opacity: 0.3;
  }

  .longfazers span:nth-child(1) { top: 20%; animation: lf 0.6s linear infinite; }
  .longfazers span:nth-child(2) { top: 40%; animation: lf 0.8s linear infinite; animation-delay: -1s; }
  .longfazers span:nth-child(3) { top: 60%; animation: lf 0.6s linear infinite; }
  .longfazers span:nth-child(4) { top: 80%; animation: lf 0.5s linear infinite; animation-delay: -3s; }

  @keyframes lf {
    0% { left: 150%; }
    100% { left: -50%; opacity: 0; }
  }
`;

export default Loader;