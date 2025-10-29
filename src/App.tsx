import FakeStore from "./containers/FakeStore";
import {FakeStoreContextProvider} from "./Contexts/FakeStoreContexts";
import "./App.css";
const App = () => {
  return (
    <div className="App">
            <FakeStoreContextProvider>
                <FakeStore/>
            </FakeStoreContextProvider>
    </div>
  );
};

export default App;
