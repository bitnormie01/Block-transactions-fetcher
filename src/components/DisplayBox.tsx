import React from 'react';
import styled from 'styled-components';
import Button from './Button.tsx'
import BlockListener from '../utils/BlockListener.ts';
import Loader from './Loader.tsx';


const Card = () => {

    //getting eventListener utility
        const {provider, fetchTransactions} = BlockListener();

    //saving all the transactions of current block
    const [transaction, setTransactions] = React.useState<string[] | undefined>(undefined);

    //0 - Start button, 1 - Processing, 2 - Stop
    const [listeningStatus, setListeningStatus] = React.useState(0);

    //storing the current block number:
    const [currentBlock, setCurrentBlock] = React.useState(0)

    //For useEffect status of running or not running
    const [effectRunning, setEffectRunning] = React.useState(false);

    //setting up useEffect to keep listening for block event
    React.useEffect(()=>{
        if (effectRunning) {console.log('useEffect started')
        //handler for getting tx from block:
        
        const transactionFetcher=async(_block:number)=>{
            const transactionsInBlock = await fetchTransactions(_block);
            console.log(transactionsInBlock);
            setCurrentBlock(_block)

            //set Button status from processing(1) to Stop(2):
            setListeningStatus(2)

            transactionsInBlock && setTransactions(transactionsInBlock);   
        }
        provider.on("block", transactionFetcher)


            return ()=>{
                provider.off('block', transactionFetcher);
                console.log('ending up')
            }}
    },
    [provider, fetchTransactions, effectRunning])

    //function for button display and functionality:
    function onClickHandler(){
        setEffectRunning(prev=>!prev);
        if (listeningStatus>0) { setListeningStatus(0); setTransactions(undefined); setCurrentBlock(0)}
        else setListeningStatus(prevState=>prevState+1);
        
    }

    //function for copying any line of data user wants to:
    const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // Optional: Add a "Copied!" toast or alert
    };

    


   

  return (
    <StyledWrapper>
      <div className="card">
        <div className="tools">
          <div className="circle">
            <span className="red box" />
          </div>
          <div className="circle">
            <span className="yellow box" />
          </div>
          <div className="circle">
            <span className="green box" />
          </div>
        </div>
        <div className="card__content">
            <h1 className='bg-slate-900 h-10 flex justify-center place-items-center cursor-default text-white text-lg'>
                Block Fetcher
            </h1>
            <p className='mt-10 text-slate-300 ml-4 mb-10 flex gap-1'>Current Block Number:
                 <span className='text-yellow-200 text-lg ml-1 '>{currentBlock}</span> 
                 
            </p>

            {/* Transactions display: */}
            <span className="mt-10 text-white flex justify-center underline underline-offset-2 ">
                <span ><Button onClickHandler={onClickHandler} listeningStatus={listeningStatus}/></span>
            </span>
                <span className='flex justify-center mt-4 text-slate-800 italic cursor-default'>{currentBlock ? '(Click to copy)' : ""}</span>

            <div className='h-100 w-120 ml-4 rounded-xl overflow-visible overflow-y-scroll font-mono font-thin text-xs  text-green-400'>
                {transaction ? transaction.map((ele, index)=>{
                    return <span className='cursor-pointer hover:text-slate-500' onClick={()=>{copyToClipboard(ele)}} key={index}>{ele}<br/></span>
                })  : listeningStatus==1 && <Loader/>}


            </div>
            
            {/* my text here */}
        </div>
      </div>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  .card {
   width: 500px;
   height: 700px;
   margin: 0 auto;
   background-color: #011522;
   border-radius: 8px;
   z-index: 1;
   
   
  
  }
   .card:hover{
   box-shadow: rgba(0, 0, 0, 0.17) 0px -23px 25px 0px inset, rgba(0, 0, 0, 0.15) 0px -36px 30px 0px inset, rgba(0, 0, 0, 0.1) 0px -79px 40px 0px inset, rgba(0, 0, 0, 0.06) 0px 2px 1px, rgba(0, 0, 0, 0.09) 0px 4px 2px, rgba(0, 0, 0, 0.09) 0px 8px 4px, rgba(0, 0, 0, 0.09) 0px 16px 8px, rgba(0, 0, 0, 0.09) 0px 32px 16px;

   }

  .tools {
   display: flex;
   align-items: center;
   padding: 9px;
  }

  .circle {
   padding: 0 4px;
  }

  .box {
   display: inline-block;
   align-items: center;
   width: 10px;
   height: 10px;
   padding: 1px;
   border-radius: 50%;
  }

  .red {
   background-color: #ff605c;
  }

  .yellow {
   background-color: #ffbd44;
  }

  .green {
   background-color: #00ca4e;
  }`;

export default Card;
