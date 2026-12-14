import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import { MainLayout } from './layouts/MainLayout';
import { ProtectedRoute } from './layouts/ProtectedRoute';
import { ArticleDetails } from './pages/ArticleDetails';
import { Explore } from './pages/Explore';
import { FindRoomPage } from './pages/FindRoomPage';
import { FindRoommates } from './pages/FindRoommates';
import { LoginPage } from './pages/LoginPage';
import { MyBookingsPage } from './pages/MyBookingsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProfilePage } from './pages/ProfilePage';
import { QuestionnairePage } from './pages/QuestionnairePage';
import { RegisterPage } from './pages/RegisterPage';
import { RoomDetailsPage } from './pages/RoomDetailsPage';
import { RoommateDetails } from './pages/RoommateDetails';

export function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route
            path="/questionnaire"
            element={
              <ProtectedRoute>
                <QuestionnairePage />
              </ProtectedRoute>
            }
          />

          <Route
            element={
              <ProtectedRoute>
                <MainLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/" element={<Navigate to="/find-room" replace />} />
            <Route path="/find-room" element={<FindRoomPage />} />
            <Route path="/find-room/:roomId" element={<RoomDetailsPage />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/explore/:articleSlug" element={<ArticleDetails />} />
            <Route path="/find-roommates" element={<FindRoommates />} />
            <Route
              path="/find-roommates/:roommateId"
              element={<RoommateDetails />}
            />
            <Route path="/my-bookings" element={<MyBookingsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
