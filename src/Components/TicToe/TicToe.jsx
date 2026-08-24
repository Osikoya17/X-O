import React from 'react';
import circle_icon from '../assets/O.png';
import x_icon from '../assets/x.png';

const TicToe = () => {
  const [count, setCount] = React.useState(0);
  const [lock, setLock] = React.useState(false);
  const titleRef = React.useRef(null);
  const dataRef = React.useRef(['', '', '', '', '', '', '', '', '']);
  const toggle = (e, num) => {
    if (lock) return;
    if (dataRef.current[num] !== '') return;
    if (count % 2 === 0) {
      e.target.innerHTML = `<img src=${x_icon} alt="x" className="w-10 h-10 "/>`;
      dataRef.current[num] = 'x';
      setCount(count + 1);
    } else {
      e.target.innerHTML = `<img src=${circle_icon} alt="o" className="w-10 h-10"/>`;
      dataRef.current[num] = 'o';
      setCount(count + 1);
    }
    checkWin();
  };
  const won = (winner) => {
    setLock(true);
    if (winner === 'x') {
      titleRef.current.innerText = 'X wins!';
    } else {
      titleRef.current.innerText = 'O wins!';
    }
    // alert(`${count % 2 === 0 ? 'X' : 'O'} wins!`);
  };
  const checkWin = () => {
    const data = dataRef.current;
    if (data[0] === data[1] && data[1] === data[2] && data[2] !== '') {
      won(data[2]);
    } else if (data[3] === data[4] && data[4] === data[5] && data[5] !== '') {
      won(data[5]);
    } else if (data[6] === data[7] && data[7] === data[8] && data[8] !== '') {
      won(data[8]);
    } else if (data[0] === data[3] && data[3] === data[6] && data[6] !== '') {
      won(data[6]);
    } else if (data[1] === data[4] && data[4] === data[7] && data[7] !== '') {
      won(data[7]);
    } else if (data[2] === data[5] && data[5] === data[8] && data[8] !== '') {
      won(data[8]);
    } else if (data[0] === data[4] && data[4] === data[8] && data[8] !== '') {
      won(data[8]);
    } else if (data[2] === data[4] && data[4] === data[6] && data[6] !== '') {
      won(data[6]);
    }
  };
  const reset = () => {
    setLock(false);
    setCount(0);
    dataRef.current = ['', '', '', '', '', '', '', '', ''];
    titleRef.current.innerHTML = 'X & O';
    const boxes = document.querySelectorAll('.cursor-pointer');
    boxes.forEach((box) => {
      box.innerHTML = '';
    });
  };
  return (
    <div id="game-container" className="text-center">
      <h1
        id="game-title"
        className="mt-5 flex items-center justify-center text-2xl text-white font-bold"
        ref={titleRef}
      >
        X & O
      </h1>
      <div id="board" className="mt-24">
        <div id="row1" className="flex justify-center">
          <div
            className="cursor-pointer size-32 border-2 border-sky-950 rounded-md bg-regal-blue"
            onClick={(e) => toggle(e, 0)}
          ></div>
          <div
            className="cursor-pointer size-32 border-2 border-sky-950 rounded-md bg-regal-blue"
            onClick={(e) => toggle(e, 1)}
          ></div>
          <div
            className="cursor-pointer size-32 border-2 border-sky-950 rounded-md bg-regal-blue"
            onClick={(e) => toggle(e, 2)}
          ></div>
        </div>
        <div id="row2" className="flex justify-center">
          <div
            className="cursor-pointer size-32 border-2 border-sky-950 rounded-md bg-regal-blue"
            onClick={(e) => toggle(e, 3)}
          ></div>
          <div
            className="cursor-pointer size-32 border-2 border-sky-950 rounded-md bg-regal-blue"
            onClick={(e) => toggle(e, 4)}
          ></div>
          <div
            className="cursor-pointer size-32 border-2 border-sky-950 rounded-md bg-regal-blue"
            onClick={(e) => toggle(e, 5)}
          ></div>
        </div>
        <div id="row3" className="flex justify-center">
          <div
            className="cursor-pointer size-32 border-2 border-sky-950 rounded-md bg-regal-blue"
            onClick={(e) => toggle(e, 6)}
          ></div>
          <div
            className="cursor-pointer size-32 border-2 border-sky-950 rounded-md bg-regal-blue"
            onClick={(e) => toggle(e, 7)}
          ></div>
          <div
            className="cursor-pointer size-32 border-2 border-sky-950 rounded-md bg-regal-blue"
            onClick={(e) => toggle(e, 8)}
          ></div>
        </div>
      </div>
      <button
        id="reset-button"
        className="w-25 h-12 border-none outline-none rounded-md text-sm text-white bg-regal-blue hover:bg-sky-800"
        onClick={() => reset()}
      >
        Reset
      </button>
    </div>
  );
};

export default TicToe;
