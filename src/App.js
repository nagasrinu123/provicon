//import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ServiceTable from './services/ServiceTable';
import AddService from './services/AddService';
import UpdateService from './services/UpdateService';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<ServiceTable />} />
          <Route path='/create' element={<AddService/>}/>
          <Route path='/update/:serviceid' element={<UpdateService/>}/>
        </Routes>
      </BrowserRouter>

    </div>
  );
}

export default App;
