import { useState } from 'react';

function App() {
  const [message, setMessage] = useState('');
  const [language, setLanguage] = useState('fr');
  const [translated, setTranslated] = useState('');
  const [latency, setLatency] = useState(null);

  // Send Text Message
  const sendText = async () => {
    const start = Date.now();

    const res = await fetch('http://localhost:3000/api/message/text', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: 'user1',
        to: 'user2',
        message: message,
        targetLanguage: language
      })
    });

    const data = await res.json();
    const end = Date.now();

    setTranslated(data.translated);
    setLatency(end - start);
  };

  // Send Dummy Audio
  const sendAudio = async () => {
    const dummyAudio = btoa('dummy-audio-data');

    const res = await fetch('http://localhost:3000/api/message/audio', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: 'user1',
        to: 'user2',
        audio: dummyAudio,
        targetLanguage: language
      })
    });

    const data = await res.json();
    alert('Audio response received (dummy)');
  };

  return (
  <div className="app-container">
    <h2>Distributed Chat Client</h2>

    <label className="label">Message</label>
    <input
      type="text"
      value={message}
      onChange={e => setMessage(e.target.value)}
      placeholder="Type your message..."
    />

    <label className="label">Target Language</label>
    <select
      value={language}
      onChange={e => setLanguage(e.target.value)}
    >
      <option value="fr">French</option>
      <option value="ur">Urdu</option>
      <option value="de">German</option>
    </select>

    <div className="button-group">
      <button onClick={sendText}>Send Text</button>
      <button onClick={sendAudio}>Send Audio</button>
    </div>

    <div className="result-box">
      <h3>Translated Response</h3>
      <p>{translated || 'No message yet'}</p>

      {latency && (
        <div className="latency">
          Latency: {latency} ms
        </div>
      )}
    </div>
  </div>
);

}

export default App;
