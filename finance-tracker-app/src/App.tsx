// import { useState } from 'react'
// 
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom';
import './App.css'
// import { useUser } from '@clerk/clerk-react';

import {Auth} from "./components/Auth";
import {Records} from "./components/Records";
import { Main } from './components/Main';

function App() {
  // const { user } = useUser();
  return (
    <>
    
<Router>
  <div >
    <Routes>
      <Route path="/" element={<Main/>}/>
      <Route path="/auth" element={<Auth/>}/>
      <Route path="/getUsers" element={<Records />}/>
    </Routes>
  </div>
</Router>
      
    </>
  );
}

export default App;

// userId={user?.id}