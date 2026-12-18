import { GetMessage } from './Message';
import Navbar from './Navbar';
import { First_Name } from './Message';
import message from './Message';

export default function App() {
  return (
    <>
    <Navbar></Navbar>
    <h1>{GetMessage()} {First_Name} </h1>
    <h1>{message()}</h1>
    </>
  )
  
  //<div><Message /></div>
}




