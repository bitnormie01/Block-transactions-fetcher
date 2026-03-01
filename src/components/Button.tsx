import styled from 'styled-components';

interface defineTypes{
  onClickHandler: Function;
  listeningStatus: number;
}

const Button = ({onClickHandler, listeningStatus}:defineTypes) => {

    //function to determine button text:
    const btnText =  listeningStatus==0 ? 'Start' : listeningStatus==1 ? "Processing.." : listeningStatus==2 && "Stop"
    console.log(btnText)

  return (
    <StyledWrapper>
      <button onClick={()=>{onClickHandler()}}>
        <span className='text-black'>{btnText}</span>
      </button>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  button {
    width: fit-content;
    min-width: 100px;
    height: 45px;
    padding: 8px;
    border-radius: 5px;
    border: 2.5px solid #E0E1E4;
    box-shadow: 0px 0px 20px -20px;
    cursor: pointer;
    background-color: white;
    transition: all 0.2s ease-in-out 0ms;
    user-select: none;
    font-family: 'Poppins', sans-serif;
  }

  button:hover {
    background-color: #F2F2F2;
    box-shadow: 0px 0px 20px -18px;
  }

  button:active {
    transform: scale(0.95);
  }`;

export default Button;
