import { Routes, Route } from "react-router-dom";

import { MainLayout } from "@/components/MainLayout/MainLayout";
import { NotFound } from "@/components/common/PagesNotFound/NotFoundPage";
import { ProtectedRoute } from "@/routes/ProtectedRoute";
import { Profile } from "@/components/Profile/Profile";
import { NoteFormView  } from "@/components/Notes/CreateNoteView/NoteFormView";
import { ActiveNotesView } from "@/components/Notes/ActiveNotesView/ActiveNotesView";
import { ArchivedNotesView } from "@/components/Notes/ArchivedNotesView/ArchivedNotesView";
import { CategoriesView } from "@/components/Category/CategoriesView";

export default function App() {
  return (
    <ProtectedRoute>
      <MainLayout>
        <Routes>
          {/* Ruta principal: Notas Activas */}
          <Route path="/create-note" element={<NoteFormView />} />
          <Route path="/edit-note/:id" element={<NoteFormView />} />

          <Route path="/" element={<ActiveNotesView />} />

          {/* Ruta: Notas Archivadas */}
          <Route path="/archived" element={<ArchivedNotesView />} />

          {/* Ruta: Gestión de Categorías */}
          <Route path="/categories" element={<CategoriesView />} />

          {/* Ruta: Perfil de Usuario */}
          <Route path="/profile" element={<Profile />} />

          {/* Ruta 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </MainLayout>
    </ProtectedRoute>
  );
}
