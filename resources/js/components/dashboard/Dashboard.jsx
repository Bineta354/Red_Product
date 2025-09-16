import React from "react";
import { Search, Bell, Home, List, Mail, MessageSquare, Users, Building2, Hotel } from "lucide-react";

const Dashboard = () => {
  const stats = [
    { label: "Formulaires soumis récemment", value: 120, icon: <Mail className="text-pink-500" />, color: "text-pink-500" },
    { label: "Messages reçus cette semaine", value: 85, icon: <MessageSquare className="text-green-500" />, color: "text-green-500" },
    { label: "Utilisateurs actifs", value: 45, icon: <Users className="text-yellow-500" />, color: "text-yellow-500" },
    { label: "Emails envoyés", value: 210, icon: <Mail className="text-red-500" />, color: "text-red-500" },
    { label: "Hôtels ajoutés", value: 12, icon: <Hotel className="text-purple-500" />, color: "text-purple-500" },
    { label: "Entités enregistrées", value: 8, icon: <Building2 className="text-blue-500" />, color: "text-blue-500" },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col justify-between">
        <div>
          {/* Logo */}
          <div className="p-4 text-lg font-bold border-b border-gray-700">
            RED PRODUCT
          </div>

          {/* Menu */}
          <nav className="mt-6 space-y-2">
            <button className="flex items-center w-full text-left px-6 py-2 hover:bg-gray-700">
              <Home className="mr-2 h-4 w-4" /> Dashboard
            </button>
            <button className="flex items-center w-full text-left px-6 py-2 hover:bg-gray-700">
              <List className="mr-2 h-4 w-4" /> Liste des Hôtels
            </button>
          </nav>
        </div>

        {/* Profil en bas */}
        <div className="flex items-center p-4 border-t border-gray-700">
          <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center">
            M
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium">Bineta Dabo</p>
            <p className="text-xs text-green-400">En ligne</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="h-16 bg-white border-b flex items-center justify-between px-6">
          <h1 className="text-base font-semibold">Dashboard</h1>
          <div className="flex items-center space-x-4">
            {/* Recherche */}
            <div className="relative">
              <input
                type="text"
                placeholder="Rechercher..."
                className="border rounded-lg pl-10 pr-3 py-1 text-sm"
              />
              <Search className="absolute left-3 top-2 h-4 w-4 text-gray-400" />
            </div>
            {/* Notifications */}
            <button className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                3
              </span>
            </button>
            {/* Profil */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gray-700 text-white flex items-center justify-center rounded-full">
                B
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="p-6 flex-1">
          {/* Titre principal */}
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              Bienvenue sur RED Product
            </h2>
            <p className="text-gray-600">
              Gérez vos activités en un coup d’œil
            </p>
          </div>

          {/* Grid des stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stats.map((s, i) => (
              <div
                key={i}
                className="bg-white rounded-lg p-6 shadow flex items-center space-x-4"
              >
                <div className="text-2xl">{s.icon}</div>
                <div>
                  <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
                  <p className="text-gray-600 text-sm">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
