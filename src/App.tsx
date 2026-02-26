import './App.css'
import 'multi-channel-core/style';
import {RootLayout} from "multi-channel-core"
import QueryPage from "./pages/QueryPage"


const App = () => {
  return (
    <RootLayout>
      <QueryPage />
    </RootLayout>
  )
}

export default App