/* Destination details and calculator rates are sample data, in INR.
   To use a photo instead of the drawing, set photo: "images/goa.jpg". */
const DESTINATIONS = [
  // rates: room per night (2 people), transport per person, food and activities per person per day
  {id:"goa",     name:"Goa",       country:"India",     type:"Beach",       scene:"beach",     from:7500,  best:"November to February", photo:"", rates:{room:2500, travel:2000,  food:600,  act:400},
   blurb:"Beaches, forts and seafood shacks.", about:"Split your time between the busy beaches of the north and the quieter south. Old Goa's churches and the spice farms inland make good half-day trips.", sights:["Palolem Beach","Fort Aguada","Old Goa churches"]},
  {id:"kerala",  name:"Kerala",    country:"India",     type:"Backwaters",  scene:"backwater", from:12000, best:"September to March",   photo:"", rates:{room:2800, travel:3500,  food:600,  act:600},
   blurb:"Backwaters, tea hills and houseboats.", about:"A classic loop runs from Kochi to the tea estates of Munnar and ends on the water in Alleppey.", sights:["Alleppey backwaters","Munnar tea estates","Fort Kochi"]},
  {id:"manali",  name:"Manali",    country:"India",     type:"Mountains",   scene:"mountain",  from:9000,  best:"October to June",      photo:"", rates:{room:2200, travel:2500,  food:550,  act:800},
   blurb:"Snow peaks, pine forests and river valleys.", about:"A Himalayan town on the Beas river with easy walks in Old Manali and adventure sports in Solang Valley. Check road conditions in winter.", sights:["Solang Valley","Hadimba Temple","Atal Tunnel"]},
  {id:"jaipur",  name:"Jaipur",    country:"India",     type:"Heritage",    scene:"palace",    from:8000,  best:"October to March",     photo:"", rates:{room:2400, travel:1800,  food:550,  act:500},
   blurb:"Pink-walled bazaars and hill forts.", about:"Forts, palaces and craft markets sit close together, so a short break covers a lot.", sights:["Amber Fort","Hawa Mahal","City Palace"]},
  {id:"andaman", name:"Andaman",   country:"India",     type:"Beach",       scene:"island",    from:24000, best:"October to May",       photo:"", rates:{room:4000, travel:11000, food:900,  act:1200},
   blurb:"Clear water, reefs and quiet islands.", about:"Fly into Port Blair and take a ferry to Swaraj Dweep (Havelock) for snorkelling and long white beaches.", sights:["Radhanagar Beach","Cellular Jail","Elephant Beach"]},
  {id:"dubai",   name:"Dubai",     country:"UAE",       type:"City",        scene:"city",      from:45000, best:"November to March",    photo:"", rates:{room:7500, travel:22000, food:2500, act:3000},
   blurb:"Skyline views, desert safaris and malls.", about:"Pair the city's towers and souks with an evening in the dunes. Check visa and passport rules before booking.", sights:["Burj Khalifa","Desert safari","Deira souks"]},
  {id:"bali",    name:"Bali",      country:"Indonesia", type:"Beach",       scene:"island",    from:42000, best:"April to October",     photo:"", rates:{room:4500, travel:24000, food:1500, act:1800},
   blurb:"Rice terraces, temples and surf.", about:"Base yourself in Ubud for culture and move to the coast for beaches. Check entry rules before booking.", sights:["Ubud rice terraces","Uluwatu Temple","Nusa Penida"]},
  {id:"singapore",name:"Singapore",country:"Singapore", type:"City",        scene:"city",      from:55000, best:"February to April",    photo:"", rates:{room:9000, travel:25000, food:2500, act:3000},
   blurb:"Gardens, hawker food and family parks.", about:"Compact and easy to get around, with Sentosa, the zoo and hawker centres all a short ride apart.", sights:["Gardens by the Bay","Sentosa","Chinatown"]}
];

const FACILITIES = ["Hotel stay","Selected meals","Airport transfers","Intercity car","Activities","Flights","Visa"];

