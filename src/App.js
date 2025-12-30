import React from 'react';
import './App.css';
import { Routes, Route } from 'react-router-dom';
import IncrementDecrement from "./Exercises/IncrementDecrement";
import ArrayList from './Exercises/ArrayList';
import NavBars from "./Exercises/NavBars";
import FormValues from './Exercises/FormValues';
import Home from './Exercises/Home';
import APIIntegration from './Exercises/APIIntegration';
import APIIntegrationUsers from './Exercises/APIIntegrationUsers';
import Toggle from './Exercises/Toggle';
import Parent from './Exercises/Parent';
import Timer from './Exercises/Timer';

function App() {

  return (
    <div className="App">
      <NavBars />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/incrementdecrement" element={<IncrementDecrement />} />
        <Route path="/arraylist" element={<ArrayList />} />
        <Route path="/formvalues" element={<FormValues />} />
        <Route path="/APIIntegration" element={<APIIntegration />} />
        <Route path="/APIIntegrationUsers" element={<APIIntegrationUsers />} />
        <Route path="/Toggle" element={<Toggle />} />
        <Route path="/CallBack" element={<Parent />} />
        <Route path="/Timer" element={<Timer />} />
      </Routes>

    </div>
  );
}

export default App;
