import { useState } from 'react';
import './App.css';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

function App() {
  const [amount, setAmount] = useState('');
  const [intrest, setIntrest] = useState('');
  const [year, setYear] = useState('');
  const [result, setResult] = useState('');
  const [isInvalidAmount, setInvalidAmount] = useState(false);
  const [isInvalidRate, setInvalidRate] = useState(false);
  const [isInvalidYear, setInvalidYear] = useState(false);

  const validRegExp = /^[0-9]*\.?[0-9]+$/;

  const validateInput = (e) => {
    const value = e.target.value;
    const name = e.target.name;

    if (name === 'Pamount') {
      setAmount(value);
      setInvalidAmount(!(validRegExp.test(value) || value === ''));
    } else if (name === 'intrestR') {
      setIntrest(value);
      setInvalidRate(!(validRegExp.test(value) || value === ''));
    } else if (name === 'year') {
      setYear(value);
      setInvalidYear(!(validRegExp.test(value) || value === ''));
    }
  };

 
  const handleCalculator=()=>{
  if(amount&&intrest&&year){
    setResult((parseFloat(amount)*parseFloat(intrest)*parseFloat(year))/100)
  }else{
    alert("please Fill The Form Completly")
  }
  }




  const handleReset=()=>{
    setAmount("")
    setIntrest("")
    setYear("")
    setResult("")
    setInvalidAmount(false)
    setInvalidRate(false)
    setInvalidYear(false)
  }

  return (
    <section className="bg-dark">
      <div className="d-flex align-items-center justify-content-center vh-100">
        <div className="h-75 w-50 bg-white d-flex flex-column p-5">
          <h1 className="ms-5 mt-5 text-dark">Simple Interest Calculator</h1>
          <h5 className="ms-5 mt-2 text-dark">Calculate Your Simple Interest Easily</h5>

          <div className="ms-5 border rounded-2 mt-3 d-flex bg-warning align-items-center justify-content-center h-25 w-75">
            <div className="text-center">
              <h1>₹{result || 0}</h1>
              <h2>Total Simple Interest</h2>
            </div>
          </div>

          <div className="mt-5 ps-5">
            <Stack spacing={2}>
              <TextField sx={{ width: 590 }} name="Pamount" label="Amount" variant="outlined" value={amount} onChange={validateInput}
              />
              {isInvalidAmount && <p className="text-danger">Invalid Amount</p>}

              <TextField
              sx={{ width: 590 }}
             name="intrestR"
                label="Interest Rate"
                variant="outlined"
                value={intrest}
                onChange={validateInput}
              />
              {isInvalidRate && <p className="text-danger">Invalid Rate</p>}

              <TextField
              sx={{ width: 590 }}
                name="year"
                label="Year"
                variant="outlined"
                value={year}
                onChange={validateInput}
              />
              {isInvalidYear && <p className="text-danger">Invalid Year</p>}
            </Stack>
          </div>

          <div className="mt-4 d-flex justify-content-center">
            <Stack spacing={2} direction="row">
              <Button variant="contained" onClick={handleCalculator}>
                Calculate
              </Button>
              <Button
                variant="outlined"
                onClick={handleReset }
              >
                Reset
              </Button>
            </Stack>
          </div>
        </div>
      </div>
    </section>
  );
}

export default App;
