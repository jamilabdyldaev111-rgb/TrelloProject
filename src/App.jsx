// импорт роутера для переключения страниц
import { BrowserRouter, Routes, Route } from "react-router-dom";

// хук состояния React
import { useState } from "react";

// импорт наших компонентов
import { TodoForm } from "./components/TodoForm";
import { TodoList } from "./components/TodoList";
import { Profile } from "./components/Profile";
import { SettingApp } from "./components/SettingApp";
import { MyAccount } from "./components/MyAccount";

export default function App() {
  // состояние активной вкладки (create, archived и т.д.)
  const [activeTab, setActiveTab] = useState("");

  // состояние для поиска задач
  const [search, setSearch] = useState("");

  // состояние фона приложения
  // этот фон может меняться в Settings
  const [bg, setBg] = useState("linear-gradient(135deg, #4a0777, #f19fef)");

  return (
    // BrowserRouter нужен чтобы приложение могло работать как сайт
    // и переключать страницы без перезагрузки
    <BrowserRouter>
      {/* Routes — контейнер для всех страниц */}
      <Routes>
        {/* Главная страница (форма входа или регистрации) */}
        <Route path="/" element={<TodoForm />} />

        {/* Страница со списком задач */}
        <Route
          path="/todolist"
          element={
            <TodoList
              activeTab={activeTab} // передаем текущую вкладку
              setActiveTab={setActiveTab} // функция для изменения вкладки
              search={search} // текст поиска
              setSearch={setSearch} // функция изменения поиска
              bg={bg} // фон приложения
            />
          }
        />

        {/* Страница профиля пользователя */}
        <Route path="/profile" element={<Profile />} />

        {/* Страница редактирования аккаунта */}
        <Route path="/myaccount" element={<MyAccount />} />

        {/* Страница настроек */}
        {/* здесь можно менять фон приложения */}
        <Route
          path="/settings"
          element={<SettingApp bg={bg} setBg={setBg} />}
        />
      </Routes>
    </BrowserRouter>
  );
}
