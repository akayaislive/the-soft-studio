const designs=[
  [
    "Rose Garden Bucket Bag",
    "Bags",
    "Cream",
    "A cream drawstring shoulder bag with a border of deep red roses and leafy green ties."
  ],
  [
    "Crimson Rose Handbag",
    "Bags",
    "Burgundy",
    "Layered crochet petals form a round rose bag with a pearl-style beaded handle."
  ],
  [
    "Rose & Heart Bell Sleeve Top",
    "Tops",
    "Cream",
    "A square neckline, tiny red hearts and dramatic openwork sleeves edged with roses."
  ],
  [
    "Crimson Web Top",
    "Tops",
    "Burgundy",
    "A lightweight openwork layer with a radial web pattern, scalloped hem and flared sleeves."
  ],
  [
    "Iron Man Mini Doll",
    "Dolls",
    "Red",
    "A little red and gold crochet hero with stitched eyes and a round chest detail."
  ],
  [
    "Hanging Spider-Man",
    "Dolls",
    "Red",
    "A red and blue crochet figure hanging upside down from a white thread."
  ],
  [
    "Golden Sunflower",
    "Flowers",
    "Butter",
    "A single sunflower with golden petals, a textured brown centre and two green leaves."
  ],
  [
    "Love Note Rose",
    "Flowers",
    "Red",
    "A single red rose on a heart-print backing, tied with a red ribbon."
  ],
  [
    "Daisy Day Bouquet",
    "Flowers",
    "Cream",
    "Three cream daisies with yellow centres, wrapped in kraft paper and finished with a pink bow."
  ],
  [
    "Blush Heart Bloom",
    "Flowers",
    "Blush",
    "A curly pink heart on a long green stem with a matching yarn bow."
  ],
  [
    "Personalized Doll Pair",
    "Dolls",
    "Purple",
    "Two crochet companions in colourful outfits. Tell me which hairstyles and colours you’d like."
  ]
]
export const newProducts=[0,8,2,10,1,7,3,5,9,4,6].map(i=>{
 const [name,category,colour,description]=designs[i]
 return {id:name.toLowerCase().replace(/[^a-z0-9]+/g,'-'), name,category,colour,description,image:'./design-'+i+'.webp',custom:true,price:'',sample:false,model:'',size:'',occasion:'',details:'',availability:'Enquire for availability'}
})
export const contact={phone:'918851554819',email:'info.meowism@gmail.com'}
