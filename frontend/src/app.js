// import React, { useState } from 'react';
// import axios from 'axios';
// import { Upload, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

// function App() {
//   const [file, setFile] = useState(null);
//   const [email, setEmail] = useState('');
//   const [status, setStatus] = useState('idle'); // idle, loading, success, error
//   const [message, setMessage] = useState('');

//   const handleUpload = async (e) => {
//     e.preventDefault();
//     if (!file || !email) {
//       alert("Please provide both a file and an email.");
//       return;
//     }

//     setStatus('loading');
//     const formData = new FormData();
//     formData.append('file', file);
//     formData.append('email', email);

//     try {
     
//       const response = await axios.post('http://localhost:8000/analyze', formData);
//       setStatus('success');
//       setMessage("AI Summary sent successfully to " + email);
//     } catch (error) {
//       setStatus('error');
//       setMessage(error.response?.data?.detail || "Failed to process data.");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4" style={{fontFamily: 'sans-serif'}}>
//       <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
//         <h1 className="text-2xl font-bold text-gray-800 mb-2">Sales AI Agent</h1>
//         <p className="text-gray-500 mb-6 text-sm">Upload CSV/XLSX to generate an AI narrative summary.</p>

//         <form onSubmit={handleUpload} className="space-y-4">
   
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-1">Recipient Email</label>
//             <input 
//               type="email" 
//               required
//               className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
//               placeholder="manager@company.com"
//               onChange={(e) => setEmail(e.target.value)}
//             />
//           </div>

    
//           <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center">
//             <input 
//               type="file" 
//               accept=".csv, .xlsx"
//               className="hidden" 
//               id="fileInput"
//               onChange={(e) => setFile(e.target.files[0])}
//             />
//             <label htmlFor="fileInput" className="cursor-pointer flex flex-col items-center">
//               <Upload className="text-gray-400 mb-2" size={32} />
//               <span className="text-sm text-gray-600">{file ? file.name : "Click to upload sales data"}</span>
//             </label>
//           </div>

         
//           <button 
//             type="submit"
//             disabled={status === 'loading'}
//             className={`w-full py-3 rounded-md font-semibold text-white transition flex items-center justify-center gap-2 ${
//               status === 'loading' ? 'bg-blue-300' : 'bg-blue-600 hover:bg-blue-700'
//             }`}
//           >
//             {status === 'loading' ? <Loader2 className="animate-spin" /> : <Send size={18} />}
//             {status === 'loading' ? 'Processing...' : 'Generate & Email Summary'}
//           </button>
//         </form>

        
//         {status === 'success' && (
//           <div className="mt-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-md flex items-center gap-2">
//             <CheckCircle size={18} /> {message}
//           </div>
//         )}
//         {status === 'error' && (
//           <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-md flex items-center gap-2">
//             <AlertCircle size={18} /> {message}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default App;



import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [email, setEmail] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  // ⚠️ Jab Render (Backend) deploy ho jaye, toh localhost hata kar wo URL yahan daal dena
  const API_URL = "http://localhost:8000/analyze"; 

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file || !email) return alert("Sari fields bharo bhai!");

    setLoading(true);
    setStatus('Processing...');

    const formData = new FormData();
    formData.append('file', file);
    formData.append('email', email);

    try {
      // 'res' variable use ho raha hai console.log mein, ab Vercel error nahi dega
      const res = await axios.post(API_URL, formData);
      console.log("Backend Response:", res.data); 
      setStatus("✅ Analysis complete! Email sent.");
    } catch (err) {
      console.error(err);
      setStatus("❌ Error: Backend se connect nahi ho pa raha.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Sales AI Agent 🚀</h1>
        <div className="card">
          <form onSubmit={handleSubmit}>
            <input 
              type="email" 
              placeholder="Your Email" 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
            <input 
              type="file" 
              onChange={(e) => setFile(e.target.files[0])} 
              accept=".csv, .xlsx" 
              required 
            />
            <button type="submit" disabled={loading}>
              {loading ? "Analyzing..." : "Upload & Analyze"}
            </button>
          </form>
          {status && <p className="status-msg">{status}</p>}
        </div>
      </header>
    </div>
  );
}

export default App;
