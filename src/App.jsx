import AppHeader from "./components/AppHeader"
import AppMain from "./components/AppMain"

const app_name = 'Watch List'
function App() {


  return (
    <>

      <AppHeader logo={app_name} />
      <AppMain title={app_name} />

    </>
  )
}

export default App
