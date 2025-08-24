import { useState } from "react";        // state
import QRCode from "react-qr-code";      // qr lib

export default function QRCodeGenerator() {
  const [qrCode, setQrCode] = useState("");   // final
  const [input, setInput] = useState("");     // typing

  function handleGenerateQrCode() {
    setQrCode(input);   // update
    setInput("");       // clear
  }

  return (
    <div>
      <h1>QR Code Generator</h1>
      <div>
        <input
          onChange={(e) => setInput(e.target.value)}  // change
          type="text"
          name="qr-code"
          value={input}    // bind
          placeholder="Enter your value here"
        />
        <button
          disabled={input && input.trim() !== "" ? false : true} // check
          onClick={handleGenerateQrCode}  // click
        >
          Generate
        </button>
      </div>
      <div>
        {/* The main magic happens here y the qr import in the heading */}
        <QRCode
          id="qr-code-value"
          value={qrCode}   // show
          size={400}       // size
          bgColor="#fff"   // bg
        />
      </div>
    </div>
  );
}





// import QRCodeGenerator from './components/qr-code-generator';


// function App() {
//   return (

// <QRCodeGenerator/>
//   );
// }

// export default App;