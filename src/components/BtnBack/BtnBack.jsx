import {
  AiOutlineArrowUp,
  AiOutlineCaretUp,
} from "react-icons/ai";

const up = <AiOutlineCaretUp />; 

const BtnBack = () => {
  return (
    <a href='#home' className='btnUpTopo'>
      {up}
    </a>
  );
};

export default BtnBack;
