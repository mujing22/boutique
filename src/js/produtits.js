// src/produits.js

const products = [
    // --- CATEGORIE HOMMES : VÊTEMENTS ---
    {
        id: 1,
        name: "Veste de Running Tech Hooded",
        price: 89.99,
        category: "hommes",
        subCategory: "Vêtements",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=500&q=80",
        description: "Veste déperlante ultra-légère avec bandes réfléchissantes pour le running urbain."
    },
    {
        id: 2,
        name: "T-Shirt Performance Breathe",
        price: 34.99,
        category: "hommes",
        subCategory: "Vêtements",
        image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=500&q=80",
        description: "T-shirt anti-transpiration à séchage rapide, coupe ajustée."
    },
    {
        id: 3,
        name: "Pantalon Cargo Urbain Slim",
        price: 64.99,
        category: "hommes",
        subCategory: "Vêtements",
        image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=500&q=80",
        description: "Coupe moderne avec poches ergonomiques sécurisées pour le quotidien."
    },

    // --- CATEGORIE HOMMES : CHAUSSURES ---
    {
        id: 4,
        name: "Sneakers Nova Glide EVO",
        price: 129.99,
        category: "hommes",
        subCategory: "Chaussures",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80",
        description: "Semelle amortissante réactive à retour d'énergie supérieur."
    },
    {
        id: 5,
        name: "Bottes de Marche Exploration",
        price: 145.00,
        category: "hommes",
        subCategory: "Chaussures",
        image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=500&q=80",
        description: "Cuir imperméable et semelle tout-terrain ultra-adhérente."
    },

    // --- CATEGORIE HOMMES : ACCESSOIRES ---
    {
        id: 6,
        name: "Sac à Dos Chrono Waterproof",
        price: 75.00,
        category: "hommes",
        subCategory: "Accessoires",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=80",
        description: "Compartiment ordinateur renforcé et textile étanche."
    },
    {
        id: 7,
        name: "Montre Connectée Active Pro",
        price: 199.99,
        category: "hommes",
        subCategory: "Accessoires",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80",
        description: "Suivi GPS, mesure cardiaque et étanchéité jusqu'à 50 mètres."
    },
    {
        id: 8,
        name: "Lunettes de Soleil Polarisées Stealth",
        price: 49.99,
        category: "hommes",
        subCategory: "Accessoires",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=500&q=80",
        description: "Protection UV400 maximale avec monture en polycarbonate ultra-légère."
    }
];

const products = [
    // --- CATEGORIE HOMMES ---
    {
        id: 1,
        name: "Montre Chronographe Classic - Bracelet Cuir",
        category: "hommes",
        subCategory: "Accessoires",
        price: 129.99,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
        badge: "Tendance"
    },
    {
        id: 2,
        name: "Sneakers Streetwear Urban White",
        category: "hommes",
        subCategory: "Chaussures",
        price: 89.50,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
        badge: "Nouveau"
    },
    {
        id: 3,
        name: "Veste en Jean Coupe Ajustée",
        category: "hommes",
        subCategory: "Vêtements",
        price: 65.00,
        image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=600&q=80",
        badge: ""
    },

    // --- CATEGORIE FEMMES ---
    {
        id: 4,
        name: "Sac à Main en Cuir Minimaliste Noir",
        category: "femmes",
        subCategory: "Sacs & Bijoux",
        price: 110.00,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80",
        badge: "Premium"
    },
    {
        id: 5,
        name: "Robe d'Été Fleurie Bohème",
        category: "femmes",
        subCategory: "Robes & Jupes",
        price: 45.99,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80",
        badge: "-20%"
    },
    {
        id: 6,
        name: "Bottines en Daim Talon Carré",
        category: "femmes",
        subCategory: "Chaussures",
        price: 95.00,
        image: "https://images.unsplash.com/photo-1535043934128-cf0b28d52f95?auto=format&fit=crop&w=600&q=80",
        badge: ""
    },

    // --- CATEGORIE ENFANTS ---
    {
        id: 7,
        name: "Lunettes de Soleil Enfant UV400",
        category: "enfants",
        subCategory: "Filles",
        price: 19.99,
        image: "https://images.unsplash.com/photo-1513909894411-7d7e04c28ecd?auto=format&fit=crop&w=600&q=80",
        badge: "Top Ventes"
    },
    {
        id: 8,
        name: "Ensemble Hoodie & Jogging Confort",
        category: "enfants",
        subCategory: "Garçons",
        price: 34.50,
        image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=600&q=80",
        badge: ""
    }
];