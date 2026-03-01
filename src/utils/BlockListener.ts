import {ethers} from 'ethers';


//rpc endpoint 
const publicNodeRPC = 'https://ethereum-rpc.publicnode.com'

//whether to listen block event or not

// setting up provider for reading connection only
const provider = new ethers.JsonRpcProvider(publicNodeRPC)
// let block;
export default function BlockListener(){
    const fetchTransactions = async(_blockNumber:number)=>{
        const block = await provider.getBlock(_blockNumber, true)
        const transactionsInBlock = block?.prefetchedTransactions.map((el, index)=>{
            return (`${index+1}. Live Hash: ${el.hash} | From: ${el.from} | Value: ${ethers.formatEther(el.value)} ETH`)
        })
        return transactionsInBlock;
    }

    return {provider, fetchTransactions};
}

