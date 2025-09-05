import React from 'react';

function Ai() {
  return (
    <div style={{ height: '100vh' }}> {/* Optional: Style to make the iframe fill the screen */}
      <iframe
        src="https://chat-bot-frontend-ecru.vercel.app/"
        title="Chat Bot"
        style={{ width: '100%', height: '100%', border: 'none' }}
      ></iframe>
    </div>
  );
}

export default Ai;


//https://chat-bot-frontend-ecru.vercel.app/