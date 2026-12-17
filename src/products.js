
const photo = (id, width = 900, quality = 85) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=${quality}`;

const catalogue = [
  {
    category: "Fashion",
    price: 599,
    items: [
      ["Classic Cotton T-Shirt", ["photo-1651761179569-4ba2aa054997", "photo-1651761179569-4ba2aa054997", "photo-1651761179569-4ba2aa054997"]],
      ["Casual Denim Jacket", ["photo-1551028719-00167b16eac5", "photo-1543076447-215ad9ba6923", "photo-1516257984-b1b4d707412e"]],
      ["Everyday Hoodie", ["photo-1556821840-3a63f95609a7", "photo-1578681994506-b8f463449011", "photo-1551488831-00ddcb6c6bd3"]],
      ["Linen Summer Shirt", ["photo-1713881842156-3d9ef36418cc", "photo-1713881842156-3d9ef36418cc", "photo-1713881842156-3d9ef36418cc"]],
      ["Relaxed Fit Jeans", ["photo-1542272604-787c3835535d", "photo-1541099649105-f69ad21f3246", "photo-1475178626620-a4d074967452"]],
      ["Classic Blazer", ["photo-1591047139829-d91aecb6caea", "photo-1507679799987-c73779587ccf", "photo-1592878904946-b3cd8ae243d0"]],
      ["Floral Summer Dress", ["photo-1515372039744-b8f02a3ae446", "photo-1496747611176-843222e1e57c", "photo-1515886657613-9f3515b0c78f"]],
      ["Comfort Joggers", ["photo-1552902865-b72c031ac5ea", "photo-1551488831-00ddcb6c6bd3", "photo-1580906855286-1b7c6a6d8c6e"]],
      ["Striped Polo Shirt", ["photo-1627225924765-552d49cf47ad", "photo-1625910513413-5fc3f3f5b4d4", "photo-1620012253295-c15a3e3b7dd8"]],
      ["Lightweight Cardigan", ["photo-1576566588028-4147f3842f27", "photo-1618354691373-d851c5c3a990", "photo-1578681994506-b8f463449011"]]
    ]
  },
  {
    category: "Shoes",
    price: 899,
    items: [
      ["Everyday Sneakers", ["photo-1542291026-7eec264c27ff", "photo-1495555961986-6d4c1ecb7be3", "photo-1460353581641-37baddab0fa2"]],
      ["Classic Running Shoes", ["photo-1625860191460-10a66c7384fb", "photo-1625860191460-10a66c7384fb", "photo-1625860191460-10a66c7384fb"]],
      ["Casual Canvas Shoes", ["photo-1525966222134-fcfa99b8ae77", "photo-1520256862855-398228c41684", "photo-1525966222134-fcfa99b8ae77"]],
      ["Urban Walking Shoes", ["photo-1495555961986-6d4c1ecb7be3", "photo-1542291026-7eec264c27ff", "photo-1539185441755-769473a23570"]],
      ["Minimal Slip-ons", ["photo-1615979474401-8a6a344de5bd", "photo-1615979474401-8a6a344de5bd", "photo-1615979474401-8a6a344de5bd"]],
      ["Training Shoes", ["photo-1539185441755-769473a23570", "photo-1542291026-7eec264c27ff", "photo-1460353581641-37baddab0fa2"]],
      ["Classic Loafers", ["photo-1531310197839-ccf54634509e", "photo-1614252369475-531eba835eb1", "photo-1614252369475-531eba835eb1"]],
      ["Outdoor Sneakers", ["photo-1460353581641-37baddab0fa2", "photo-1539185441755-769473a23570", "photo-1542291026-7eec264c27ff"]],
      ["Daily Sports Shoes", ["photo-1637437757614-6491c8e915b5", "photo-1637437757614-6491c8e915b5", "photo-1637437757614-6491c8e915b5"]],
      ["Comfort Sandals", ["photo-1603487742131-4160ec999306", "photo-1603487742131-4160ec999306", "photo-1543163521-1bf539c55dd2"]]
    ]
  },
  {
    category: "Electronics",
    price: 1299,
    items: [
      ["Wireless Headphones", ["photo-1505740420928-5e560c06d30e", "photo-1546435770-a3e426bf472b", "photo-1484704849700-f032a568e944"]],
      ["Bluetooth Speaker", ["photo-1608043152269-423dbba4e7e1", "photo-1608156639585-b3a032ef9689", "photo-1589003077984-894e133dabab"]],
      ["Smart Watch", ["photo-1523275335684-37898b6baf30", "photo-1434493789847-2f02dc6ca35d", "photo-1508685096489-7aacd43bd3b1"]],
      ["Wireless Earbuds", ["photo-1606220945770-b5b6c2c55bf1", "photo-1590658268037-6bf12165a8df", "photo-1600294037681-c80b4cb5b434"]],
      ["Portable Charger", ["photo-1760708825913-65a50b3dc39b", "photo-1760708825913-65a50b3dc39b", "photo-1760708825913-65a50b3dc39b"]],
      ["Digital Camera", ["photo-1526170375885-4d8ecf77b99f", "photo-1516035069371-29a1b244cc32", "photo-1502920917128-1aa500764cbd"]],
      ["Desk Lamp", ["photo-1507473885765-e6ed057f782c", "photo-1507473885765-e6ed057f782c", "photo-1507473885765-e6ed057f782c"]],
      ["Computer Mouse", ["photo-1756928626912-17d51297f43d", "photo-1756928626912-17d51297f43d", "photo-1756928626912-17d51297f43d"]],
      ["Mechanical Keyboard", ["photo-1781120199829-824818a2383d", "photo-1781120199829-824818a2383d", "photo-1781120199829-824818a2383d"]],
      ["Portable Mini Fan", ["photo-1618941716939-553df3c6c278", "photo-1618941716939-553df3c6c278", "photo-1618941716939-553df3c6c278"]]
    ]
  },
  {
    category: "Beauty",
    price: 349,
    items: [
      ["Daily Skincare Set", ["photo-1739980213756-753aea153bb8", "photo-1739980213756-753aea153bb8", "photo-1739980213756-753aea153bb8"]],
      ["Gentle Face Cleanser", ["photo-1556229010-6c3f2c9ca5f8", "photo-1556228578-0d85b1a4d571", "photo-1608248543803-ba4f8c70ae0b"]],
      ["Hydrating Moisturizer", ["photo-1705515626848-eac484a533e6", "photo-1705515626848-eac484a533e6", "photo-1705515626848-eac484a533e6"]],
      ["Beauty Essentials Kit", ["photo-1608979087030-1a1ab4d262c1", "photo-1608979087030-1a1ab4d262c1", "photo-1608979087030-1a1ab4d262c1"]],
      ["Face Serum", ["photo-1765726951362-df46f5a74cdf", "photo-1765726951362-df46f5a74cdf", "photo-1765726951362-df46f5a74cdf"]],
      ["Body Lotion", ["photo-1632841176116-68bdbd539917", "photo-1632841176116-68bdbd539917", "photo-1632841176116-68bdbd539917"]],
      ["Lip Care Set", ["photo-1635263282145-253319c75fd4", "photo-1635263282145-253319c75fd4", "photo-1635263282145-253319c75fd4"]],
      ["Daily Sunscreen", ["photo-1725172046730-0d80581025d5", "photo-1725172046730-0d80581025d5", "photo-1725172046730-0d80581025d5"]],
      ["Face Mask Pack", ["photo-1596755389378-c31d21fd1273", "photo-1556228720-195a672e8a03", "photo-1608248543803-ba4f8c70ae0b"]],
      ["Makeup Blush Set", ["photo-1518715982419-9015401820ce", "photo-1518715982419-9015401820ce", "photo-1518715982419-9015401820ce"]]
    ]
  },
  {
    category: "Home",
    price: 499,
    items: [
      ["Ceramic Coffee Mug", ["photo-1516646227334-6102731f3c25", "photo-1516646227334-6102731f3c25", "photo-1516646227334-6102731f3c25"]],
      ["Decorative Table Lamp", ["photo-1714942179079-4fddb552d41d", "photo-1714942179079-4fddb552d41d", "photo-1714942179079-4fddb552d41d"]],
      ["Soft Cushion Set", ["photo-1687816043201-2522c4f78d98", "photo-1687816043201-2522c4f78d98", "photo-1687816043201-2522c4f78d98"]],
      ["Minimal Wall Clock", ["photo-1597935258269-c94aca687fbd", "photo-1597935258269-c94aca687fbd", "photo-1597935258269-c94aca687fbd"]],
      ["Cotton Bedsheet Set", ["photo-1778145792155-708f364bd772", "photo-1778145792155-708f364bd772", "photo-1778145792155-708f364bd772"]],
      ["Storage Basket", ["photo-1793613345120-d820af92668e", "photo-1793613345120-d820af92668e", "photo-1793613345120-d820af92668e"]],
      ["Modern Flower Vase", ["photo-1792541844474-e49059c13a25", "photo-1792541844474-e49059c13a25", "photo-1792541844474-e49059c13a25"]],
      ["Cozy Throw Blanket", ["photo-1677519708216-0b28324a3cdc", "photo-1677519708216-0b28324a3cdc", "photo-1677519708216-0b28324a3cdc"]],
      ["Desk Organizer", ["photo-1751107807635-a2ac6035e8dd", "photo-1751107807635-a2ac6035e8dd", "photo-1751107807635-a2ac6035e8dd"]],
      ["Decorative Tray", ["photo-1772459125358-e587337c4a92", "photo-1772459125358-e587337c4a92", "photo-1772459125358-e587337c4a92"]]
    ]
  },
  {
    category: "Accessories",
    price: 299,
    items: [
      ["Classic Sunglasses", ["photo-1511499767150-a48a237f0083", "photo-1517841905240-472988babdf9", "photo-1511499767150-a48a237f0083"]],
      ["Minimal Pendant Necklace", ["photo-1611652022419-a9419f74343d", "photo-1617038220319-276d3cfab638", "photo-1611652022419-a9419f74343d"]],
      ["Everyday Bracelet", ["photo-1617038220319-276d3cfab638", "photo-1611652022419-a9419f74343d", "photo-1617038220319-276d3cfab638"]],
      ["Leather Belt", ["photo-1624222247344-550fb60583dc", "photo-1624222247344-550fb60583dc", "photo-1624222247344-550fb60583dc"]],
      ["Classic Cap", ["photo-1720534490358-bc2ad29d51d5", "photo-1720534490358-bc2ad29d51d5", "photo-1720534490358-bc2ad29d51d5"]],
      ["Silver Earrings", ["photo-1535632066927-ab7c9ab60908", "photo-1617038220319-276d3cfab638", "photo-1535632066927-ab7c9ab60908"]],
      ["Fashion Ring Set", ["photo-1647312281540-47455957ee2a", "photo-1647312281540-47455957ee2a", "photo-1647312281540-47455957ee2a"]],
      ["Minimal Scarf", ["photo-1609803364911-9e275e5a2b44", "photo-1609803364911-9e275e5a2b44", "photo-1609803364911-9e275e5a2b44"]],
      ["Everyday Wallet", ["photo-1603278717510-90ef434af1a3", "photo-1603278717510-90ef434af1a3", "photo-1603278717510-90ef434af1a3"]],
      ["Hair Accessories Set", ["photo-1774301844178-c9ce96b76d92", "photo-1774301844178-c9ce96b76d92", "photo-1774301844178-c9ce96b76d92"]]
    ]
  },
  {
    category: "Bags",
    price: 799,
    items: [
      ["Everyday Tote Bag", ["photo-1732963574895-f4b6af2dec06", "photo-1590874103328-eac38a683ce7", "photo-1732963574895-f4b6af2dec06"]],
      ["Classic Backpack", ["photo-1553062407-98eeb64c6a62", "photo-1622560480654-d96214fdc887", "photo-1553062407-98eeb64c6a62"]],
      ["Mini Shoulder Bag", ["photo-1548036328-c9fa89d128fa", "photo-1584917865442-de89df76afd3", "photo-1548036328-c9fa89d128fa"]],
      ["Travel Duffel Bag", ["photo-1562870152-e9b679706659", "photo-1562870152-e9b679706659", "photo-1562870152-e9b679706659"]],
      ["Laptop Backpack", ["photo-1581605405669-fcdf81165afa", "photo-1562870152-e9b679706659", "photo-1622560480654-d96214fdc887"]],
      ["Crossbody Bag", ["photo-1584917865442-de89df76afd3", "photo-1548036328-c9fa89d128fa", "photo-1584917865442-de89df76afd3"]],
      ["Canvas Shopping Bag", ["photo-1590874103328-eac38a683ce7", "photo-1732963574895-f4b6af2dec06", "photo-1590874103328-eac38a683ce7"]],
      ["Weekend Travel Bag", ["photo-1511301813671-6283d5fba583", "photo-1511301813671-6283d5fba583", "photo-1511301813671-6283d5fba583"]],
      ["Compact Sling Bag", ["photo-1618183876181-3df5b83e7be9", "photo-1618183876181-3df5b83e7be9", "photo-1618183876181-3df5b83e7be9"]],
      ["Classic Handbag", ["photo-1598532163257-ae3c6b2524b6", "photo-1598532163257-ae3c6b2524b6", "photo-1598532163257-ae3c6b2524b6"]]
    ]
  },
  {
    category: "Watches",
    price: 1199,
    items: [
      ["Minimal Analog Watch", ["photo-1524805444758-089113d48a6d", "photo-1524805444758-089113d48a6d", "photo-1524805444758-089113d48a6d"]],
      ["Classic Leather Watch", ["photo-1524592094714-0f0654e20314", "photo-1524592094714-0f0654e20314", "photo-1524592094714-0f0654e20314"]],
      ["Modern Digital Watch", ["photo-1643662416242-c9690e100f79", "photo-1643662416242-c9690e100f79", "photo-1643662416242-c9690e100f79"]],
      ["Everyday Wrist Watch", ["photo-1434493789847-2f02dc6ca35d", "photo-1434493789847-2f02dc6ca35d", "photo-1434493789847-2f02dc6ca35d"]],
      ["Silver Dial Watch", ["photo-1661030420948-862787de0056", "photo-1661030420948-862787de0056", "photo-1661030420948-862787de0056"]],
      ["Sport Style Watch", ["photo-1654195131868-cac1d8429d86", "photo-1654195131868-cac1d8429d86", "photo-1654195131868-cac1d8429d86"]],
      ["Elegant Mesh Watch", ["photo-1732246449746-9f5a227f72fc", "photo-1732246449746-9f5a227f72fc", "photo-1732246449746-9f5a227f72fc"]],
      ["Minimal Black Watch", ["photo-1691865179028-1729b766a5cd", "photo-1691865179028-1729b766a5cd", "photo-1691865179028-1729b766a5cd"]],
      ["Classic Round Watch", ["photo-1508685096489-7aacd43bd3b1", "photo-1508685096489-7aacd43bd3b1", "photo-1508685096489-7aacd43bd3b1"]],
      ["Daily Wear Watch", ["photo-1641979731464-297f60d076ab", "photo-1641979731464-297f60d076ab", "photo-1641979731464-297f60d076ab"]]
    ]
  },
  {
    category: "Sports",
    price: 399,
    items: [
      ["Yoga Mat", ["photo-1767605523281-8b54b3692078", "photo-1767605523281-8b54b3692078", "photo-1767605523281-8b54b3692078"]],
      ["Fitness Water Bottle", ["photo-1680265346124-ba1b82b19d5f", "photo-1680265346124-ba1b82b19d5f", "photo-1680265346124-ba1b82b19d5f"]],
      ["Training Gloves", ["photo-1583473848882-f9a5bc7fd2ee", "photo-1517836357463-d25dfeac3438", "photo-1583473848882-f9a5bc7fd2ee"]],
      ["Sports Backpack", ["photo-1681334921874-5bafe8acf433", "photo-1681334921874-5bafe8acf433", "photo-1681334921874-5bafe8acf433"]],
      ["Exercise Resistance Bands", ["photo-1767404890803-228d5390fcd4", "photo-1767404890803-228d5390fcd4", "photo-1767404890803-228d5390fcd4"]],
      ["Gym Towel Set", ["photo-1790088229891-4f093b66330b", "photo-1790088229891-4f093b66330b", "photo-1790088229891-4f093b66330b"]],
      ["Running Cap", ["photo-1794259627041-6eaf28e15262", "photo-1794259627041-6eaf28e15262", "photo-1794259627041-6eaf28e15262"]],
      ["Fitness Jump Rope", ["photo-1750325020891-093e475f7fe2", "photo-1750325020891-093e475f7fe2", "photo-1750325020891-093e475f7fe2"]],
      ["Sports Bottle", ["photo-1616740540792-3daec604777d", "photo-1616740540792-3daec604777d", "photo-1616740540792-3daec604777d"]],
      ["Workout Bag", ["photo-1708622833152-924c6e364138", "photo-1708622833152-924c6e364138", "photo-1708622833152-924c6e364138"]]
    ]
  },
  {
    category: "Stationery",
    price: 199,
    items: [
      ["Premium Notebook", ["photo-1743385779312-73ea241025d8", "photo-1743385779312-73ea241025d8", "photo-1743385779312-73ea241025d8"]],
      ["Daily Planner", ["photo-1783099779469-5b02ae272c09", "photo-1783099779469-5b02ae272c09", "photo-1783099779469-5b02ae272c09"]],
      ["Pastel Pen Set", ["photo-1567855354833-ac2c4f967b0c", "photo-1567855354833-ac2c4f967b0c", "photo-1567855354833-ac2c4f967b0c"]],
      ["Desk Notebook Set", ["photo-1636014701699-f086cd23fab6", "photo-1636014701699-f086cd23fab6", "photo-1636014701699-f086cd23fab6"]],
      ["Creative Sketchbook", ["photo-1782702497459-bd654d7d4e8e", "photo-1782702497459-bd654d7d4e8e", "photo-1782702497459-bd654d7d4e8e"]],
      ["Sticky Notes Pack", ["photo-1683739147712-b29b1892bc83", "photo-1683739147712-b29b1892bc83", "photo-1683739147712-b29b1892bc83"]],
      ["Minimal Journal", ["photo-1743760521201-ddb298df18cd", "photo-1743760521201-ddb298df18cd", "photo-1743760521201-ddb298df18cd"]],
      ["Study Essentials Kit", ["photo-1726726192184-f06b888b9d5a", "photo-1726726192184-f06b888b9d5a", "photo-1726726192184-f06b888b9d5a"]],
      ["Hardcover Diary", ["photo-1639371040157-55b642d03f4f", "photo-1639371040157-55b642d03f4f", "photo-1639371040157-55b642d03f4f"]],
      ["Colour Marker Set", ["photo-1773609689150-fcecb4f147f4", "photo-1773609689150-fcecb4f147f4", "photo-1773609689150-fcecb4f147f4"]]
    ]
  }
];

export const products = catalogue.flatMap((group, categoryIndex) =>
  group.items.map(([name, imageIds], itemIndex) => {
    const id = categoryIndex * 10 + itemIndex + 1;
    const price = group.price + itemIndex * 75;
    return {
      id,
      name,
      category: group.category,
      price,
      oldPrice: Math.round(price * 1.25),
      rating: Number((4.1 + (itemIndex % 9) / 10).toFixed(1)),
      reviews: 18 + itemIndex * 13 + categoryIndex * 7,
      description: `${name} from LUMORA. A versatile everyday choice with a simple design and practical style. Add your favourite to your collection.`,
      images: [photo(imageIds[0], name === "Computer Mouse" ? 1400 : 900, name === "Computer Mouse" ? 95 : 85)],
      badge: itemIndex % 3 === 0 ? "Bestseller" : itemIndex % 3 === 1 ? "Popular" : "New"
    };
  })
);

export const categories = [
  "All",
  ...catalogue.map((group) => group.category)
];


























