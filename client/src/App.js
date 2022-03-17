import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Error, Landing, Register, ProtectedRoute } from './pages';
import {
  AddExp,
  AllExps,
  Profile,
  SharedLayout,
  SingleExp,
  MyMap,
} from './pages/dashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <SharedLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<MyMap />} />
          <Route path="all-experiences" element={<AllExps />} />
          <Route path="add-experience" element={<AddExp />} />
          <Route path="profile" element={<Profile />} />
          <Route path="all-experiences/:experienceId" element={<SingleExp />} />
        </Route>
        <Route path="/register" element={<Register />} />
        <Route path="/landing" element={<Landing />} />
        <Route path="*" element={<Error />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
