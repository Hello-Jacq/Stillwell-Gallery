// Percentages follow the frame edges on the uncropped room photo.
// Each row stores the accession, title, artist, description and [left, top, width, height].
const walls = [
  ['drawing','The Drawing Room',[
    [
      ['1970.55','View of Rome','Pierre Henri de Valenciennes','A low skyline of domes and rooftops under a pale sky.',[36,2,22,27]],
      ['1941.14','Roses in a Vase','Pierre-Auguste Renoir','Soft pink roses in a deep green vase.',[62,9,9,17]],
      ['1939.165','The Dock of Deauville','Eugène Boudin','Tall masts rise above the still harbour.',[34,31,10,23]],
      ['1936.19','The Pigeon Tower at Bellevue','Paul Cézanne','Warm stone walls among blue-green trees.',[48,34,13,18]],
      ['1958.32','Two Poplars in the Alpilles near Saint-Rémy','Vincent van Gogh','Two gold and green poplars against a swirling blue sky.',[64,30,9,24]]
    ],
    [['1960.81','Water Lilies (Agapanthus)','Claude Monet','Lilac reflections and floating blossoms across a pond.',[29,7,43,33]]]
  ]],
  ['roman','The Roman Study',[
    [['1922.5','The Pantheon','Giovanni Battista Piranesi','A finely etched view of the Pantheon and its portico.',[41,7,36,42]]],
    [['2008.362','A Palace with an Arched Bridge (A Roman Villa)','Hubert Robert','A soaring arch frames the approach to a Roman villa.',[36,6,22,55]]]
  ]],
  ['sage','The Sage Dining Room',[
    [
      ['1965.290','Rosa Lucida','Henri Joseph Redouté','Pink roses and a single red rose hip.',[43,10,12,38]],
      ['1965.291','Rosa Damascena, subalba','Henri Joseph Redouté','Three ivory flowers with golden centres.',[59,6,15,42]],
      ['1965.292','Rosa Hudsoniana Salicifolia','Pierre-Joseph Redouté','Slender leaves and pink blossoms on arching stems.',[78,1,17,47]]
    ],
    [['1915.723','Still Life with Fruit','Emilie Preyer','A peach, plums and luminous grapes beside an amber decanter.',[26,5,24,35]]]
  ]],
  ['coast','The Coastal Retreat',[
    [
      ['1986.73','View of Bordeaux, from the Quai des Chartrons','Eugène Boudin','Ships at anchor in a silver-grey harbour.',[45,9,21,33]],
      ['1940.534','Boats at Berck-sur-Mer','Édouard Manet','Dark sails cross a sea of green and blue.',[69,3,26,39]]
    ],
    [['1924.195','Early Morning After a Storm at Sea','Winslow Homer','Waves break over dark rocks in the morning light.',[23,9,34,35]]]
  ]],
  ['garden','The Conservatory',[
    [
      ['1955.326','Limodorum purpureum','Pierre-Joseph Redouté','Fine red flowers beside two tall green leaves.',[59,5,10,24]],
      ['1955.322','Amaryllis Lutes','Henri Joseph Redouté','A yellow flower surrounded by curling leaves.',[70,2,12,26]],
      ['1955.329','Tradescantia discolor','Henri Joseph Redouté','A fan of deep purple and green foliage.',[59,31,10,23]],
      ['1955.324','Cypripedium calceolus','Henri Joseph Redouté','Two delicate slipper orchids on a single stem.',[70,30,12,24]]
    ],
    [['1972.285','Green Parrot','India, East India Company School','A long-tailed green parrot perched on a leafy branch.',[32,2,19,48]]]
  ]]
]

export const rooms = walls.map(([id, name, views]) => ({
  id, name,
  views: views.map((rows, index) => ({
    image: '/rooms/' + id + index + '.webp',
    prints: rows.map(([number, title, artist, description, box]) => ({
      number, title, artist, description, box, room: id, view: index,
      price: 35, image: '/art/' + number + '.webp',
      source: 'https://www.clevelandart.org/art/' + number
    }))
  }))
}))
export const prints = rooms.flatMap(room => room.views.flatMap(view => view.prints))
