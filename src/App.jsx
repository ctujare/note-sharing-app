import { Route, BrowserRouter as Router, Routes } from "react-router-dom"
import Home from "./Home"
import ViewText from "./ViewText"

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:id" element={<ViewText />} />
      </Routes>
    </Router>
  )
}

export default App