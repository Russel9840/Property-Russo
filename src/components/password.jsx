
import React from "react";
import { useRef } from "react";
import { useEffect } from "react";
import { useState } from "react";

const Password = () => {

  const [length, setLength] = useState(8);
  const [numberOn, setNumberOn] = useState(false);
  const [charOn, setCharOn] = useState(false);
  const [password, setPassword] = useState("");

  const passwordGenerator = () => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberOn) str += "0123456789";
    if (charOn) str += "!@#$%^&*_+";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }
    setPassword(pass);
  };

  const copyToClip = () => {
    console.log("ref", passwordRef);
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
  };

  useEffect(() => {
    passwordGenerator();
  }, [length, numberOn, charOn]);

  const passwordRef = useRef(null);

  console.log("pass", password);
  return (
    <>
      <div className="w-full max-w-lg px-4   py-3 my-8 mx-auto  bg-gray-700 rounded-lg text-white">
        <h1 className="text-white text-center my-3">Passowrd Generator</h1>
        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input
            type="text"
            value={password}
            className="bg-white outline-none w-full py-2 px-3 text-black placeholder:text-gray-500"
            placeholder="russel"
            ref={passwordRef}
          />

          <button
            onClick={copyToClip}
            className="outline-none bg-blue-700 text-white px-3 py-0.5 font-medium shrink-0 cursor-pointer"
          >
            Copy
          </button>
        </div>

        <div className="flex items-center text-sm gap-x-4">
          <div className="flex items-center gap-x-1">
            <input
              type="range"
              min={8}
              max={25}
              value={length}
              className="cursor-pointer"
              onChange={(e) => setLength(e.target.value)}
            />

            <label>Length: {length}</label>
          </div>

          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={numberOn}
              id="numberInput"
              onChange={() => {
                setNumberOn((prev) => !prev);
              }}
            />

            <label htmlFor="numberInput">Numbers</label>
          </div>

          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={charOn}
              id="characterInput"
              onChange={() => {
                setCharOn((prev) => !prev);
              }}
            />

            <label htmlFor="characterInput">Characters</label>
          </div>
        </div>
      </div>
    </>
  );
};

export default Password;