// Listings from MakeMyTrip's public pages, checked 30 Dec 2026. Price is per person.
// Prices change with travel date and departure city.
const MMT = "https://www.makemytrip.com/holidays-";
const pack = (id, dest, name, days, price, stars, activities, extras, page, note = "") => {
  const has = [0, ...extras]; if (activities) has.push(4);
  return {id, dest, name, days, price, stars, activities, has, url: MMT + page, note};
};
// extras: 1 meals, 2 airport transfers, 3 intercity car, 5 flights, 6 visa
const PACKAGES = [
  pack("goa-wanted","goa","Most Wanted Goa Package",5,7001,"3 star",0,[1,2],"india/goa-travel-packages.html"),
  pack("goa-hyatt","goa","Hyatt Centric Candolim Goa",4,16803,"5 star",0,[1,2],"india/goa-travel-packages.html"),
  pack("goa-north","goa","North Goa Beach Escape",4,24174,"4 star",0,[1,2,5],"india/goa-travel-packages.html"),
  pack("kerala-epic","kerala","Epic Kerala",5,16998,"3 star",6,[1,2,3],"india/kerala-travel-packages.html","Price from an older listing"),
  pack("kerala-retreat","kerala","Kerala Retreat: Munnar to Kovalam",7,27097,"3 star",8,[1,2,3],"india/6nights-kerala-tour-packages.html"),
  pack("manali-atal","manali","Relaxing Manali Getaway with Atal Tunnel",5,13973,"4 star",5,[1,2,3],"india/himachal_pradesh-and-manali-trip-packages.html"),
  pack("manali-boutique","manali","Quaint Manali with Boutique Stay",4,14476,"4 star",3,[1,2],"india/3nights-manali-tour-packages.html"),
  pack("jaipur-memorable","jaipur","Memorable Jaipur Holiday",3,11322,"3 star",2,[1,2],"india/jaipur-luxury-packages.html"),
  pack("jaipur-umaid","jaipur","3N Jaipur with Umaid Hotels",4,19957,"3 star",3,[1,2],"india/3nights-jaipur-tour-packages.html"),
  pack("andaman-havelock","andaman","Port Blair and Havelock in 4 Nights",5,24040,"3 star",10,[1,2,3],"india/andaman-adventure-packages.html"),
  pack("andaman-baratang","andaman","Offbeat Andamans with Baratang Stay",8,37423,"3 star",12,[1,2,3],"india/7nights-andaman-tour-packages.html"),
  pack("dubai-saver","dubai","Super Saver Dubai Holiday",5,27539,"3 star",1,[1,6],"international/4nights-dubai-vacation-tour-packages.html"),
  pack("dubai-taj","dubai","Perfect Dubai Escape with Taj Stay",5,50231,"5 star",1,[1,6],"international/4nights-dubai-vacation-tour-packages.html"),
  pack("dubai-meals","dubai","Amazing Dubai Trip with Indian Meals",6,63227,"3 star",15,[1,2,6],"international/dubai-vacation-tour-packages.html"),
  pack("bali-short","bali","Short Bali Adventure",5,13364,"4 star",1,[1,2,6],"international/4nights-bali-vacation-tour-packages.html"),
  pack("bali-saver","bali","Ultimate Bali Super Saver",6,17388,"4 star",2,[1,6],"international/5nights-bali-vacation-tour-packages.html"),
  pack("sg-getaway","singapore","Amazing Singapore Getaway",6,49373,"3 star",2,[1,2,6],"international/3nights-singapore-vacation-tour-packages.html"),
  pack("sg-group","singapore","Spectacular Singapore Group Tour",5,75331,"4 star",6,[1,2,6],"international/4nights-singapore-vacation-tour-packages.html")
];

// multiplier applied to the destination's base rate
const OPTIONS = {
  stay:     {standard:["Standard hotel",1], budget:["Budget stay",.65], premium:["Premium resort",1.9]},
  transport:{standard:["Standard travel",1], saver:["Saver travel",.7],  comfort:["Comfort travel",1.6]},
  food:     {standard:["Casual dining",1],   saver:["Local eats",.65],   premium:["Fine dining",1.8]},
  activity: {standard:["Some activities",1], light:["Mostly relaxing",.4], packed:["Packed schedule",1.8]}
};

// Keep each "from" price equal to the cheapest package, where one exists
DESTINATIONS.forEach(d => {
  const prices = PACKAGES.filter(p => p.dest === d.id).map(p => p.price);
  if (prices.length) d.from = Math.min(...prices);
});
