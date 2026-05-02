import { Provider } from 'react-redux';
import { store } from './store';
import { CoursesListPage } from './pages/CoursesListPage';

function App() {
  return (
    <Provider store={store}>
      <CoursesListPage />
    </Provider>
  );
}

export default App;