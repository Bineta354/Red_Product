import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CreateHotel = () => {
    const [formData, setFormData] = useState({
        name: '',
        address: '',
        cap: '',
        location: '',
        email: '',
        phone: '',
        price: '',
        currency: 'XOF',
        photos: []
    });

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Ici on envoie juste le nom et l'adresse pour tester
        const response = await fetch('http://127.0.0.1:8000/api/hotels', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: formData.name,
                address: formData.address,
            }),
        });

    const data = await response.json();
    console.log('Hôtel créé :', data);
};


    const handlePhotoUpload = (e) => {
        const files = Array.from(e.target.files);
        setFormData(prev => ({
            ...prev,
            photos: [...prev.photos, ...files]
        }));
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-8">
                    <button 
                        onClick={() => navigate('/dashboard')}
                        className="text-blue-600 hover:text-blue-700 mb-4"
                    >
                        ← Retour au dashboard
                    </button>
                    <h1 className="text-2xl font-bold text-gray-800">Créer un nouvel hôtel</h1>
                </div>

                {/* Formulaire */}
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Nom de l'hôtel */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Nom de l'hôtel *
                                </label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Nom de l'hôtel"
                                    required
                                />
                            </div>

                            {/* Adresse */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Adresse *
                                </label>
                                <input
                                    type="text"
                                    value={formData.address}
                                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Adresse complète"
                                    required
                                />
                            </div>

                            {/* CAP */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    CAP
                                </label>
                                <input
                                    type="text"
                                    value={formData.cap}
                                    onChange={(e) => setFormData({...formData, cap: e.target.value})}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Code postal"
                                />
                            </div>

                            {/* Localisation */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Localisation *
                                </label>
                                <input
                                    type="text"
                                    value={formData.location}
                                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Ville, Pays"
                                    required
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    E-mail *
                                </label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="email@exemple.com"
                                    required
                                />
                            </div>

                            {/* Téléphone */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Numéro de téléphone *
                                </label>
                                <input
                                    type="tel"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="+221 77 777 77 77"
                                    required
                                />
                            </div>

                            {/* Prix par nuit */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Prix par nuit *
                                </label>
                                <input
                                    type="number"
                                    value={formData.price}
                                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="25.000"
                                    required
                                />
                            </div>

                            {/* Devise */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Devise *
                                </label>
                                <select
                                    value={formData.currency}
                                    onChange={(e) => setFormData({...formData, currency: e.target.value})}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                    required
                                >
                                    <option value="XOF">F XOF</option>
                                    <option value="EUR">Euro</option>
                                    <option value="USD">Dollar</option>
                                </select>
                            </div>
                        </div>

                        {/* Upload photos */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Photos de l'hôtel
                            </label>
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                                <input
                                    type="file"
                                    multiple
                                    onChange={handlePhotoUpload}
                                    className="hidden"
                                    id="photo-upload"
                                />
                                <label
                                    htmlFor="photo-upload"
                                    className="cursor-pointer bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition inline-block"
                                >
                                    Ajouter une photo
                                </label>
                                <p className="text-sm text-gray-500 mt-2">
                                    PNG, JPG jusqu'à 10MB
                                </p>
                            </div>
                        </div>

                        {/* Bouton de soumission */}
                        <button
                            type="submit"
                            className="w-full bg-gray-800 text-white py-3 px-4 rounded-lg hover:bg-gray-900 transition font-medium"
                        >
                            Créer l'hôtel
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CreateHotel;