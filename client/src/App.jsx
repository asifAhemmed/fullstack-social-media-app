import { Route, Routes } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import FeedPage from "./pages/FeedPage";
import MessagesPage from "./pages/MessagesPage";
import ChatBoxPage from "./pages/ChatBoxPage";
import ProfilePage from "./pages/ProfilePage";
import DiscoverPage from "./pages/DiscoverPage";
import ConnectionsPage from "./pages/ConnectionsPage";
import CreatePostPage from "./pages/CreatePostPage";
import { useUser } from "@clerk/clerk-react";
import Layout from "./pages/Layout";

const App = () => {
  const { user } = useUser();
  return (
    <>
      <Routes>
        <Route path="/" element={user ? <Layout /> : <LoginPage />}>
          <Route index element={<FeedPage />} />
          <Route path="messages" element={<MessagesPage />} />
          <Route path="messages/:userId" element={<ChatBoxPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="profile/:profileId" element={<ProfilePage />} />
          <Route path="discover" element={<DiscoverPage />} />
          <Route path="connections" element={<ConnectionsPage />} />
          <Route path="create-post" element={<CreatePostPage />} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
