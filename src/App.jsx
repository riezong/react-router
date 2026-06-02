import { Link } from "react-router";
import Image from "./image-fetch";

const App = () => {
  return (
    <div>
      <h1>Hello from the main page of the app!</h1>
      <p>Here are some examples of links to other pages</p>
      <nav>
        <ul>
          <li>
            <Link to="profile">Profile page</Link>
            <Image/>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default App;
