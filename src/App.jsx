import { BrowserRouter, Routes, Route } from "react-router-dom";
import PeopleList from "./PeopleList";

import UserViewModal from "./UserViewModal";
import UserDeletePage from "./UserDeleteModal";
import UserEditModal from "./UserEditModal";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PeopleList />} />
        <Route path="/users/:id" element={<UserViewModal />} />
        <Route path="/edit/:id" element={< UserEditModal/>} />
        <Route path="/delete/:id" element={<UserDeletePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
