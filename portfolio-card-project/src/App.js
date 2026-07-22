// 1. Import statments (if any)
import './App.css';

import WelcomeMessage from './WelcomeMessage';

import PortfolioCard from './components/PortfolioCard';

//  2. Component function (alway starts with capital letter and return JSX)
function App() {

  // 3. java script logic (if any)
  const massage = "Hello World";

  // 4. return statement (JSX , which is a syntax extension of JavaScript that looks similar to HTML)
  return (
    <div className="App">
      {/* <h1>Welcome to my Portfolio</h1>
      <p>{massage}</p>
      <WelcomeMessage/> 
      <WelcomeMessage/>
      <WelcomeMessage/>   */}
      <PortfolioCard />
    </div>
  );
}

// 5. export statement (if any) so other files can import this component
export default App;

