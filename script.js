// Dados das plantas em um array de objetos
const plants = [
    {
        name: "Monstera Deliciosa",
        image: "https://via.placeholder.com/300x200?text=Monstera",
        description: "Planta tropical com folhas grandes e recortes únicos.",
        details: "A Monstera é conhecida por suas folhas exuberantes. Prefere luz indireta e rega moderada."
    },
    {
        name: "Suculenta Echeveria",
        image: "https://via.placeholder.com/300x200?text=Echeveria",
        description: "Pequena e fácil de cuidar, perfeita para iniciantes.",
        details: "As Echeverias armazenam água nas folhas, por isso exigem pouca rega. Gostam de muita luz solar."
    },
    {
        name: "Espada de São Jorge",
        image: "https://via.placeholder.com/300x200?text=Espada",
        description: "Robusta e purificadora de ar. Ideal para ambientes internos.",
        details: "Muito resistente, a Espada de São Jorge sobrevive em condições de pouca luz e é tolerante à seca."
    }
];

// Seleciona o contêiner onde as plantas serão exibidas
const plantContainer = document.querySelector('.plant-container');

// Itera sobre o array de plantas para criar os elementos HTML
plants.forEach(plant => {
    // Cria a div principal da carta da planta
    const plantCard = document.createElement('div');
    plantCard.classList.add('plant-card');

    // Adiciona a imagem
    const plantImage = document.createElement('img');
    plantImage.classList.add('plant-image');
    plantImage.src = plant.image;
    plantImage.alt = plant.name;

    // Cria a div para as informações
    const plantInfo = document.createElement('div');
    plantInfo.classList.add('plant-info');

    // Adiciona o nome da planta
    const plantName = document.createElement('h2');
    plantName.textContent = plant.name;

    // Adiciona a descrição
    const plantDescription = document.createElement('p');
    plantDescription.textContent = plant.description;

    // Adiciona o botão de detalhes
    const detailsButton = document.createElement('button');
    detailsButton.classList.add('details-button');
    detailsButton.textContent = "Ver Detalhes";

    // Adiciona um evento de clique ao botão
    detailsButton.addEventListener('click', () => {
        alert(plant.details);
    });

    // Anexa todos os elementos à carta da planta
    plantInfo.appendChild(plantName);
    plantInfo.appendChild(plantDescription);
    plantInfo.appendChild(detailsButton);

    plantCard.appendChild(plantImage);
    plantCard.appendChild(plantInfo);

    // Adiciona a carta da planta ao contêiner principal no HTML
    plantContainer.appendChild(plantCard);
});