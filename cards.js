const cards = document.getElementById('cards');
console.log(cards);

const bestSeller = [
  {
    img: "Images/Blue_Floral_Snake_Nail_Art_Set_-_Elegant_Press-On_Nails_with_Pearl_Accents.jpg",
    description: "Monkey Banana Cute 3D Pink Press On Nail Set",
    before: "$40.00",
    after: " $19.00",
    btn: "Show More"
  },
  {
    img: "Images/Cartoon_Fish_Press_On_Nails_Set_Colorful_Design.jpg",
    description: "Monkey Banana Cute 3D Pink Press On Nail Set",
    before: "$40.00",
    after: " $19.00",
    btn: "Show More"
  },
  {
    img: "Images/Clown_Press-On_Nails_with_Iridescent_Pearls_Stars_Trendy_Nail_Art.jpg",
    description: "Card 1 Description",
    before: "$40.00",
    after: " $19.00",
    btn: "Show More"
  },
  {
    img: "Images/Color_Pop_3D_Abstract_Press_On_Nails_with_Cartoon_and_Bubble_Texture_Details.jpg",
    description: "Card 1 Description",
    before: "$40.00",
    after: " $19.00",
    btn: "Show More"
  },
  {
    img: "Images/Cute_Monkey_Press_On_Nails_-_Cute_3D_Cartoon_Mixed_Press_On_Nails.jpg",
    description: "Card 1 Description",
    before: "$40.00",
    after: " $19.00",
    btn: "Show More"
  },
  {
    img: "Images/Dark_Gothic_Silver_Press_On_Nails_Handmade_Long_Stiletto_Set.jpg",
    description: "Card 1 Description",
    before: "$40.00",
    after: " $19.00",
    btn: "Show More"
  },
  {
    img: "Images/Dark_Green_Horror_Press_On_Nails_with_Eye_and_Spiral_Details.jpg",
    description: "Card 1 Description",
    before: "$40.00",
    after: " $19.00",
    btn: "Show More"
  },
  {
    img: "Images/Fruit_Picnic_Nails_-_Blue_Checkered_Bow_3D_Strawberry_Art.jpg",
    description: "Card 1 Description",
    before: "$40.00",
    after: " $19.00",
    btn: "Show More"
  }
];


bestSeller.forEach((element)=>{
    const card = `<div class="card">
                <img src="${element.img}" alt="">
                <p class="description">${element.description}</p>
                <p class="price"><del>${element.before}</del>${element.after}</p>
                <button class="btn">${element.btn}</button>
            </div>`
    cards.innerHTML += card;

})