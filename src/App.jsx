import './App.css'
import AutoSearch from './AutoSearchComplete/AutoSearch'
import SearchComponent from './DebounceSearch/SearchComponent'
import NotesEditor from './NotesEditorAutoSave/NotesEditor'
import OtpVerification from './OtpVerification/OtpVerification'
import ProgressBar from './ProgressBar/ProgressBar'

function App() {

  return (
    <div className='appContainer'>
      <SearchComponent />
      <AutoSearch />
      <OtpVerification />
      <ProgressBar />
      <NotesEditor />
    </div>
  )
}

export default App
