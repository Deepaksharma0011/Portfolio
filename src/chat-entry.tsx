import {createRoot} from "react-dom/client";
import Chatbot from "./components/Chatbot";
createRoot(document.querySelector("#guide")!).render(<Chatbot initiallyOpen />);
