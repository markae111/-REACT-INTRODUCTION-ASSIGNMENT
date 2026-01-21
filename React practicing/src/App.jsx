import "./App.css";
import Greeting from "./components/Greeting";
import Profile from "./components/profile";
import Button from "./components/Button";

function App() {
  return (
    <div className="App">
      <Greeting />
      <Profile />
      <br />
      <Button text="click me" /> <br />
      <Button text="submit" /> <br />
      <Button text="Register" /> <br />
    </div>
  );
}

export default App;
