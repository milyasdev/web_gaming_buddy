// Game Data Simulation
const gamesData = [
    {
        id: 1,
        title: "Roblox Adventure",
        description: "Game dunia virtual dengan berbagai mini game",
        price: 25000,
        category: "Adventure",
        rating: 4.8,
        players: "1M+",
        image: "assets/images/roblox.jpg"
    },
    {
        id: 2,
        title: "Minecraft Build",
        description: "Bangun dunia kreatifmu sendiri",
        price: 45000,
        category: "Sandbox",
        rating: 4.9,
        players: "500K+",
        image: "assets/images/minecraft.jpg"
    },
    {
        id: 3,
        title: "PUBG Mobile",
        description: "Game battle royale yang seru dan menantang",
        price: 15000,
        category: "Casual",
        rating: 4.5,
        players: "300K+",
        image: "assets/images/pubg.jpg"
    },
    {
        id: 4,
        title: "Car Racing 3D",
        description: "Balapan mobil 3D dengan grafis terbaik",
        price: 35000,
        category: "Racing",
        rating: 4.7,
        players: "200K+",
        image: "assets/images/car.jpg"
    },
    {
        id: 5,
        title: "Car Racing 3D",
        description: "Balapan mobil 3D dengan grafis terbaik",
        price: 35000,
        category: "Racing",
        rating: 4.7,
        players: "200K+",
        image: "assets/images/car.jpg"
    },
    {
        id: 6,
        title: "Car Racing 3D",
        description: "Balapan mobil 3D dengan grafis terbaik",
        price: 35000,
        category: "Racing",
        rating: 4.7,
        players: "200K+",
        image: "assets/images/roblox.jpg"
    },
    {
        id: 7,
        title: "Car Racing 3D",
        description: "Balapan mobil 3D dengan grafis terbaik",
        price: 35000,
        category: "Racing",
        rating: 4.7,
        players: "200K+",
        image: "assets/images/minecraft.jpg"
    },
    {
        id: 8,
        title: "Car Racing 3D",
        description: "Balapan mobil 3D dengan grafis terbaik",
        price: 35000,
        category: "Racing",
        rating: 4.7,
        players: "200K+",
        image: "assets/images/roblox.jpg"
    }
];

// Cart System
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(gameId) {
    const game = gamesData.find(g => g.id === gameId);
    if (game) {
        cart.push(game);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        alert('Game berhasil ditambahkan ke keranjang!');
    }
}

function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        cartCount.textContent = cart.length;
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    
    // Load featured games on homepage
    if (document.getElementById('featured-games')) {
        loadFeaturedGames();
    }
});

function loadFeaturedGames() {
    const container = document.getElementById('featured-games');
    container.innerHTML = gamesData.map(game => `
        <div class="game-card bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition duration-300">
            <img src="${game.image}" alt="${game.title}" class="w-full h-48 object-cover">
            <div class="p-4">
                <h3 class="text-xl font-bold mb-2">${game.title}</h3>
                <p class="text-gray-400 text-sm mb-4">${game.description}</p>
                <div class="flex justify-between items-center">
                    <span class="text-green-400 font-bold">Rp ${game.price.toLocaleString()}</span>
                    <a href="game-detail.html?id=${game.id}" 
                       class="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded text-sm">
                        Lihat Detail
                    </a>
                </div>
            </div>
        </div>
    `).join('');
}