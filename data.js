// Everything the visitor can choose. c = oil colour, used for the liquid, the grains and the light.
const NOTES={bergamot:['Bergamot',0,'#d8b24a'],lemon:['Lemon',0,'#ecc944'],mandarin:['Mandarin',0,'#ee8b2c'],neroli:['Neroli',0,'#e6d9a0'],pepper:['Pink pepper',0,'#c4483e'],
rose:['Rose',1,'#dc7f7c'],jasmine:['Jasmine',1,'#e2ad5e'],geranium:['Geranium',1,'#d8848f'],lavender:['Lavender',1,'#9b8dc0'],ylang:['Ylang-ylang',1,'#edc03c'],
sandalwood:['Sandalwood',2,'#c98443'],cedarwood:['Cedarwood',2,'#a9552f'],vetiver:['Vetiver',2,'#96702f'],vanilla:['Vanilla',2,'#7e4a26']};
const GROUPS=[['Top','The first impression'],['Heart','Personality and character'],['Base','Depth and lasting foundation']];
const FAMS={Floral:['#d07f63','White flowers over dry wood.','Jasmine, rose, geranium',['bergamot','jasmine','sandalwood','vetiver']],
Woody:['#a67747','Polished shelves and warm bark.','Cedarwood, sandalwood, vetiver',['pepper','lavender','cedarwood','sandalwood']],
Citrus:['#c9a23c','A peel snaps and the air brightens.','Lemon, mandarin, bergamot',['lemon','mandarin','jasmine','vetiver']],
Fresh:['#5d8f7c','Leaves after the first rain.','Neroli, lavender, lemon',['neroli','lemon','lavender','vetiver']],
Spicy:['#b4442a','Heat that arrives slowly.','Pink pepper, cedarwood',['pepper','geranium','cedarwood','vanilla']],
Amber:['#cf7c2c','Resin, vanilla and lamplight.','Vanilla, sandalwood, rose',['mandarin','rose','vanilla','sandalwood']],
Musky:['#a8988a','Clean linen, close to the skin.','Sandalwood, lavender',['bergamot','lavender','sandalwood']]};
const SIZES=[['10 ml',37],['30 ml',84],['50 ml',112],['100 ml',166]],PAPERS=[['Black',0,[.012,.011,.011]],['Ivory',0,[.86,.78,.66]],['Textured',7,[.84,.74,.58]]],GIFTS=[['House box',0],['Gift wrap',5],['Keepsake box',16]];

// the picture on each family's card
const FAMPIC={Floral:'jasmine',Woody:'cedarwood',Citrus:'lemon',Fresh:'neroli',Spicy:'pepper',Amber:'vanilla',Musky:'sandalwood'};
// name, type of perfume, share of perfume oil, how long it usually lasts, price factor, smoke, colour depth
const STR=[['Light','Eau de toilette',10,'Usually lasts 3 to 5 hours',.85,.62,.80],['Signature','Eau de parfum',18,'Usually lasts 6 to 8 hours',1,1,1],['Intense','Extrait de parfum',28,'Usually lasts 10 hours or more',1.35,1.55,1.32]];
