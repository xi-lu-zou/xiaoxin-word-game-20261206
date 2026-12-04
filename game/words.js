// Word Train word lists — hand-written common English words, grouped by category.
// Every list is lowercase, alphabetic only, no repeats inside one category.
const CATEGORIES = [
  {
    id: 'animals', name: 'Animals', emoji: '🦁',
    words: ['ant','ape','bear','beaver','cat','chicken','cow','crab','deer','dog','donkey','duck','eagle','eel','elephant','elk','emu','falcon','fox','frog','goat','goose','gorilla','hamster','horse','iguana','jaguar','koala','lion','llama','monkey','mouse','newt','owl','panda','parrot','penguin','pig','rabbit','raccoon','rat','rhino','shark','sheep','snake','spider','squirrel','tapir','tiger','toad','turkey','turtle','urchin','viper','whale','wolf','yak','zebra']
  },
  {
    id: 'food', name: 'Food', emoji: '🍕',
    words: ['apple','apricot','avocado','bacon','bagel','banana','bean','beef','bread','broccoli','burger','butter','cake','candy','carrot','cheese','cherry','chicken','chocolate','coffee','cookie','corn','cracker','cream','donut','egg','fish','grape','ham','honey','icecream','jam','juice','kiwi','lemon','mango','melon','milk','muffin','noodle','nut','onion','orange','pasta','peach','pear','pepper','pie','pizza','potato','pumpkin','rice','salad','salmon','salt','sandwich','sauce','sausage','soup','steak','sugar','taco','tea','tomato','tuna','waffle','yogurt']
  },
  {
    id: 'places', name: 'Places', emoji: '🏰',
    words: ['airport','alley','apartment','arcade','arena','attic','bakery','bank','barn','beach','bridge','cafe','cabin','castle','cave','church','cinema','city','cliff','clinic','club','college','cottage','desert','diner','dorm','farm','field','forest','garden','garage','gym','harbor','hill','hospital','hotel','house','island','jungle','kitchen','lake','library','lighthouse','mall','market','meadow','mosque','mountain','museum','office','park','parking','pharmacy','plaza','port','prison','pub','pyramid','river','road','roof','room','school','sea','shop','station','store','street','studio','subway','temple','theater','tower','town','trail','tunnel','valley','village','volcano','warehouse','yard','zoo']
  },
  {
    id: 'jobs', name: 'Jobs', emoji: '👩‍🍳',
    words: ['accountant','actor','architect','artist','assistant','auditor','author','baker','banker','barber','barista','biologist','broker','builder','butcher','carpenter','cashier','caterer','chef','chemist','cleaner','clerk','coach','conductor','consultant','cook','courier','curator','dancer','dentist','designer','detective','director','dispatcher','diver','doctor','doorman','driver','editor','electrician','engineer','entrepreneur','examiner','farmer','firefighter','fisherman','florist','gardener','geologist','grocer','guard','guide','hairdresser','inspector','instructor','interpreter','janitor','journalist','judge','lawyer','lecturer','librarian','lifeguard','locksmith','mailman','manager','mason','mathematician','mayor','mechanic','messenger','miner','musician','navigator','notary','nurse','nutritionist','officer','operator','optician','painter','paramedic','pharmacist','photographer','physician','physicist','pianist','pilot','plumber','poet','police','porter','postman','president','principal','producer','professor','programmer','psychologist','publisher','ranger','realtor','receptionist','referee','registrar','repairman','reporter','researcher','resident','roofer','sailor','salesperson','scholar','scientist','secretary','senator','sheriff','singer','soldier','solicitor','steward','student','supervisor','surgeon','surveyor','tailor','teacher','technician','teller','therapist','trader','trainer','translator','treasurer','trucker','tutor','typist','undertaker','usher','veterinarian','waiter','warden','welder','worker','writer','zookeeper']
  },
  {
    id: 'colors', name: 'Colors', emoji: '🎨',
    words: ['amber','aqua','beige','black','blue','bronze','brown','burgundy','cerise','charcoal','coral','cream','crimson','cyan','ebony','emerald','fuchsia','gold','gray','green','indigo','ivory','jade','khaki','lavender','lemon','lilac','lime','magenta','maroon','mint','navy','olive','orange','peach','pink','plum','purple','red','rose','ruby','salmon','scarlet','silver','tan','teal','turquoise','violet','white','yellow']
  },
  {
    id: 'sports', name: 'Sports', emoji: '⚽',
    words: ['archery','badminton','baseball','basketball','bowling','boxing','canoeing','climbing','cricket','cycling','dancing','diving','fencing','football','golf','gymnastics','handball','hockey','hunting','jogging','judo','karate','kayaking','kickboxing','lacrosse','marathon','motocross','netball','paragliding','pingpong','polo','racing','rowing','rugby','running','sailing','skating','skiing','soccer','softball','squash','surfing','swimming','tennis','triathlon','volleyball','walking','weightlifting','wrestling','yoga']
  },
];

