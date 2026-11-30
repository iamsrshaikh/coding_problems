import './App.css'
import AutoSearch from './AutoSearchComplete/AutoSearch'
import SearchComponent from './DebounceSearch/SearchComponent'
import NotesEditor from './NotesEditorAutoSave/NotesEditor'
import OtpVerification from './OtpVerification/OtpVerification'
import OrderDashboard from './PollingOrderDashboard/OrderDashboard'
import ProgressBar from './ProgressBar/ProgressBar'

function App() {

  return (
    <div className='appContainer'>
      <SearchComponent />
      <AutoSearch />
      <OtpVerification />
      <ProgressBar />
      <NotesEditor />
      <OrderDashboard />
    </div>
  )
}

export default App
