import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        remember: false
    });

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Tentative de connexion:', formData);
        // Ici vous connecterez à l'API Laravel
        setTimeout(() => navigate('/dashboard'), 1000);
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-md w-full max-w-md">
                
                {/* En-tête */}
                <div className="p-8 text-center">
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">RED PRODUCT</h1>
                    <p className="text-gray-600">Connectez-vous en tant que Admin</p>
                </div>

                {/* Formulaire */}
                <div className="px-8 pb-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Champ Email */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                E-mail
                            </label>
                            <input
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                placeholder="Votre e-mail"
                                required
                            />
                        </div>

                        {/* Champ Mot de passe */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Mot de passe
                            </label>
                            <input
                                type="password"
                                value={formData.password}
                                onChange={(e) => setFormData({...formData, password: e.target.value})}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                placeholder="Votre mot de passe"
                                required
                            />
                        </div>

                        {/* Remember me et mot de passe oublié */}
                        <div className="flex items-center justify-between">
                            <label className="flex items-center">
                                <input
                                    type="checkbox"
                                    checked={formData.remember}
                                    onChange={(e) => setFormData({...formData, remember: e.target.checked})}
                                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                />
                                <span className="ml-2 text-sm text-gray-700">Gardez-moi connecté</span>
                            </label>
                            
                            <button 
                                type="button"
                                className="text-sm text-blue-600 hover:text-blue-700"
                            >
                                Mot de passe oublié?
                            </button>
                        </div>

                        {/* Bouton de connexion */}
                        <button
                            type="submit"
                            className="w-full bg-gray-800 text-white py-3 px-4 rounded-lg hover:bg-gray-900 transition font-medium"
                        >
                            Se connecter
                        </button>
                    </form>

                    {/* Lien vers inscription */}
                    <div className="text-center mt-6">
                        <p className="text-gray-600">
                            Vous n'avez pas de compte?{' '}
                            <button 
                                onClick={() => navigate('/register')}
                                className="text-blue-600 hover:text-blue-700 font-semibold"
                            >
                                S'inscrire
                            </button>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;