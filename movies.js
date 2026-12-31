const movies = [
  {
    "title": "007: Casino Royale",
    "tmdbTitle": "Casino Royale",
    "type": "movie",
    "tmdbId": 36557,
    "poster": "https://image.tmdb.org/t/p/w500/lMrxYKKhd4lqRzwUHAy5gcx9PSO.jpg",
    "year": "2006",
    "runtime": "144m",
    "genre": "Adventure / Action / Thriller",
    "director": "Martin Campbell",
    "cast": "Daniel Craig, Eva Green, Mads Mikkelsen, Judi Dench, Jeffrey Wright, Giancarlo Giannini",
    "synopsis": "Le Chiffre, a banker to the world's terrorists, is scheduled to participate in a high-stakes poker game in Montenegro, where he intends to use his winnings to establish his financial grip on the terrorist market. M sends Bond—on his maiden mission as a 00 Agent—to attend this game and prevent Le Chiffre from winning. With the help of Vesper Lynd and Felix Leiter, Bond enters the most important poker game in his already dangerous career.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "007: Die Another Day",
    "tmdbTitle": "Die Another Day",
    "type": "movie",
    "tmdbId": 36669,
    "poster": "https://image.tmdb.org/t/p/w500/bZmGqOhMhaLn8AoFMvFDct4tbrL.jpg",
    "year": "2002",
    "runtime": "133m",
    "genre": "Adventure / Action / Thriller",
    "director": "Lee Tamahori",
    "cast": "Pierce Brosnan, Halle Berry, Toby Stephens, Rosamund Pike, Rick Yune, Judi Dench",
    "synopsis": "James Bond is sent to investigate the connection between a North Korean terrorist and a diamond mogul, who is funding the development of an international space weapon.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "007: Quantum of Solace",
    "tmdbTitle": "Quantum of Solace",
    "type": "movie",
    "tmdbId": 10764,
    "poster": "https://image.tmdb.org/t/p/w500/e3DXXLJHGqMx9yYpXsql1XNljmM.jpg",
    "year": "2008",
    "runtime": "106m",
    "genre": "Adventure / Action / Thriller",
    "director": "Marc Forster",
    "cast": "Daniel Craig, Olga Kurylenko, Mathieu Amalric, Judi Dench, Giancarlo Giannini, Gemma Arterton",
    "synopsis": "Betrayed by Vesper, the woman he loved, 007 fights the urge to make his latest mission personal. Pursuing his determination to uncover the truth, Bond and M interrogate Mr. White, who reveals that the organization that blackmailed Vesper is far more complex and dangerous than anyone had imagined.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "007: Skyfall",
    "tmdbTitle": "Skyfall",
    "type": "movie",
    "tmdbId": 37724,
    "poster": "https://image.tmdb.org/t/p/w500/d0IVecFQvsGdSbnMAHqiYsNYaJT.jpg",
    "year": "2012",
    "runtime": "143m",
    "genre": "Action / Adventure / Thriller",
    "director": "Sam Mendes",
    "cast": "Daniel Craig, Judi Dench, Javier Bardem, Ralph Fiennes, Naomie Harris, Bérénice Marlohe",
    "synopsis": "When Bond's latest assignment goes gravely wrong, agents around the world are exposed and MI6 headquarters is attacked. While M faces challenges to her authority and position from Gareth Mallory, the new Chairman of the Intelligence and Security Committee, it's up to Bond, aided only by field agent Eve, to locate the mastermind behind the attack.",
    "physical": [
      "Blu-ray",
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13"
  },
  {
    "title": "007: Spectre",
    "tmdbTitle": "Spectre",
    "type": "movie",
    "tmdbId": 206647,
    "poster": "https://image.tmdb.org/t/p/w500/zj8ongFhtWNsVlfjOGo8pSr7PQg.jpg",
    "year": "2015",
    "runtime": "148m",
    "genre": "Action / Adventure / Thriller",
    "director": "Sam Mendes",
    "cast": "Daniel Craig, Christoph Waltz, Léa Seydoux, Ralph Fiennes, Monica Bellucci, Ben Whishaw",
    "synopsis": "A cryptic message from Bond’s past sends him on a trail to uncover a sinister organization. While M battles political forces to keep the secret service alive, Bond peels back the layers of deceit to reveal the terrible truth behind SPECTRE.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13"
  },
  {
    "title": "10 Things I Hate About You",
    "tmdbTitle": "10 Things I Hate About You",
    "type": "movie",
    "tmdbId": 4951,
    "poster": "https://image.tmdb.org/t/p/w500/ujERk3aKABXU3NDXOAxEQYTHe9A.jpg",
    "year": "1999",
    "runtime": "97m",
    "genre": "Comedy / Romance / Drama / Rom-Com",
    "director": "Gil Junger",
    "cast": "Heath Ledger, Julia Stiles, Joseph Gordon-Levitt, Larisa Oleynik, David Krumholtz, Andrew Keegan",
    "synopsis": "On the first day at his new school, Cameron instantly falls for Bianca, the gorgeous girl of his dreams. The only problem is that Bianca is forbidden to date until her ill-tempered, completely un-dateable older sister Kat goes out, too. In an attempt to solve his problem, Cameron singles out the only guy who could possibly be a match for Kat: a mysterious bad boy with a nasty reputation of his own.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "101 Dalmatians",
    "tmdbTitle": "101 Dalmatians",
    "type": "movie",
    "tmdbId": 12230,
    "poster": "https://image.tmdb.org/t/p/w500/kSlYq6FrBUviGSEh8v4L9nrSnBT.jpg",
    "year": "1961",
    "runtime": "79m",
    "genre": "Adventure / Animation / Comedy / Family",
    "director": "Wolfgang Reitherman, Clyde Geronimi",
    "cast": "Rod Taylor, J. Pat O'Malley, Betty Lou Gerson, Martha Wentworth, Ben Wright, Cate Bauer",
    "synopsis": "When a litter of dalmatian puppies are abducted by the minions of Cruella De Vil, the parents must find them before she uses them for a diabolical fashion statement.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "12 Angry Men",
    "tmdbTitle": "12 Angry Men",
    "type": "movie",
    "tmdbId": 389,
    "poster": "https://image.tmdb.org/t/p/w500/zhG3vKWyDRaZYoaww1UVAi29T9h.jpg",
    "year": "1957",
    "runtime": "97m",
    "genre": "Drama",
    "rated": "NR",
    "director": "Sidney Lumet",
    "cast": "Martin Balsam, John Fiedler, Lee J. Cobb, E.G. Marshall, Jack Klugman, Edward Binns",
    "synopsis": "The defense and the prosecution have rested and the jury is filing into the jury room to decide if a young Spanish-American is guilty or innocent of murdering his father. What begins as an open and shut case soon becomes a mini-drama of each of the jurors' prejudices and preconceptions about the trial, the accused, and each other.",
    "physical": [],
    "digital": [
      "Prime"
    ]
  },
  {
    "title": "2 Fast 2 Furious",
    "tmdbTitle": "2 Fast 2 Furious",
    "type": "movie",
    "tmdbId": 584,
    "poster": "https://image.tmdb.org/t/p/w500/6nDZExrDKIXvSAghsFKVFRVJuSf.jpg",
    "year": "2003",
    "runtime": "108m",
    "genre": "Action / Crime / Thriller",
    "rated": "PG-13",
    "director": "John Singleton",
    "cast": "Paul Walker, Tyrese Gibson, Eva Mendes, Cole Hauser, Ludacris, James Remar",
    "synopsis": "It's a major double-cross when former police officer Brian O'Conner teams up with his ex-con buddy Roman Pearce to transport a shipment of \"dirty\" money for shady Miami-based import-export dealer Carter Verone. But the guys are actually working with undercover agent Monica Fuentes to bring Verone down.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "2001: A Space Odyssey",
    "tmdbTitle": "2001: A Space Odyssey",
    "type": "movie",
    "tmdbId": 62,
    "poster": "https://image.tmdb.org/t/p/w500/ve72VxNqjGM69Uky4WTo2bK6rfq.jpg",
    "year": "1968",
    "runtime": "149m",
    "genre": "Science Fiction / Mystery / Adventure",
    "director": "Stanley Kubrick",
    "cast": "Keir Dullea, Gary Lockwood, William Sylvester, Douglas Rain, Daniel Richter, Leonard Rossiter",
    "synopsis": "Humanity finds a mysterious object buried beneath the lunar surface and sets off to find its origins with the help of HAL 9000, the world's most advanced super computer.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "G"
  },
  {
    "title": "2016 World Series Champions: The Chicago Cubs",
    "type": "misc",
    "tmdbId": 522710,
    "poster": "https://image.tmdb.org/t/p/w500/kql8l06FjXuZ7yqmWQItFYg4NVB.jpg",
    "year": "2016",
    "runtime": "98m",
    "genre": "Documentary",
    "director": "Jed Tuminaro",
    "cast": "Vince Vaughn",
    "synopsis": "This historic official film from Major League Baseball presents the exciting story of the Chicago Cubs 2016 World Series championship run through comprehensive highlights, exclusive access and interviews, and breathtaking footage.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [],
    "categories": [
      "baseball"
    ],
    "rated": "NR",
    "tmdbTitle": "2016 World Series Champions: The Chicago Cubs"
  },
  {
    "title": "21",
    "tmdbTitle": "21",
    "type": "movie",
    "tmdbId": 8065,
    "poster": "https://image.tmdb.org/t/p/w500/efG8Po57alqSlhqHU1lXJ3duG6t.jpg",
    "year": "2008",
    "runtime": "123m",
    "genre": "Drama / Crime",
    "director": "Robert Luketic",
    "cast": "Jim Sturgess, Kevin Spacey, Kate Bosworth, Aaron Yoo, Liza Lapira, Jacob Pitts",
    "synopsis": "Ben Campbell is a young, highly intelligent student at M.I.T. who strives to succeed. Wanting a scholarship to transfer to Harvard School of Medicine to become a doctor, Ben learns that he cannot afford the $300,000 tuition as he comes from a poor, working-class background. But one evening, Ben is introduced by his unorthodox math professor to a small but secretive club of five students, Jill, Choi, Kianna, and Fisher, who are being trained by Professor Rosa to count cards at blackjack.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "21 Jump Street",
    "tmdbTitle": "21 Jump Street",
    "type": "movie",
    "tmdbId": 64688,
    "poster": "https://image.tmdb.org/t/p/w500/8v3Sqv9UcIUC4ebmpKWROqPBINZ.jpg",
    "year": "2012",
    "runtime": "109m",
    "genre": "Action / Comedy / Crime",
    "rated": "R",
    "director": "Phil Lord, Christopher Miller",
    "cast": "Jonah Hill, Channing Tatum, Brie Larson, Dave Franco, Rob Riggle, DeRay Davis",
    "synopsis": "When cops Schmidt and Jenko join the secret Jump Street unit, they use their youthful appearances to go undercover as high school students. They trade in their guns and badges for backpacks, and set out to shut down a dangerous drug ring. But, as time goes on, Schmidt and Jenko discover that high school is nothing like it was just a few years earlier -- and, what's more, they must again confront the teenage terror and anxiety they thought they had left behind.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "22 Jump Street",
    "tmdbTitle": "22 Jump Street",
    "type": "movie",
    "tmdbId": 187017,
    "poster": "https://image.tmdb.org/t/p/w500/850chzYHYbT3IISl6Q7dbBuFP2B.jpg",
    "year": "2014",
    "runtime": "112m",
    "genre": "Crime / Comedy / Action",
    "rated": "R",
    "director": "Phil Lord, Christopher Miller",
    "cast": "Jonah Hill, Channing Tatum, Peter Stormare, Wyatt Russell, Amber Stevens West, Jillian Bell",
    "synopsis": "After making their way through high school (twice), big changes are in store for officers Schmidt and Jenko when they go deep undercover at a local college. But when Jenko meets a kindred spirit on the football team, and Schmidt infiltrates the bohemian art major scene, they begin to question their partnership. Now they don't have to just crack the case - they have to figure out if they can have a mature relationship. If these two overgrown adolescents can grow from freshmen into real men, college might be the best thing that ever happened to them.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "25th Hour",
    "tmdbTitle": "25th Hour",
    "type": "movie",
    "tmdbId": 1429,
    "poster": "https://image.tmdb.org/t/p/w500/uW7tTRElr2tRhmAVESzvHy4ByXg.jpg",
    "year": "2002",
    "runtime": "135m",
    "genre": "Crime / Drama",
    "director": "Spike Lee",
    "cast": "Edward Norton, Philip Seymour Hoffman, Barry Pepper, Rosario Dawson, Anna Paquin, Brian Cox",
    "synopsis": "On the eve of a seven-year prison sentence, a New York drug dealer spends his final day of freedom confronting his past, his relationships, and the choices that led to his downfall in a city still reeling from 9/11.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "28 Days",
    "tmdbTitle": "28 Days",
    "type": "movie",
    "tmdbId": 10468,
    "poster": "https://image.tmdb.org/t/p/w500/tlgz7Shx0UavR5pyITeJ2mUHKFI.jpg",
    "year": "2000",
    "runtime": "103m",
    "genre": "Comedy / Drama",
    "director": "Betty Thomas",
    "cast": "Sandra Bullock, Viggo Mortensen, Dominic West, Elizabeth Perkins, Azura Skye, Steve Buscemi",
    "synopsis": "After getting into a car accident while drunk on the day of her sister's wedding, Gwen Cummings is given a choice between prison or a rehab center. She chooses rehab, but is extremely resistant to taking part in any of the treatment programs they have to offer, refusing to admit that she has an alcohol addiction.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "300",
    "tmdbTitle": "300",
    "type": "movie",
    "tmdbId": 1271,
    "poster": "https://image.tmdb.org/t/p/w500/h7Lcio0c9ohxPhSZg42eTlKIVVY.jpg",
    "year": "2007",
    "runtime": "117m",
    "genre": "Action / Adventure / War",
    "director": "Zack Snyder",
    "cast": "Gerard Butler, Lena Headey, Dominic West, David Wenham, Vincent Regan, Michael Fassbender",
    "synopsis": "A story very loosely based the 480 B.C. Battle of Thermopylae, where the King of Sparta led his army against the advancing Persians.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "300: Rise of an Empire",
    "tmdbTitle": "300: Rise of an Empire",
    "type": "movie",
    "tmdbId": 53182,
    "poster": "https://image.tmdb.org/t/p/w500/wYDdWN1McB1Sio4z1dPSkb40Z78.jpg",
    "year": "2014",
    "runtime": "102m",
    "genre": "Action / Drama / War",
    "director": "Noam Murro",
    "cast": "Sullivan Stapleton, Eva Green, Lena Headey, Callan Mulvey, David Wenham, Rodrigo Santoro",
    "synopsis": "Greek general Themistocles attempts to unite all of Greece by leading the charge that will change the course of the war. Themistocles faces the massive invading Persian forces led by mortal-turned-god, Xerxes and Artemesia, the vengeful commander of the Persian navy.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "40 Days and 40 Nights",
    "type": "movie",
    "tmdbId": 2752,
    "poster": "https://image.tmdb.org/t/p/w500/pQTZX4gOEEkkMVFIRWtIrCpozeu.jpg",
    "year": "2002",
    "runtime": "94m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Michael Lehmann",
    "cast": "Josh Hartnett, Shannyn Sossamon, Paulo Costanzo, Vinessa Shaw, Maggie Gyllenhaal, Adam Trese",
    "synopsis": "Matt Sullivan's last big relationship ended in disaster and ever since his heart's been aching and his commitment's been lacking. Then came Lent, that time of year when everybody gives something up. That's when Matt decides to go where no man's gone before and make a vow: No sex. Whatsoever. For 40 straight days. At first he has everything under control. That is until the woman of his dreams, Erica, walks into his life.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "40 Days and 40 Nights"
  },
  {
    "title": "40-Year-Old Virgin, The",
    "tmdbTitle": "The 40 Year-Old Virgin",
    "type": "movie",
    "tmdbId": 6957,
    "poster": "https://image.tmdb.org/t/p/w500/mVeoqL37gzhMXQVpONi9DGOQ3tZ.jpg",
    "year": "2005",
    "runtime": "116m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Judd Apatow",
    "cast": "Steve Carell, Catherine Keener, Paul Rudd, Romany Malco, Seth Rogen, Elizabeth Banks",
    "synopsis": "Andy Stitzer has a pleasant life with a nice apartment and a job stamping invoices at an electronics store. But at age 40, there's one thing Andy hasn't done, and it's really bothering his sex-obsessed male co-workers: Andy is still a virgin. Determined to help Andy get laid, the guys make it their mission to de-virginize him. But it all seems hopeless until Andy meets small business owner Trish, a single mom.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "4:30 Movie, The",
    "tmdbTitle": "The 4:30 Movie",
    "type": "movie",
    "tmdbId": 1146556,
    "poster": "https://image.tmdb.org/t/p/w500/u6VkCZExHhQ55N24exaqXQmsOL4.jpg",
    "year": "2024",
    "runtime": "88m",
    "genre": "Comedy / Romance",
    "rated": "R",
    "director": "Kevin Smith",
    "cast": "Siena Agudong, Austin Zajur, Nicholas Cirillo, Reed Northrup, Ken Jeong, Sam Richardson",
    "synopsis": "In the summer of 1986, three sixteen year old friends spend their Saturdays sneaking into movies at the local multiplex. But when one of the guys also invites the girl of his dreams to see the latest comedy, each of the teens learn more about life and love.",
    "physical": [],
    "digital": [
      "Fandango",
      "Prime"
    ]
  },
  {
    "title": "50 First Dates",
    "tmdbTitle": "50 First Dates",
    "type": "movie",
    "tmdbId": 1824,
    "poster": "https://image.tmdb.org/t/p/w500/lzUI2Cg7OMfcUNv3f7MywYNBjs6.jpg",
    "year": "2004",
    "runtime": "99m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Peter Segal",
    "cast": "Adam Sandler, Drew Barrymore, Rob Schneider, Sean Astin, Lusia Strus, Dan Aykroyd",
    "synopsis": "Henry is a player skilled at seducing women. But when this veterinarian meets Lucy, a girl with a quirky problem when it comes to total recall, he realizes it's possible to fall in love all over again…and again, and again. That's because the delightful Lucy has no short-term memory, so Henry must woo her day after day until he finally sweeps her off her feet.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "500 Days of Summer",
    "type": "movie",
    "tmdbId": 19913,
    "poster": "https://image.tmdb.org/t/p/w500/qXAuQ9hF30sQRsXf40OfRVl0MJZ.jpg",
    "year": "2009",
    "runtime": "95m",
    "genre": "Comedy / Drama / Romance / Rom-Com",
    "director": "Marc Webb",
    "cast": "Joseph Gordon-Levitt, Zooey Deschanel, Geoffrey Arend, Chloë Grace Moretz, Matthew Gray Gubler, Clark Gregg",
    "synopsis": "Tom, greeting-card writer and hopeless romantic, is caught completely off-guard when his girlfriend, Summer, suddenly dumps him. He reflects on their 500 days together to try to figure out where their love affair went sour, and in doing so, Tom rediscovers his true passions in life.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "(500) Days of Summer"
  },
  {
    "title": "61*",
    "type": "movie",
    "tmdbId": 20536,
    "poster": "https://image.tmdb.org/t/p/w500/hAbxkPCC8pWYZy4kcftS3H3oku7.jpg",
    "year": "2001",
    "runtime": "129m",
    "genre": "TV Movie / Drama / History",
    "director": "Billy Crystal",
    "cast": "Barry Pepper, Thomas Jane, Anthony Michael Hall, Richard Masur, Bruce McGill, Chris Bauer",
    "synopsis": "In 1961, Roger Maris and Mickey Mantle played for the New York Yankees. One, Mantle, was universally loved, while the other, Maris, was universally hated. Both men started off with a bang, and both were nearing Babe Ruth's 60 home run record. Which man would reach it?",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "baseball"
    ],
    "tmdbTitle": "61*",
    "rated": "R"
  },
  {
    "title": "8 Mile",
    "tmdbTitle": "8 Mile",
    "type": "movie",
    "tmdbId": 65,
    "poster": "https://image.tmdb.org/t/p/w500/7BmQj8qE1FLuLTf7Xjf9sdIHzoa.jpg",
    "year": "2002",
    "runtime": "111m",
    "genre": "Drama / Music",
    "director": "Curtis Hanson",
    "cast": "Eminem, Kim Basinger, Mekhi Phifer, Brittany Murphy, Evan Jones, Omar Benson Miller",
    "synopsis": "For Jimmy Smith, Jr., life is a daily fight just to keep hope alive. Feeding his dreams in Detroit's vibrant music scene, Jimmy wages an extraordinary personal struggle to find his own voice - and earn a place in a world where rhymes rule, legends are born and every moment… is another chance.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "8-Bit Christmas",
    "tmdbTitle": "8-Bit Christmas",
    "type": "movie",
    "tmdbId": 802217,
    "poster": "https://image.tmdb.org/t/p/w500/5YwaISdOwp8Zu6O7kwBeUn8a7Pu.jpg",
    "year": "2021",
    "runtime": "98m",
    "genre": "Family / Comedy",
    "rated": "PG",
    "director": "Michael Dowse",
    "cast": "Winslow Fegley, Neil Patrick Harris, Steve Zahn, June Diane Raphael, Bellaluna Resnick, Sophia Reid-Gantzert",
    "synopsis": "In suburban Chicago during the late 1980s, ten-year-old Jake Doyle embarks on a herculean quest to get the latest and greatest video game system for Christmas.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere",
      "Prime"
    ],
    "categories": [
      "christmas"
    ]
  },
  {
    "title": "A Bad Moms Christmas",
    "tmdbTitle": "A Bad Moms Christmas",
    "type": "movie",
    "tmdbId": 431530,
    "poster": "https://image.tmdb.org/t/p/w500/gPNHolu7AGnrB7r5kvJRRTfwMFR.jpg",
    "year": "2017",
    "runtime": "104m",
    "genre": "Comedy",
    "director": "Scott Moore, Jon Lucas",
    "cast": "Mila Kunis, Kristen Bell, Kathryn Hahn, Christine Baranski, Susan Sarandon, Cheryl Hines",
    "synopsis": "Amy, Kiki and Carla – three under-appreciated and over-burdened women – rebel against the challenges and expectations of the Super Bowl for mothers: Christmas. And if creating a more perfect holiday for their families wasn’t hard enough, they have to do all of that while hosting and entertaining their own mothers.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "christmas"
    ],
    "rated": "R"
  },
  {
    "title": "A Christmas Story",
    "type": "movie",
    "tmdbId": 850,
    "poster": "https://image.tmdb.org/t/p/w500/34nSHYqmb7222tiqiuKqKJmZiQa.jpg",
    "year": "1983",
    "runtime": "93m",
    "genre": "Comedy / Family",
    "director": "Bob Clark",
    "cast": "Melinda Dillon, Darren McGavin, Peter Billingsley, Jean Shepherd, Ian Petrella, Scott Schwartz",
    "synopsis": "The comic mishaps and adventures of a young boy named Ralph, trying to convince his parents, teachers, and Santa that a Red Ryder B.B. gun really is the perfect Christmas gift for the 1940s.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "christmas"
    ],
    "rated": "PG",
    "tmdbTitle": "A Christmas Story"
  },
  {
    "title": "A Clockwork Orange",
    "tmdbTitle": "A Clockwork Orange",
    "type": "movie",
    "tmdbId": 185,
    "poster": "https://image.tmdb.org/t/p/w500/4sHeTAp65WrSSuc05nRBKddhBxO.jpg",
    "year": "1971",
    "runtime": "137m",
    "genre": "Science Fiction / Crime",
    "director": "Stanley Kubrick",
    "cast": "Malcolm McDowell, Patrick Magee, Carl Duering, Michael Bates, Warren Clarke, James Marcus",
    "synopsis": "In a near-future Britain, young Alexander DeLarge and his pals get their kicks beating and raping anyone they please. When not destroying the lives of others, Alex swoons to the music of Beethoven. The state, eager to crack down on juvenile crime, gives an incarcerated Alex the option to undergo an invasive procedure that'll rob him of all personal agency. In a time when conscience is a commodity, can Alex change his tune?",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "NC-17"
  },
  {
    "title": "A Few Good Men",
    "tmdbTitle": "A Few Good Men",
    "type": "movie",
    "tmdbId": 881,
    "poster": "https://image.tmdb.org/t/p/w500/rLOk4z9zL1tTukIYV56P94aZXKk.jpg",
    "year": "1992",
    "runtime": "138m",
    "genre": "Drama",
    "director": "Rob Reiner",
    "cast": "Tom Cruise, Jack Nicholson, Demi Moore, Kevin Bacon, Kiefer Sutherland, Kevin Pollak",
    "synopsis": "When cocky military lawyer Lt. Daniel Kaffee and his co-counsel, Lt. Cmdr. JoAnne Galloway, are assigned to a murder case, they uncover a hazing ritual that could implicate high-ranking officials such as shady Col. Nathan Jessep.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "A Goofy Movie",
    "tmdbTitle": "A Goofy Movie",
    "type": "movie",
    "tmdbId": 15789,
    "poster": "https://image.tmdb.org/t/p/w500/bycmMhO3iIoEDzP768sUjq2RV4T.jpg",
    "year": "1995",
    "runtime": "78m",
    "genre": "Adventure / Comedy / Romance / Animation / Family",
    "director": "Kevin Lima",
    "cast": "Bill Farmer, Jason Marsden, Aaron Lohr, Jim Cummings, Rob Paulsen, Kellie Martin",
    "synopsis": "Goofy’s teenage son Max is desperate to impress his crush and fit in at school. After well-meaning but ignorant Goofy suddenly whisks him away on a cross-country road trip—messing up Max’s first date plans in the process—Goofy’s old-school parenting and Max’s desire for independence lead to a vacation of hilarious mishaps, as they both learn to see eye to eye and listen to each other.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "A Guy Thing",
    "tmdbTitle": "A Guy Thing",
    "type": "movie",
    "tmdbId": 9582,
    "poster": "https://image.tmdb.org/t/p/w500/wWiPuP1wMW32pjX8Q9TEj69TxWI.jpg",
    "year": "2003",
    "runtime": "101m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Chris Koch",
    "cast": "Jason Lee, Selma Blair, Julia Stiles, Shawn Hatosy, Lochlyn Munro, James Brolin",
    "synopsis": "Paul Morse is a good guy. When his friends throw him a wild bachelor party, he just wants to keep his conscience clean -- which is why he's shocked when he wakes up in bed with a beautiful girl named Becky and can't remember the night before. Desperate to keep his fiancée, Karen, from finding out what may or may not be the truth, he tells her a teensy lie. Soon his lies are spiraling out of control and his life is a series of comical misunderstandings.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "A History of Violence",
    "tmdbTitle": "A History of Violence",
    "type": "movie",
    "tmdbId": 59,
    "poster": "https://image.tmdb.org/t/p/w500/rrc6GiAKHDrUjp8OmdVng9hRWBn.jpg",
    "year": "2005",
    "runtime": "96m",
    "genre": "Drama / Thriller / Crime",
    "director": "David Cronenberg",
    "cast": "Viggo Mortensen, Maria Bello, Ed Harris, William Hurt, Ashton Holmes, Peter MacNeill",
    "synopsis": "An average family is thrust into the spotlight after the father commits a seemingly self-defense murder at his diner.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "A Knight's Tale",
    "tmdbTitle": "A Knight's Tale",
    "type": "movie",
    "tmdbId": 9476,
    "poster": "https://image.tmdb.org/t/p/w500/srb1XnrlDZHcdpjBKqUu4qAzxKU.jpg",
    "year": "2001",
    "runtime": "133m",
    "genre": "Adventure / Drama / Romance / Action",
    "director": "Brian Helgeland",
    "cast": "Heath Ledger, Rufus Sewell, Shannyn Sossamon, Paul Bettany, Laura Fraser, Mark Addy",
    "synopsis": "William Thatcher, a knight's peasant apprentice, gets a chance at glory when the knight dies suddenly mid-tournament. Posing as a knight himself, William won't stop until he's crowned tournament champion—assuming matters of the heart don't get in the way.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "A League of Their Own",
    "type": "movie",
    "tmdbId": 11287,
    "poster": "https://image.tmdb.org/t/p/w500/f9BtX6wYOwJUyfUr4vyeT3COz6m.jpg",
    "year": "1992",
    "runtime": "128m",
    "genre": "Comedy / Drama",
    "director": "Penny Marshall",
    "cast": "Tom Hanks, Geena Davis, Lori Petty, Madonna, Rosie O'Donnell, Megan Cavanagh",
    "synopsis": "As America's stock of athletic young men is depleted during World War II, a professional all-female baseball league springs up in the Midwest, funded by publicity-hungry candy maker Walter Harvey. Competitive sisters Dottie Hinson and Kit Keller spar with each other, scout Ernie Capadino and grumpy has-been coach Jimmy Dugan on their way to fame.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "baseball"
    ],
    "rated": "PG",
    "tmdbTitle": "A League of Their Own"
  },
  {
    "title": "A Man Apart",
    "type": "movie",
    "tmdbId": 8409,
    "poster": "https://image.tmdb.org/t/p/w500/mgcGj39KYcyPx6zDiICHsPQNAJQ.jpg",
    "year": "2003",
    "runtime": "109m",
    "genre": "Action / Drama / Crime",
    "director": "F. Gary Gray",
    "cast": "Vin Diesel, Larenz Tate, Timothy Olyphant, Geno Silva, Jacqueline Obradors, Steve Eastin",
    "synopsis": "When Vetter's wife is killed in a botched hit organized by Diablo, he seeks revenge against those responsible. But in the process, Vetter and Hicks have to fight their way up the chain to get to Diablo but it's easier said than done when all Vetter can focus on is revenge.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "A Man Apart"
  },
  {
    "title": "A Merry Friggin' Christmas",
    "tmdbTitle": "A Merry Friggin' Christmas",
    "type": "movie",
    "tmdbId": 286532,
    "poster": "https://image.tmdb.org/t/p/w500/yiBwooPaWWPI0Q3B8XqvY6AJn3L.jpg",
    "year": "2014",
    "runtime": "82m",
    "genre": "Comedy",
    "director": "Tristram Shapeero",
    "cast": "Joel McHale, Lauren Graham, Clark Duke, Oliver Platt, Wendi McLendon-Covey, Tim Heidecker",
    "synopsis": "Boyd Mitchler and his family must spend Christmas with his estranged family of misfits. Upon realizing that he left all his son's gifts at home, he hits the road with his dad in an attempt to make the 8-hour round trip before sunrise.",
    "physical": [],
    "digital": [
      "Prime"
    ],
    "categories": [
      "christmas"
    ],
    "rated": "PG-13"
  },
  {
    "title": "A Star Is Born",
    "tmdbTitle": "A Star Is Born",
    "type": "movie",
    "tmdbId": 332562,
    "poster": "https://image.tmdb.org/t/p/w500/wrFpXMNBRj2PBiN4Z5kix51XaIZ.jpg",
    "year": "2018",
    "runtime": "136m",
    "genre": "Music / Drama / Romance",
    "director": "Bradley Cooper",
    "cast": "Lady Gaga, Bradley Cooper, Sam Elliott, Andrew Dice Clay, Rafi Gavron, Anthony Ramos",
    "synopsis": "Seasoned musician Jackson Maine discovers — and falls in love with — struggling artist Ally. She has just about given up on her dream to make it big as a singer — until Jack coaxes her into the spotlight. But even as Ally's career takes off, the personal side of their relationship is breaking down, as Jack fights an ongoing battle with his own internal demons.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "A Very Harold & Kumar Christmas",
    "tmdbTitle": "A Very Harold & Kumar Christmas",
    "type": "movie",
    "tmdbId": 55465,
    "poster": "https://image.tmdb.org/t/p/w500/cncxLilRHKayn8VKhzjAMHkbN4f.jpg",
    "year": "2011",
    "runtime": "90m",
    "genre": "Comedy",
    "director": "Todd Strauss-Schulson",
    "cast": "John Cho, Kal Penn, Paula Garcés, Neil Patrick Harris, Elias Koteas, Danneel Ackles",
    "synopsis": "Six years have elapsed since Guantanamo Bay, leaving Harold and Kumar estranged from one another with very different families, friends and lives. But when Kumar arrives on Harold's doorstep during the holiday season with a mysterious package in hand, he inadvertently burns down Harold's father-in-law's beloved Christmas tree. To fix the problem, Harold and Kumar embark on a mission through New York City to find the perfect Christmas tree, once again stumbling into trouble at every single turn.",
    "physical": [
      "Blu-ray",
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "christmas"
    ],
    "rated": "R"
  },
  {
    "title": "A Very Nutty Christmas",
    "tmdbTitle": "A Very Nutty Christmas",
    "type": "movie",
    "tmdbId": 550651,
    "poster": "https://image.tmdb.org/t/p/w500/dZsYTYA4YvZ727UbfXGshqwmygk.jpg",
    "year": "2018",
    "runtime": "80m",
    "genre": "TV Movie / Family",
    "director": "Colin Theys",
    "cast": "Melissa Joan Hart, Barry Watson, Marissa Jaret Winokur, Conchata Ferrell, Rizwan Manji, Richard Riehle",
    "synopsis": "Hard-working bakery owner Kate Holiday, has more cookie orders than she has time to fill this holiday season, and when her boyfriend suddenly breaks up with her, any shred of Christmas joy she was hanging onto, immediately disappears. After Kate hangs the last ornament on the tree and goes to bed, she awakens the next morning to a little bit of Christmas magic. She gets the surprise of her life when Chip, a handsome soldier who may or may not be the Nutcracker Prince from Tchaikovsky’s “The Nutcracker,” appears in her living room.",
    "physical": [],
    "digital": [
      "Prime"
    ],
    "categories": [
      "christmas"
    ],
    "rated": "NR"
  },
  {
    "title": "A-Team, The",
    "tmdbTitle": "The A-Team",
    "type": "movie",
    "tmdbId": 34544,
    "poster": "https://image.tmdb.org/t/p/w500/bkAWEx5g5tvRPjtDQyvIZ7LRxQm.jpg",
    "year": "2010",
    "runtime": "117m",
    "genre": "Action / Comedy / Crime",
    "director": "Joe Carnahan",
    "cast": "Liam Neeson, Bradley Cooper, Jessica Biel, Quinton 'Rampage' Jackson, Sharlto Copley, Patrick Wilson",
    "synopsis": "A man who loves when a plan comes together, Col. Hannibal Smith leads a close-knit team of elite operatives and Iraq War veterans. Framed for a crime they didn't commit, Smith and his men, Capt. H.M. ‘Howling Mad’ Murdock , Sgt. Bosco ‘B.A.’ Baracus, and Lt. Templeton ‘Faceman’ Peck, break out and go rogue, using their special talents to clear their names and find the perpetrator. Hot on their trail is Capt. Charissa Sosa, who was once involved with a member of Smith's team and has sworn to capture them, no matter what it takes.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "About Last Night...",
    "tmdbTitle": "About Last Night...",
    "type": "movie",
    "tmdbId": 18169,
    "poster": "https://image.tmdb.org/t/p/w500/9KqG5OFi3NLJYBbsDSA8pZ3dln.jpg",
    "year": "1986",
    "runtime": "113m",
    "genre": "Comedy / Drama / Romance / Rom-Com",
    "rated": "R",
    "director": "Edward Zwick",
    "cast": "Rob Lowe, Demi Moore, Jim Belushi, Elizabeth Perkins, George DiCenzo, Robin Thomas",
    "synopsis": "A man and woman meet and try to have a romantic affair, despite their personal problems and the interference of their disapproving friends.",
    "physical": [],
    "digital": [
      "Fandango"
    ]
  },
  {
    "title": "Abraham Lincoln: Vampire Hunter",
    "tmdbTitle": "Abraham Lincoln: Vampire Hunter",
    "type": "movie",
    "tmdbId": 72331,
    "poster": "https://image.tmdb.org/t/p/w500/qv8deK0ZmutAuEpejruQKApIy6r.jpg",
    "year": "2012",
    "runtime": "105m",
    "genre": "Action / Fantasy / Horror",
    "director": "Timur Bekmambetov",
    "cast": "Benjamin Walker, Dominic Cooper, Anthony Mackie, Mary Elizabeth Winstead, Rufus Sewell, John Rothman",
    "synopsis": "President Lincoln's mother is killed by a supernatural creature, which fuels his passion to crush vampires and their slave-owning helpers.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Accountant 2, The",
    "type": "movie",
    "tmdbId": 870028,
    "poster": "https://image.tmdb.org/t/p/w500/lUvfTcOZiK0sdcX0WNLPbMyKjGm.jpg",
    "year": "2025",
    "runtime": "133m",
    "genre": "Mystery / Crime / Thriller",
    "director": "Gavin O'Connor",
    "cast": "Ben Affleck, Jon Bernthal, Cynthia Addai-Robinson, J.K. Simmons, Allison Robertson, Alison Wright",
    "synopsis": "When an old acquaintance is murdered, Wolff is compelled to solve the case. Realizing more extreme measures are necessary, Wolff recruits his estranged and highly lethal brother, Brax, to help. In partnership with Marybeth Medina, they uncover a deadly conspiracy, becoming targets of a ruthless network of killers who will stop at nothing to keep their secrets buried.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "R",
    "tmdbTitle": "The Accountant²"
  },
  {
    "title": "Accountant, The",
    "tmdbTitle": "The Accountant",
    "type": "movie",
    "tmdbId": 302946,
    "poster": "https://image.tmdb.org/t/p/w500/fceheXB5fC4WrLVuWJ6OZv9FXYr.jpg",
    "year": "2016",
    "runtime": "128m",
    "genre": "Crime / Thriller / Drama",
    "director": "Gavin O'Connor",
    "cast": "Ben Affleck, Anna Kendrick, J.K. Simmons, Jon Bernthal, Jeffrey Tambor, Cynthia Addai-Robinson",
    "synopsis": "As a math savant uncooks the books for a new client, the Treasury Department closes in on his activities and the body count starts to rise.",
    "physical": [
      "Blu-ray",
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Ace Ventura: Pet Detective",
    "type": "movie",
    "tmdbId": 3049,
    "poster": "https://image.tmdb.org/t/p/w500/pqiRuETmuSybfnVZ7qyeoXhQyN1.jpg",
    "year": "1994",
    "runtime": "86m",
    "genre": "Comedy / Crime / Mystery",
    "director": "Tom Shadyac",
    "cast": "Jim Carrey, Courteney Cox, Sean Young, Tone Loc, Dan Marino, Noble Willingham",
    "synopsis": "He's Ace Ventura: Pet Detective. The Ace is on the case to find the Miami Dolphins' missing mascot and quarterback Dan Marino. He goes eyeball to eyeball with a man-eating shark, stakes out the Miami Dolphins and woos and wows the ladies. Whether he's undercover, under fire or underwater, he always gets his man… or beast!",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "Ace Ventura: Pet Detective"
  },
  {
    "title": "Ace Ventura: When Nature Calls",
    "type": "movie",
    "tmdbId": 9273,
    "poster": "https://image.tmdb.org/t/p/w500/wcinCf1ov2D6M3P7BBZkzQFOiIb.jpg",
    "year": "1995",
    "runtime": "90m",
    "genre": "Crime / Comedy / Adventure",
    "director": "Steve Oedekerk",
    "cast": "Jim Carrey, Ian McNeice, Simon Callow, Maynard Eziashi, Bob Gunton, Sophie Okonedo",
    "synopsis": "Summoned from an ashram in Tibet, Ace finds himself on a perilous journey into the jungles of Africa to find Shikaka, the missing sacred animal of the friendly Wachati tribe. He must accomplish this before the wedding of the Wachati's Princess to the prince of the warrior Wachootoos. If Ace fails, the result will be a vicious tribal war.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "Ace Ventura: When Nature Calls"
  },
  {
    "title": "Across the Universe",
    "tmdbTitle": "Across the Universe",
    "type": "movie",
    "tmdbId": 4688,
    "poster": "https://image.tmdb.org/t/p/w500/447c8Te3DXC46rQvDEixKGO4dS6.jpg",
    "year": "2007",
    "runtime": "133m",
    "genre": "Drama / Romance / Fantasy",
    "director": "Julie Taymor",
    "cast": "Evan Rachel Wood, Jim Sturgess, Joe Anderson, Dana Fuchs, Martin Luther, T.V. Carpio",
    "synopsis": "When young dockworker Jude leaves Liverpool to find his estranged father in the United States, he is swept up by the waves of change that are re-shaping the nation. Jude falls in love with Lucy, who joins the growing anti-war movement. As the body count in Vietnam rises, political tensions at home spiral out of control and the star-crossed lovers find themselves in a psychedelic world gone mad.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Addams Family Values",
    "tmdbTitle": "Addams Family Values",
    "type": "movie",
    "tmdbId": 2758,
    "poster": "https://image.tmdb.org/t/p/w500/sdxT2VjVSx9DRicwnuECUdBHeE7.jpg",
    "year": "1993",
    "runtime": "94m",
    "genre": "Comedy / Family / Fantasy",
    "director": "Barry Sonnenfeld",
    "cast": "Anjelica Huston, Raúl Juliá, Christopher Lloyd, Joan Cusack, Christina Ricci, Carol Kane",
    "synopsis": "Siblings Wednesday and Pugsley Addams will stop at nothing to get rid of Pubert, the new baby boy adored by parents Gomez and Morticia. Things go from bad to worse when the new \"black widow\" nanny, Debbie Jellinsky, launches her plan to add Fester to her collection of dead husbands.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Addams Family, The",
    "tmdbTitle": "The Addams Family",
    "type": "movie",
    "tmdbId": 2907,
    "poster": "https://image.tmdb.org/t/p/w500/qFf8anju5f2epI0my8RdwwIXFIP.jpg",
    "year": "1991",
    "runtime": "100m",
    "genre": "Comedy / Fantasy",
    "director": "Barry Sonnenfeld",
    "cast": "Raúl Juliá, Anjelica Huston, Christopher Lloyd, Dan Hedaya, Elizabeth Wilson, Judith Malina",
    "synopsis": "When a man claiming to be long-lost Uncle Fester reappears after 25 years lost, the family plans a celebration to wake the dead. But the kids barely have time to warm up the electric chair before Morticia begins to suspect Fester is fraud when he can't recall any of the details of Fester's life.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Airheads",
    "tmdbTitle": "Airheads",
    "type": "movie",
    "tmdbId": 13595,
    "poster": "https://image.tmdb.org/t/p/w500/4xPG8pPMyeoec48gKWbbC85EC8j.jpg",
    "year": "1994",
    "runtime": "92m",
    "genre": "Comedy / Crime / Music",
    "director": "Michael Lehmann",
    "cast": "Brendan Fraser, Steve Buscemi, Adam Sandler, Joe Mantegna, Chris Farley, Judd Nelson",
    "synopsis": "The Lone Rangers have heavy-metal dreams and a single demo tape they can't get anyone to play. The solution: Hijack an FM rock radio station and hold the deejays hostage until they agree to broadcast the band's tape.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Aladdin",
    "type": "movie",
    "tmdbId": 420817,
    "poster": "https://image.tmdb.org/t/p/w500/ykUEbfpkf8d0w49pHh0AD2KrT52.jpg",
    "year": "2019",
    "runtime": "127m",
    "genre": "Adventure / Fantasy / Romance / Family",
    "director": "Guy Ritchie",
    "cast": "Will Smith, Mena Massoud, Naomi Scott, Marwan Kenzari, Navid Negahban, Nasim Pedrad",
    "synopsis": "A kindhearted street urchin named Aladdin embarks on a magical adventure after finding a lamp that releases a wisecracking genie while a power-hungry Grand Vizier vies for the same lamp that has the power to make their deepest wishes come true.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [],
    "tmdbTitle": "Aladdin",
    "rated": "PG"
  },
  {
    "title": "Aladdin",
    "tmdbTitle": "Aladdin",
    "type": "movie",
    "tmdbId": 812,
    "poster": "https://image.tmdb.org/t/p/w500/eLFfl7vS8dkeG1hKp5mwbm37V83.jpg",
    "year": "1992",
    "runtime": "91m",
    "genre": "Animation / Family / Adventure / Fantasy / Romance",
    "director": "Ron Clements, John Musker",
    "cast": "Scott Weinger, Robin Williams, Linda Larkin, Jonathan Freeman, Gilbert Gottfried, Douglas Seale",
    "synopsis": "In the boorish city of Agrabah, kind-hearted street urchin Aladdin and Princess Jasmine fall in love, although she can only marry a prince. He and power-hungry Grand Vizier Jafar vie for a magic lamp that can fulfill their wishes.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Aladdin and the King of Thieves",
    "tmdbTitle": "Aladdin and the King of Thieves",
    "type": "movie",
    "tmdbId": 11238,
    "poster": "https://image.tmdb.org/t/p/w500/kTH7qEyvdDYMoQraQZm3LFKCge3.jpg",
    "year": "1996",
    "runtime": "81m",
    "genre": "Adventure / Animation / Family",
    "director": "Tad Stones",
    "cast": "Scott Weinger, Robin Williams, Linda Larkin, John Rhys-Davies, Gilbert Gottfried, Jerry Orbach",
    "synopsis": "Legendary secrets are revealed as Aladdin and his friends—Jasmine, Abu, Carpet and, of course, the always entertaining Genie—face all sorts of terrifying threats and make some exciting last-minute escapes pursuing the King Of Thieves and his villainous crew.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Aladdin: The Return of Jafar",
    "tmdbTitle": "The Return of Jafar",
    "type": "movie",
    "tmdbId": 15969,
    "poster": "https://image.tmdb.org/t/p/w500/7SC793qtORB6YL4mu0F5o3hfjDQ.jpg",
    "year": "1994",
    "runtime": "69m",
    "genre": "Family / Adventure / Animation / Romance",
    "director": "Tad Stones, Alan Zaslove, Toby Shelton",
    "cast": "Scott Weinger, Linda Larkin, Jonathan Freeman, Gilbert Gottfried, Dan Castellaneta, Frank Welker",
    "synopsis": "The evil Jafar escapes from the magic lamp as an all-powerful genie, ready to plot his revenge against Aladdin. From battling elusive villains atop winged horses, to dodging flames inside an exploding lava pit, it's up to Aladdin - with Princess Jasmine and the outrageously funny Genie by his side - to save the kingdom once and for all.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Alien",
    "tmdbTitle": "Alien",
    "type": "movie",
    "tmdbId": 348,
    "poster": "https://image.tmdb.org/t/p/w500/vfrQk5IPloGg1v9Rzbh2Eg3VGyM.jpg",
    "year": "1979",
    "runtime": "117m",
    "genre": "Horror / Science Fiction",
    "rated": "R",
    "director": "Ridley Scott",
    "cast": "Tom Skerritt, Sigourney Weaver, Veronica Cartwright, Harry Dean Stanton, John Hurt, Ian Holm",
    "synopsis": "During its return to the earth, commercial spaceship Nostromo intercepts a distress signal from a distant planet. When a three-member team of the crew discovers a chamber containing thousands of eggs on the planet, a creature inside one of the eggs attacks an explorer. The entire crew is unaware of the impending nightmare set to descend upon them when the alien parasite planted inside its unfortunate host is birthed.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Aliens",
    "tmdbTitle": "Aliens",
    "type": "movie",
    "tmdbId": 679,
    "poster": "https://image.tmdb.org/t/p/w500/r1x5JGpyqZU8PYhbs4UcrO1Xb6x.jpg",
    "year": "1986",
    "runtime": "137m",
    "genre": "Action / Thriller / Science Fiction",
    "rated": "R",
    "director": "James Cameron",
    "cast": "Sigourney Weaver, Carrie Henn, Michael Biehn, Paul Reiser, Lance Henriksen, Bill Paxton",
    "synopsis": "Ripley, the sole survivor of the Nostromo's deadly encounter with the monstrous Alien, returns to Earth after drifting through space in hypersleep for 57 years. Although her story is initially met with skepticism, she agrees to accompany a team of Colonial Marines back to LV-426.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Alita: Battle Angel",
    "tmdbTitle": "Alita: Battle Angel",
    "type": "movie",
    "tmdbId": 399579,
    "poster": "https://image.tmdb.org/t/p/w500/xRWht48C2V8XNfzvPehyClOvDni.jpg",
    "year": "2019",
    "runtime": "122m",
    "genre": "Action / Science Fiction / Adventure",
    "rated": "PG-13",
    "director": "Robert Rodriguez",
    "cast": "Rosa Salazar, Christoph Waltz, Jennifer Connelly, Mahershala Ali, Ed Skrein, Jackie Earle Haley",
    "synopsis": "When Alita awakens with no memory of who she is in a future world she does not recognize, she is taken in by Ido, a compassionate doctor who realizes that somewhere in this abandoned cyborg shell is the heart and soul of a young woman with an extraordinary past.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "All About Steve",
    "type": "movie",
    "tmdbId": 23706,
    "poster": "https://image.tmdb.org/t/p/w500/k7lmf0OeOpQLUoTRLG7e5JZ7H4B.jpg",
    "year": "2009",
    "runtime": "99m",
    "genre": "Comedy",
    "director": "Phil Traill",
    "cast": "Bradley Cooper, Sandra Bullock, Thomas Haden Church, Ken Jeong, Katy Mixon, DJ Qualls",
    "synopsis": "After one short blind date, Mary Horowitz, a brilliant and eccentric crossword constructor, is convinced that Steve, a CCN cameraman, is her soul mate. Because his job takes him hither and yon, she crisscrosses the country following Steve, with the encouragement of a reporter, turning up at media events he's at to convince him they are perfect for each other. Along the way, she befriends an assortment of misfits who accept her for who she is, leading her to reassess her reasons for this strange journey.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "All About Steve"
  },
  {
    "title": "All Dogs Go to Heaven",
    "tmdbTitle": "All Dogs Go to Heaven",
    "type": "movie",
    "tmdbId": 11497,
    "poster": "https://image.tmdb.org/t/p/w500/nmWh1NglDinfkHD9zCNqGWyhl7Q.jpg",
    "year": "1989",
    "runtime": "84m",
    "genre": "Drama / Animation / Family / Comedy / Fantasy",
    "director": "Don Bluth",
    "cast": "Burt Reynolds, Dom DeLuise, Judith Barsi, Vic Tayback, Melba Moore, Ken Page",
    "synopsis": "When a casino-owning dog named Charlie is murdered by his rival Carface, he finds himself in Heaven. Wanting to get back at his killer, he cons his way back to the living with the warning that doing so damns him to Hell. Once back, he teams with his old partner, Itchy, to prep his retaliation. He stumbles upon an orphan girl who can talk to the animals, thus allowing him to get the inside info on the races to ensure his wins to finance his plans. However, all the while, he is still haunted by nightmares of what's waiting for him on the other side unless he can prove that he is worthy of Heaven again.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "All Dogs Go to Heaven 2",
    "tmdbTitle": "All Dogs Go to Heaven 2",
    "type": "movie",
    "tmdbId": 19042,
    "poster": "https://image.tmdb.org/t/p/w500/kNmIJILOW9qF2F1Z0qOXkadaS50.jpg",
    "year": "1996",
    "runtime": "82m",
    "genre": "Romance / Animation / Family / Adventure / Fantasy",
    "director": "Larry Leker",
    "cast": "Charlie Sheen, Dom DeLuise, Adam Wylie, Sheena Easton, Ernest Borgnine, George Hearn",
    "synopsis": "Charlie and Itchy return to Earth to find Gabriel's Horn, but along the way meet up with a young boy named David, who ran away from home.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Almost Famous",
    "tmdbTitle": "Almost Famous",
    "type": "movie",
    "tmdbId": 786,
    "poster": "https://image.tmdb.org/t/p/w500/3rrkyLYbgLj84AYvjhdcJot4JPx.jpg",
    "year": "2000",
    "runtime": "124m",
    "genre": "Drama / Music",
    "director": "Cameron Crowe",
    "cast": "Billy Crudup, Frances McDormand, Kate Hudson, Jason Lee, Patrick Fugit, Zooey Deschanel",
    "synopsis": "In 1973, a precocious 15-year-old aspiring rock journalist lands a dream assignment from Rolling Stone to tour with a rising rock band, embarking on a coming-of-age journey as he discovers the exhilarating and heartbreaking realities behind rock stardom.",
    "physical": [
      "DVD",
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Along Came a Spider",
    "tmdbTitle": "Along Came a Spider",
    "type": "movie",
    "tmdbId": 2043,
    "poster": "https://image.tmdb.org/t/p/w500/vipRsbIpwUNf1gjfOcVNizQ1o3c.jpg",
    "year": "2001",
    "runtime": "104m",
    "genre": "Crime / Mystery / Thriller / Action",
    "director": "Lee Tamahori",
    "cast": "Morgan Freeman, Monica Potter, Michael Wincott, Dylan Baker, Mika Boorem, Anton Yelchin",
    "synopsis": "After the harrowing death of his partner, forensic psychologist and best-selling author Alex Cross cannot forgive himself and has retreated to the peace of retirement. But when a brilliant criminal kidnaps a senator's young daughter, he is lured back into action as the kidnapper wants to deal with Alex personally. Teamed with Jezzie Flanigan, the Secret Service agent assigned to protect the missing girl, Alex follows a serpentine trail of clues that leads him to a stunning discovery - the kidnapper wants more than just ransom.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Along Came Polly",
    "tmdbTitle": "Along Came Polly",
    "type": "movie",
    "tmdbId": 5966,
    "poster": "https://image.tmdb.org/t/p/w500/7Tp16THdpHkMrqgoiDresDz9CWL.jpg",
    "year": "2004",
    "runtime": "90m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "John Hamburg",
    "cast": "Ben Stiller, Jennifer Aniston, Philip Seymour Hoffman, Debra Messing, Alec Baldwin, Hank Azaria",
    "synopsis": "Reuben Feffer is a guy who's spent his entire life playing it safe. Polly Prince is irresistible as a free-spirit who lives for the thrill of the moment. When these two comically mismatched souls collide, Reuben's world is turned upside down, as he makes an uproarious attempt to change his life from middle-of-the-road to totally-out-there.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Amazing Spider-Man 2, The",
    "tmdbTitle": "The Amazing Spider-Man 2",
    "type": "movie",
    "tmdbId": 102382,
    "poster": "https://image.tmdb.org/t/p/w500/dGjoPttcbKR5VWg1jQuNFB247KL.jpg",
    "year": "2014",
    "runtime": "141m",
    "genre": "Action / Adventure / Science Fiction",
    "director": "Marc Webb",
    "cast": "Andrew Garfield, Emma Stone, Jamie Foxx, Dane DeHaan, Colm Feore, Felicity Jones",
    "synopsis": "For Peter Parker, life is busy. Between taking out the bad guys as Spider-Man and spending time with the person he loves, Gwen Stacy, high school graduation cannot come quickly enough. Peter has not forgotten about the promise he made to Gwen’s father to protect her by staying away, but that is a promise he cannot keep. Things will change for Peter when a new villain, Electro, emerges, an old friend, Harry Osborn, returns, and Peter uncovers new clues about his past.",
    "physical": [
      "Blu-ray + DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Amazing Spider-Man, The",
    "tmdbTitle": "The Amazing Spider-Man",
    "type": "movie",
    "tmdbId": 1930,
    "poster": "https://image.tmdb.org/t/p/w500/jexoNYnPd6vVrmygwF6QZmWPFdu.jpg",
    "year": "2012",
    "runtime": "136m",
    "genre": "Action / Adventure / Science Fiction",
    "director": "Marc Webb",
    "cast": "Andrew Garfield, Emma Stone, Rhys Ifans, Denis Leary, Martin Sheen, Sally Field",
    "synopsis": "A teenage Peter Parker grapples with both high school and amazing super-human crises as his alter-ego Spider-Man.",
    "physical": [
      "Blu-ray + DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "America's Sweethearts",
    "type": "movie",
    "tmdbId": 11467,
    "poster": "https://image.tmdb.org/t/p/w500/4TQOYs8rCWi44O1tNbIQiRqHQkA.jpg",
    "year": "2001",
    "runtime": "102m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Joe Roth",
    "cast": "Julia Roberts, John Cusack, Catherine Zeta-Jones, Billy Crystal, Hank Azaria, Stanley Tucci",
    "synopsis": "In the midst of a nasty public breakup of married movie stars, a studio publicist scrambles to put a cap on the escalating situation as the couple's latest film has found it's only print kidnapped by the director.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "America's Sweethearts"
  },
  {
    "title": "American History X",
    "tmdbTitle": "American History X",
    "type": "movie",
    "tmdbId": 73,
    "poster": "https://image.tmdb.org/t/p/w500/x2drgoXYZ8484lqyDj7L1CEVR4T.jpg",
    "year": "1998",
    "runtime": "119m",
    "genre": "Drama",
    "director": "Tony Kaye",
    "cast": "Edward Norton, Edward Furlong, Beverly D'Angelo, Jennifer Lien, Ethan Suplee, Fairuza Balk",
    "synopsis": "Derek Vineyard is paroled after serving 3 years in prison for killing two African-American men. Through his brother, Danny Vineyard's narration, we learn that before going to prison, Derek was a skinhead and the leader of a violent white supremacist gang that committed acts of racial crime throughout L.A. and his actions greatly influenced Danny. Reformed and fresh out of prison, Derek severs contact with the gang and becomes determined to keep Danny from going down the same violent path as he did.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "American Outlaws",
    "type": "movie",
    "tmdbId": 13496,
    "poster": "https://image.tmdb.org/t/p/w500/ov9PIn56yrwvrwOfvVTKplmV0S6.jpg",
    "year": "2001",
    "runtime": "94m",
    "genre": "Western / Action",
    "director": "Les Mayfield",
    "cast": "Colin Farrell, Scott Caan, Ali Larter, Gabriel Macht, Gregory Smith, Harris Yulin",
    "synopsis": "When a Midwest town learns that a corrupt railroad baron has captured the deeds to their homesteads without their knowledge, a group of young ranchers join forces to take back what is rightfully theirs. They will become the object of the biggest manhunt in the history of the Old West and, as their fame grows, so will the legend of their leader, a young outlaw by the name of Jesse James.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "American Outlaws"
  },
  {
    "title": "American Pie 2",
    "tmdbTitle": "American Pie 2",
    "type": "movie",
    "tmdbId": 2770,
    "poster": "https://image.tmdb.org/t/p/w500/854ZZxXdeabAs90mrV72NqShJqR.jpg",
    "year": "2001",
    "runtime": "111m",
    "genre": "Comedy / Romance",
    "director": "J.B. Rogers",
    "cast": "Jason Biggs, Thomas Ian Nicholas, Chris Klein, Seann William Scott, Eddie Kaye Thomas, Alyson Hannigan",
    "synopsis": "After a year apart - attending different schools, meeting different people - the guys rent a beach house and vow to make this the best summer ever. As it turns out, whether that will happen or not has a lot to do with the girls. Between the wild parties, outrageous revelations and yes, a trip to band camp, they discover that times change and people change, but in the end, it's all about sticking together.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "American President, The",
    "tmdbTitle": "The American President",
    "type": "movie",
    "tmdbId": 9087,
    "poster": "https://image.tmdb.org/t/p/w500/yObOAYFIHXHkFPQ3jhgkN2ezaD.jpg",
    "year": "1995",
    "runtime": "113m",
    "genre": "Rom-Com / Drama / Romance",
    "director": "Rob Reiner",
    "cast": "Michael Douglas, Annette Bening, Martin Sheen, Michael J. Fox, Anna Deavere Smith, Samantha Mathis",
    "synopsis": "Widowed U.S. president Andrew Shepherd, one of the world's most powerful men, can have anything he wants -- and what he covets most is Sydney Ellen Wade, a Washington lobbyist. But Shepherd's attempts at courting her spark wild rumors and decimate his approval ratings.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "American Wedding",
    "tmdbTitle": "American Wedding",
    "type": "movie",
    "tmdbId": 8273,
    "poster": "https://image.tmdb.org/t/p/w500/pCO3lJv2PzPkJty29APxCVSjyoE.jpg",
    "year": "2003",
    "runtime": "103m",
    "genre": "Comedy / Romance",
    "director": "Jesse Dylan",
    "cast": "Jason Biggs, Molly Cheek, Alyson Hannigan, January Jones, Thomas Ian Nicholas, Seann William Scott",
    "synopsis": "With high school a distant memory, Jim and Michelle are getting married — and in a hurry, since Jim's grandmother is sick and wants to see him walk down the aisle — prompting Stifler to throw the ultimate bachelor party. And Jim's dad is reliable as ever, doling out advice no one wants to hear.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "American, The",
    "type": "movie",
    "tmdbId": 27579,
    "poster": "https://image.tmdb.org/t/p/w500/5OEOsRaBsSxD0qBtAhus0iKDzr.jpg",
    "year": "2010",
    "runtime": "104m",
    "genre": "Crime / Drama / Thriller",
    "director": "Anton Corbijn",
    "cast": "George Clooney, Violante Placido, Thekla Reuten, Paolo Bonacelli, Johan Leysen, Irina Björklund",
    "synopsis": "Dispatched to a small Italian town to await further orders, assassin Jack embarks on a double life that may be more relaxing than is good for him.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "The American"
  },
  {
    "title": "An American Tail",
    "tmdbTitle": "An American Tail",
    "type": "movie",
    "tmdbId": 4978,
    "poster": "https://image.tmdb.org/t/p/w500/51pLurrIQDhXZab4cv8lHP32UiR.jpg",
    "year": "1986",
    "runtime": "80m",
    "genre": "Adventure / Animation / Comedy / Drama / Family",
    "director": "Don Bluth",
    "cast": "Phillip Glasser, Erica Yohn, Nehemiah Persoff, Amy Green, Christopher Plummer, John Finnegan",
    "synopsis": "A young mouse named Fievel and his family decide to migrate to America, a \"land without cats,\" at the turn of the 20th century. But somehow, Fievel ends up in the New World alone and must fend off not only the felines he never thought he'd have to deal with again but also the loneliness of being away from home.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "An American Tail: Fievel Goes West",
    "tmdbTitle": "An American Tail: Fievel Goes West",
    "type": "movie",
    "tmdbId": 10380,
    "poster": "https://image.tmdb.org/t/p/w500/k4aLupAkHWwHiEDwvqsZFAnUYF.jpg",
    "year": "1991",
    "runtime": "75m",
    "genre": "Animation / Family / Western / Adventure / Comedy",
    "director": "Simon Wells, Phil Nibbelink",
    "cast": "Phillip Glasser, James Stewart, Erica Yohn, Cathy Cavadini, Nehemiah Persoff, Dom DeLuise",
    "synopsis": "Some time after the Mousekewitz's have settled in America, they find that they are still having problems with the threat of cats. That makes them eager to try another home out in the west, where they are promised that mice and cats live in peace. Unfortunately, the one making this claim is an oily con artist named Cat R. Waul who is intent on his own sinister plan.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "An Evening with Kevin Smith",
    "type": "misc",
    "tmdbId": 14348,
    "poster": "https://image.tmdb.org/t/p/w500/w37BFY3m4iGqg1dXCk1gbw2AJ5q.jpg",
    "year": "2002",
    "runtime": "224m",
    "genre": "Comedy / Documentary",
    "director": "J.M. Kenny",
    "cast": "Kevin Smith, Jason Mewes, Scott Mosier",
    "synopsis": "Kevin Smith interacts in Q&A sessions throughout various college stops in the USA.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "NR",
    "tmdbTitle": "An Evening with Kevin Smith"
  },
  {
    "title": "An Evening with Kevin Smith 2: Evening Harder",
    "type": "misc",
    "tmdbId": 16768,
    "poster": "https://image.tmdb.org/t/p/w500/zpZBBYMepcCExBhAX08XfgkXdQE.jpg",
    "year": "2006",
    "runtime": "239m",
    "genre": "Comedy / Documentary",
    "director": "J.M. Kenny",
    "cast": "Kevin Smith, Jason Mewes, Jennifer Schwalbach Smith, Grace Smith, Harley Quinn Smith",
    "synopsis": "In this second Q&amp;A with Kevin Smith he now enters the homes of some of his fans in Toronto and London.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "NR",
    "tmdbTitle": "An Evening with Kevin Smith 2: Evening Harder"
  },
  {
    "title": "Anchorman: The Legend of Ron Burgundy",
    "tmdbTitle": "Anchorman: The Legend of Ron Burgundy",
    "type": "movie",
    "tmdbId": 8699,
    "poster": "https://image.tmdb.org/t/p/w500/mhZIcRePT7U8viFQVjt1ZjYIsR4.jpg",
    "year": "2004",
    "runtime": "95m",
    "genre": "Comedy",
    "rated": "PG-13",
    "director": "Adam McKay",
    "cast": "Will Ferrell, Christina Applegate, Paul Rudd, Steve Carell, David Koechner, Fred Willard",
    "synopsis": "It's the 1970s and San Diego anchorman Ron Burgundy is the top dog in local TV, but that's all about to change when ambitious reporter Veronica Corningstone arrives as a new employee at his station.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "And Then There Were None",
    "tmdbTitle": "And Then There Were None",
    "type": "tv",
    "tmdbId": 64684,
    "poster": "https://image.tmdb.org/t/p/w500/xbcGTnlxszacXztaOdY2hu5TI7K.jpg",
    "year": "2015",
    "runtime": "60m",
    "genre": "Mystery / Drama",
    "rated": "TV-14",
    "director": "",
    "cast": "Charles Dance, Maeve Dermody, Aidan Turner, Burn Gorman, Toby Stephens, Miranda Richardson",
    "synopsis": "Ten strangers, drawn away from their normal lives to an isolated rock off the Devon coast. But as the mismatched group waits for the arrival of the hosts -- the improbably named Mr. and Mrs. U.N. Owen -- the weather sours and they find themselves cut off from civilization. Very soon, the guests, each struggling with their conscience, will start to die -- one by one, according to the rules of the nursery rhyme 'Ten Little Soldier Boys' -- a rhyme that hangs in every room of the house and ends with the most terrifying words of all: '... and then there were none.",
    "physical": [],
    "digital": [
      "Prime"
    ]
  },
  {
    "title": "Angels & Demons",
    "tmdbTitle": "Angels & Demons",
    "type": "movie",
    "tmdbId": 13448,
    "poster": "https://image.tmdb.org/t/p/w500/tFZQAuulEOtFTp0gHbVdEXwGrYe.jpg",
    "year": "2009",
    "runtime": "139m",
    "genre": "Thriller / Mystery",
    "director": "Ron Howard",
    "cast": "Tom Hanks, Ewan McGregor, Ayelet Zurer, Stellan Skarsgård, Pierfrancesco Favino, Nikolaj Lie Kaas",
    "synopsis": "Harvard symbologist Robert Langdon is recruited by the Vatican to investigate the apparent return of the Illuminati – a secret, underground organization – after four cardinals are kidnapped on the night of the papal conclave.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [],
    "rated": "PG-13"
  },
  {
    "title": "Anger Management",
    "tmdbTitle": "Anger Management",
    "type": "movie",
    "tmdbId": 9506,
    "poster": "https://image.tmdb.org/t/p/w500/8wX3S5HjL3bgb2yi4CfR2qIqbdH.jpg",
    "year": "2003",
    "runtime": "106m",
    "genre": "Comedy",
    "director": "Peter Segal",
    "cast": "Adam Sandler, Jack Nicholson, Marisa Tomei, Luis Guzmán, Allen Covert, Lynne Thigpen",
    "synopsis": "After a small misunderstanding aboard an airplane escalates out of control, timid businessman Dave Buznik is ordered by the court to undergo anger management therapy at the hands of specialist Dr. Buddy Rydell. But when Buddy steps up his aggressive treatment by moving in, Dave goes from mild to wild as the unorthodox treatment wreaks havoc with his life.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Animal House",
    "type": "movie",
    "tmdbId": 8469,
    "poster": "https://image.tmdb.org/t/p/w500/fWooBbipMRIKeSRhEzmeaDV0T8H.jpg",
    "year": "1978",
    "runtime": "109m",
    "genre": "Comedy",
    "director": "John Landis",
    "cast": "John Belushi, Karen Allen, Tom Hulce, Stephen Furst, Mark Metcalf, Mary Louise Weller",
    "synopsis": "At a 1962 College, Dean Vernon Wormer is determined to expel the entire Delta Tau Chi Fraternity, but those troublemakers have other plans for him.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Animal House"
  },
  {
    "title": "Anna",
    "tmdbTitle": "Anna",
    "type": "movie",
    "tmdbId": 484641,
    "poster": "https://image.tmdb.org/t/p/w500/2U0oAVAE0lDRhNmJPPYhDW9kQ8t.jpg",
    "year": "2019",
    "runtime": "119m",
    "genre": "Action / Adventure / Thriller",
    "director": "Luc Besson",
    "cast": "Sasha Luss, Helen Mirren, Luke Evans, Cillian Murphy, Lera Abova, Alexander Petrov",
    "synopsis": "Beneath Anna Poliatova's striking beauty lies a secret that will unleash her indelible strength and skill to become one of the world's most feared government assassins.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Annie",
    "tmdbTitle": "Annie",
    "type": "movie",
    "tmdbId": 15739,
    "poster": "https://image.tmdb.org/t/p/w500/xopqD99S1GqQOG8UAeSElsX9MeP.jpg",
    "year": "1982",
    "runtime": "127m",
    "genre": "Comedy / Drama / Music / Family",
    "director": "John Huston",
    "cast": "Aileen Quinn, Albert Finney, Carol Burnett, Ann Reinking, Tim Curry, Bernadette Peters",
    "synopsis": "An orphan in a facility run by the mean Miss Hannigan, Annie believes that her parents left her there by mistake. When a rich man named Oliver \"Daddy\" Warbucks decides to let an orphan live at his home to promote his image, Annie is selected. While Annie gets accustomed to living in Warbucks' mansion, she still longs to meet her parents. So Warbucks announces a search for them and a reward, which brings out many frauds.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG"
  },
  {
    "title": "Antitrust",
    "tmdbTitle": "Antitrust",
    "type": "movie",
    "tmdbId": 9989,
    "poster": "https://image.tmdb.org/t/p/w500/9PXyfcJe53A9qFkcj5dkTJwIWoS.jpg",
    "year": "2001",
    "runtime": "108m",
    "genre": "Action / Crime / Drama",
    "director": "Peter Howitt",
    "cast": "Ryan Phillippe, Rachael Leigh Cook, Tim Robbins, Claire Forlani, Richard Roundtree, Tygh Runyan",
    "synopsis": "A computer programmer's dream job at a hot Portland-based firm turns nightmarish when he discovers his boss has a secret and ruthless means of dispatching anti-trust problems.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Any Given Sunday",
    "tmdbTitle": "Any Given Sunday",
    "type": "movie",
    "tmdbId": 9563,
    "poster": "https://image.tmdb.org/t/p/w500/bysZeUvSPZPJnku4qkHF34CdgMG.jpg",
    "year": "1999",
    "runtime": "163m",
    "genre": "Drama",
    "director": "Oliver Stone",
    "cast": "Al Pacino, Cameron Diaz, Dennis Quaid, James Woods, Jamie Foxx, LL Cool J",
    "synopsis": "A star quarterback gets knocked out of the game and an unknown third stringer is called in to replace him. The unknown gives a stunning performance and forces the aging coach to reevaluate his game plans and life. A new co-owner/president adds to the pressure of winning. The new owner must prove herself in a male dominated world.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Anyone but You",
    "tmdbTitle": "Anyone but You",
    "type": "movie",
    "tmdbId": 1072790,
    "poster": "https://image.tmdb.org/t/p/w500/5qHoazZiaLe7oFBok7XlUhg96f2.jpg",
    "year": "2023",
    "runtime": "103m",
    "genre": "Rom-Com / Romance / Comedy",
    "director": "Will Gluck",
    "cast": "Sydney Sweeney, Glen Powell, Mia Artemis, Nat Buchanan, GaTa, Alexandra Shipp",
    "synopsis": "After an amazing first date, Bea and Ben’s fiery attraction turns ice cold — until they find themselves unexpectedly reunited at a destination wedding in Australia. So they do what any two mature adults would do: pretend to be a couple.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Aquaman",
    "type": "movie",
    "tmdbId": 297802,
    "poster": "https://image.tmdb.org/t/p/w500/ufl63EFcc5XpByEV2Ecdw6WJZAI.jpg",
    "year": "2018",
    "runtime": "143m",
    "genre": "Action / Adventure / Fantasy",
    "director": "James Wan",
    "cast": "Jason Momoa, Amber Heard, Willem Dafoe, Patrick Wilson, Nicole Kidman, Dolph Lundgren",
    "synopsis": "Half-human, half-Atlantean Arthur Curry is taken on the journey of his lifetime to discover if he is worth of being a king.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Aquaman"
  },
  {
    "title": "Aristocats, The",
    "tmdbTitle": "The Aristocats",
    "type": "movie",
    "tmdbId": 10112,
    "poster": "https://image.tmdb.org/t/p/w500/aOWs5XMJEABN6SKCTJBCoeD1kCA.jpg",
    "year": "1970",
    "runtime": "78m",
    "genre": "Animation / Comedy / Family / Adventure",
    "director": "Wolfgang Reitherman",
    "cast": "Phil Harris, Eva Gabor, Sterling Holloway, Scatman Crothers, Paul Winchell, Lord Tim Hudson",
    "synopsis": "When Madame Adelaide Bonfamille leaves her fortune to Duchess and her children—Bonfamille’s beloved family of cats—the butler plots to steal the money and kidnaps the legatees, leaving them out on a country road. All seems lost until the wily Thomas O’Malley Cat and his jazz-playing alley cats come to the aristocats’ rescue.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Armageddon",
    "tmdbTitle": "Armageddon",
    "type": "movie",
    "tmdbId": 95,
    "poster": "https://image.tmdb.org/t/p/w500/eTM3qtGhDU8cvjpoa6KEt5E2auU.jpg",
    "year": "1998",
    "runtime": "151m",
    "genre": "Action / Science Fiction / Adventure",
    "director": "Michael Bay",
    "cast": "Bruce Willis, Billy Bob Thornton, Ben Affleck, Liv Tyler, Will Patton, Steve Buscemi",
    "synopsis": "When an asteroid threatens to collide with Earth, NASA honcho Dan Truman determines the only way to stop it is to drill into its surface and detonate a nuclear bomb. This leads him to renowned driller Harry Stamper, who agrees to helm the dangerous space mission provided he can bring along his own hotshot crew. Among them is the cocksure A.J. who Harry thinks isn't good enough for his daughter, until the mission proves otherwise.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Arthur Christmas",
    "tmdbTitle": "Arthur Christmas",
    "type": "movie",
    "tmdbId": 51052,
    "poster": "https://image.tmdb.org/t/p/w500/brELZkSbkLrcCXJ0xt5hQUMXhut.jpg",
    "year": "2011",
    "runtime": "97m",
    "genre": "Drama / Animation / Family / Comedy",
    "director": "Sarah Smith",
    "cast": "James McAvoy, Hugh Laurie, Bill Nighy, Jim Broadbent, Imelda Staunton, Ashley Jensen",
    "synopsis": "For hundreds of years, the Claus family has delegated the title \"Santa\" to a chosen few of its members, which can be passed down upon retirement. Each Christmas, Santa and his vast army of highly trained elves produce gifts and distribute them around the world in a one-night high-tech operation. However, when one of 600 million children to receive a gift from Santa on Christmas Eve is missed, it is deemed ‘acceptable’ to all but one—Arthur Claus, the current Santa’s misfit son deemed ineligible for the title, who executes an unauthorised rookie mission to get the last present halfway around the globe before dawn on Christmas morning.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated",
      "christmas",
      "baseball"
    ],
    "rated": "PG"
  },
  {
    "title": "Assassins",
    "tmdbTitle": "Assassins",
    "type": "movie",
    "tmdbId": 9691,
    "poster": "https://image.tmdb.org/t/p/w500/wPmZYnaQpxwoHmwNwVhZ2IY0UbF.jpg",
    "year": "1995",
    "runtime": "132m",
    "genre": "Action / Adventure / Crime / Thriller",
    "director": "Richard Donner",
    "cast": "Sylvester Stallone, Antonio Banderas, Julianne Moore, Anatoli Davydov, Muse Watson, Steve Kahan",
    "synopsis": "Assassin Robert Rath arrives at a funeral to kill a prominent mobster, only to witness a rival hired gun complete the job for him -- with grisly results. Horrified by the murder of innocent bystanders, Rath decides to take one last job and then return to civilian life. But finding his way out of the world of contract killing grows ever more dangerous as Rath falls for his female target and becomes a marked man himself.",
    "physical": [
      "Blu-ray",
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Atomic Blonde",
    "tmdbTitle": "Atomic Blonde",
    "type": "movie",
    "tmdbId": 341013,
    "poster": "https://image.tmdb.org/t/p/w500/kV9R5h0Yct1kR8Hf8sJ1nX0Vz4x.jpg",
    "year": "2017",
    "runtime": "115m",
    "genre": "Action / Thriller",
    "rated": "R",
    "director": "David Leitch",
    "cast": "Charlize Theron, James McAvoy, Eddie Marsan, John Goodman, Toby Jones, James Faulkner",
    "synopsis": "An undercover MI6 agent is sent to Berlin during the Cold War to investigate the murder of a fellow agent and recover a missing list of double agents.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Austin Powers in Goldmember",
    "tmdbTitle": "Austin Powers in Goldmember",
    "type": "movie",
    "tmdbId": 818,
    "poster": "https://image.tmdb.org/t/p/w500/n8V61f1v7idya4WJzGEJNoIp9iL.jpg",
    "year": "2002",
    "runtime": "94m",
    "genre": "Comedy / Crime",
    "rated": "PG-13",
    "director": "Jay Roach",
    "cast": "Mike Myers, Beyoncé, Seth Green, Michael York, Robert Wagner, Mindy Sterling",
    "synopsis": "The world's most shagadelic spy continues his fight against Dr. Evil. This time, the diabolical doctor and his clone, Mini-Me, team up with a new foe—'70s kingpin Goldmember. While pursuing the team of villains to stop them from world domination, Austin gets help from his dad and an old girlfriend.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Austin Powers: International Man of Mystery",
    "tmdbTitle": "Austin Powers: International Man of Mystery",
    "type": "movie",
    "tmdbId": 816,
    "poster": "https://image.tmdb.org/t/p/w500/5uD4dxNX8JKFjWKYMHyOsqhi5pN.jpg",
    "year": "1997",
    "runtime": "89m",
    "genre": "Comedy / Crime",
    "rated": "PG-13",
    "director": "Jay Roach",
    "cast": "Mike Myers, Elizabeth Hurley, Michael York, Mimi Rogers, Robert Wagner, Seth Green",
    "synopsis": "As a swinging fashion photographer by day and a groovy British superagent by night, Austin Powers is the '60s' most shagadelic spy. But can he stop megalomaniac Dr. Evil after the bald villain freezes himself and unthaws in the '90s? With the help of sexy sidekick Vanessa Kensington, he just might.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Avengers, The",
    "type": "movie",
    "tmdbId": 24428,
    "poster": "https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",
    "year": "2012",
    "runtime": "143m",
    "genre": "Science Fiction / Action / Adventure",
    "director": "Joss Whedon",
    "cast": "Robert Downey Jr., Chris Evans, Mark Ruffalo, Chris Hemsworth, Scarlett Johansson, Jeremy Renner",
    "synopsis": "When an unexpected enemy emerges and threatens global safety and security, Nick Fury, director of the international peacekeeping agency known as S.H.I.E.L.D., finds himself in need of a team to pull the world back from the brink of disaster. Spanning the globe, a daring recruitment effort begins!",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "The Avengers"
  },
  {
    "title": "Avenging Angelo",
    "tmdbTitle": "Avenging Angelo",
    "type": "movie",
    "tmdbId": 13437,
    "poster": "https://image.tmdb.org/t/p/w500/hl4mI28D4NhE6ePNgPojQuyEYw7.jpg",
    "year": "2002",
    "runtime": "97m",
    "genre": "Action / Comedy / Crime",
    "director": "Martyn Burke",
    "cast": "Sylvester Stallone, Madeleine Stowe, Anthony Quinn, Raoul Bova, Harry Van Gorkum, Billy Gardell",
    "synopsis": "A woman who has recently discovered that she is the daughter of Angelo, a major mafia boss, decides to wreak vengeance when he is killed by a hitman. She's aided by his faithful bodyguard, with whom she soon falls in love.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Away from Her",
    "tmdbTitle": "Away from Her",
    "type": "movie",
    "tmdbId": 1919,
    "poster": "https://image.tmdb.org/t/p/w500/oyPE6i9sylR1UhTPFmniOHcQpKb.jpg",
    "year": "2007",
    "runtime": "110m",
    "genre": "Rom-Com / Drama / Romance",
    "director": "Sarah Polley",
    "cast": "Gordon Pinsent, Julie Christie, Michael Murphy, Olympia Dukakis, Kristen Thomson, Wendy Crewson",
    "synopsis": "Fiona and Grant have been married for nearly 50 years. They have to face the fact that Fiona’s absent-mindedness is a symptom of Alzheimer’s disease. She must go to a specialized nursing home, where she slowly forgets Grant and turns her affection to Aubrey, another patient in the home.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Baby Mama",
    "tmdbTitle": "Baby Mama",
    "type": "movie",
    "tmdbId": 8780,
    "poster": "https://image.tmdb.org/t/p/w500/xZOwucsL5NInPyFcmqJzytHkaJR.jpg",
    "year": "2008",
    "runtime": "99m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Michael McCullers",
    "cast": "Amy Poehler, Tina Fey, Greg Kinnear, Dax Shepard, Romany Malco, Sigourney Weaver",
    "synopsis": "A successful, single businesswoman who dreams of having a baby discovers she is infertile and hires a working class woman to be her unlikely surrogate.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Back to the Future",
    "type": "movie",
    "tmdbId": 105,
    "poster": "https://image.tmdb.org/t/p/w500/vN5B5WgYscRGcQpVhHl6p9DDTP0.jpg",
    "year": "1985",
    "runtime": "116m",
    "genre": "Adventure / Comedy / Science Fiction",
    "director": "Robert Zemeckis",
    "cast": "Michael J. Fox, Christopher Lloyd, Crispin Glover, Lea Thompson, Claudia Wells, Thomas F. Wilson",
    "synopsis": "Eighties teenager Marty McFly is accidentally sent back in time to 1955, inadvertently disrupting his parents' first meeting and attracting his mother's romantic interest. Marty must repair the damage to history by rekindling his parents' romance and - with the help of his eccentric inventor friend Doc Brown - return to 1985.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG",
    "tmdbTitle": "Back to the Future"
  },
  {
    "title": "Back to the Future Part II",
    "type": "movie",
    "tmdbId": 165,
    "poster": "https://image.tmdb.org/t/p/w500/hQq8xZe5uLjFzSBt4LanNP7SQjl.jpg",
    "year": "1989",
    "runtime": "108m",
    "genre": "Adventure / Comedy / Science Fiction",
    "director": "Robert Zemeckis",
    "cast": "Michael J. Fox, Christopher Lloyd, Lea Thompson, Thomas F. Wilson, Elisabeth Shue, James Tolkan",
    "synopsis": "Marty and Doc are at it again as the time-traveling duo head to 2015 to nip some McFly family woes in the bud. But things go awry thanks to bully Biff Tannen and a pesky sports almanac. In a last-ditch attempt to set things straight, Marty finds himself bound for 1955 and face to face with his teenage parents -- again.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG",
    "tmdbTitle": "Back to the Future Part II"
  },
  {
    "title": "Back to the Future Part III",
    "type": "movie",
    "tmdbId": 196,
    "poster": "https://image.tmdb.org/t/p/w500/crzoVQnMzIrRfHtQw0tLBirNfVg.jpg",
    "year": "1990",
    "runtime": "119m",
    "genre": "Adventure / Comedy / Science Fiction",
    "director": "Robert Zemeckis",
    "cast": "Michael J. Fox, Christopher Lloyd, Mary Steenburgen, Thomas F. Wilson, Lea Thompson, Elisabeth Shue",
    "synopsis": "The final installment finds Marty digging the trusty DeLorean out of a mineshaft and looking for Doc in the Wild West of 1885. But when their time machine breaks down, the travelers are stranded in a land of spurs. More problems arise when Doc falls for pretty schoolteacher Clara Clayton, and Marty tangles with Buford Tannen.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG",
    "tmdbTitle": "Back to the Future Part III"
  },
  {
    "title": "Backdraft",
    "tmdbTitle": "Backdraft",
    "type": "movie",
    "tmdbId": 2924,
    "poster": "https://image.tmdb.org/t/p/w500/bymJtYNIdiAiBR1LRetaJXbfryc.jpg",
    "year": "1991",
    "runtime": "137m",
    "genre": "Drama / Thriller / Action / Crime",
    "director": "Ron Howard",
    "cast": "Kurt Russell, William Baldwin, Robert De Niro, Donald Sutherland, Jennifer Jason Leigh, Scott Glenn",
    "synopsis": "Two feuding siblings carrying on a heroic family tradition as Chicago firefighters. But when a puzzling series of arson attacks is reported, they are forced to set aside their differences to solve the mystery surrounding these crimes.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Bad Boys",
    "type": "movie",
    "tmdbId": 9737,
    "poster": "https://image.tmdb.org/t/p/w500/x1ygBecKHfXX4M2kRhmFKWfWbJc.jpg",
    "year": "1995",
    "runtime": "119m",
    "genre": "Action / Comedy / Crime / Thriller",
    "director": "Michael Bay",
    "cast": "Will Smith, Martin Lawrence, Téa Leoni, Tchéky Karyo, Joe Pantoliano, Theresa Randle",
    "synopsis": "Marcus Burnett is a henpecked family man. Mike Lowrey is a footloose and fancy free ladies' man. Both Miami policemen, they have 72 hours to reclaim a consignment of drugs stolen from under their station's nose. To complicate matters, in order to get the assistance of the sole witness to a murder, they have to pretend to be each other.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R",
    "tmdbTitle": "Bad Boys"
  },
  {
    "title": "Bad Boys for Life",
    "tmdbTitle": "Bad Boys for Life",
    "type": "movie",
    "tmdbId": 38700,
    "poster": "https://image.tmdb.org/t/p/w500/y95lQLnuNKdPAzw9F9Ab8kJ80c3.jpg",
    "year": "2020",
    "runtime": "124m",
    "genre": "Thriller / Action / Crime",
    "rated": "R",
    "director": "Bilall Fallah, Adil El Arbi",
    "cast": "Will Smith, Martin Lawrence, Vanessa Hudgens, Alexander Ludwig, Charles Melton, Paola Nuñez",
    "synopsis": "Marcus and Mike are forced to confront new threats, career changes, and midlife crises as they join the newly created elite team AMMO of the Miami police department to take down the ruthless Armando Armas, the vicious leader of a Miami drug cartel.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Bad Boys II",
    "tmdbTitle": "Bad Boys II",
    "type": "movie",
    "tmdbId": 8961,
    "poster": "https://image.tmdb.org/t/p/w500/yCvB5fG5aEPqa1St7ihY6KEAsHD.jpg",
    "year": "2003",
    "runtime": "146m",
    "genre": "Action / Crime / Comedy",
    "director": "Michael Bay",
    "cast": "Martin Lawrence, Will Smith, Jordi Mollà, Gabrielle Union, Peter Stormare, Theresa Randle",
    "synopsis": "Detectives Marcus Burnett and Mike Lowrey of the Miami Narcotics Task Force are tasked with stopping the flow of the drug Ecstasy into Miami. They track the drugs to the whacked-out Cuban drug lord Johnny Tapia, who is also involved in a bloody war with Russian and Haitian mobsters. If that isn't bad enough, there's tension between the two detectives when Marcus discovers that playboy Mike is secretly romancing Marcus’ sister, Syd.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Bad Boys: Ride or Die",
    "tmdbTitle": "Bad Boys: Ride or Die",
    "type": "movie",
    "tmdbId": 573435,
    "poster": "https://image.tmdb.org/t/p/w500/oGythE98MYleE6mZlGs5oBGkux1.jpg",
    "year": "2024",
    "runtime": "116m",
    "genre": "Action / Comedy / Crime",
    "director": "Adil El Arbi, Bilall Fallah",
    "cast": "Will Smith, Martin Lawrence, Vanessa Hudgens, Alexander Ludwig, Paola Nuñez, Eric Dane",
    "synopsis": "After their late former Captain is framed, Lowrey and Burnett try to clear his name, only to end up on the run themselves.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Bad Moms",
    "tmdbTitle": "Bad Moms",
    "type": "movie",
    "tmdbId": 376659,
    "poster": "https://image.tmdb.org/t/p/w500/u9q10ljhkLj0tNCjlVqe3DCjoU4.jpg",
    "year": "2016",
    "runtime": "100m",
    "genre": "Comedy",
    "rated": "R",
    "director": "Scott Moore, Jon Lucas",
    "cast": "Mila Kunis, Kristen Bell, Kathryn Hahn, Christina Applegate, Jada Pinkett Smith, Jay Hernandez",
    "synopsis": "When three overworked and under-appreciated moms are pushed beyond their limits, they ditch their conventional responsibilities for a jolt of long overdue freedom, fun, and comedic self-indulgence.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Bad Santa",
    "type": "movie",
    "tmdbId": 10147,
    "poster": "https://image.tmdb.org/t/p/w500/rfClLIyeHqpMofmrPY8DaLe4z9x.jpg",
    "year": "2003",
    "runtime": "92m",
    "genre": "Drama / Comedy / Crime",
    "director": "Terry Zwigoff",
    "cast": "Billy Bob Thornton, Tony Cox, Lauren Graham, Brett Kelly, Lauren Tom, John Ritter",
    "synopsis": "You'd better watch out - Willie T. Soke is coming to town, and he doesn't care if you've been naughty or nice. Willie's favorite holiday tradition is to fill his sacks with loot lifted from shopping malls across the country. But this year his plot gets derailed by a wisecracking store detective, a sexy bartender, and a kid who's convinced Willie is the real Santa Claus.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "categories": [
      "christmas"
    ],
    "rated": "R",
    "tmdbTitle": "Bad Santa"
  },
  {
    "title": "Bad Santa 2",
    "tmdbTitle": "Bad Santa 2",
    "type": "movie",
    "tmdbId": 338964,
    "poster": "https://image.tmdb.org/t/p/w500/xmsEwpA2fSq6IO3sfKrLuIPLHSc.jpg",
    "year": "2016",
    "runtime": "92m",
    "genre": "Comedy / Crime / Mystery",
    "director": "Mark Waters",
    "cast": "Billy Bob Thornton, Kathy Bates, Tony Cox, Christina Hendricks, Brett Kelly, Ryan Hansen",
    "synopsis": "Fueled by cheap whiskey, greed and hatred, Willie Soke teams up with his angry little sidekick, Marcus, to knock off a Chicago charity on Christmas Eve. Along for the ride is chubby and cheery Thurman Merman, a 250-pound ray of sunshine who brings out Willie's sliver of humanity. Issues arise when the pair are joined by Willie's horror story of a mother, who raises the bar for the gang's ambitions, while somehow lowering the standards of criminal behavior.",
    "physical": [],
    "digital": [
      "Prime"
    ],
    "categories": [
      "christmas"
    ],
    "rated": "R"
  },
  {
    "title": "Bad Times at the El Royale",
    "tmdbTitle": "Bad Times at the El Royale",
    "type": "movie",
    "tmdbId": 446021,
    "poster": "https://image.tmdb.org/t/p/w500/qExufIc4Rw0e4xdVZlhMdmEDGES.jpg",
    "year": "2018",
    "runtime": "141m",
    "genre": "Thriller / Mystery / Crime / Drama",
    "director": "Drew Goddard",
    "cast": "Jeff Bridges, Cynthia Erivo, Lewis Pullman, Dakota Johnson, Cailee Spaeny, Jon Hamm",
    "synopsis": "Lake Tahoe, 1969. Seven strangers, each one with a secret to bury, meet at El Royale, a decadent motel with a dark past. In the course of a fateful night, everyone will have one last shot at redemption.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [],
    "rated": "R"
  },
  {
    "title": "Ballerina",
    "type": "movie",
    "tmdbId": 541671,
    "poster": "https://image.tmdb.org/t/p/w500/2VUmvqsHb6cEtdfscEA6fqqVzLg.jpg",
    "year": "2025",
    "runtime": "125m",
    "genre": "Action / Thriller / Crime",
    "director": "Len Wiseman",
    "cast": "Ana de Armas, Keanu Reeves, Ian McShane, Anjelica Huston, Gabriel Byrne, Catalina Sandino Moreno",
    "synopsis": "Taking place during the events of John Wick: Chapter 3 – Parabellum, Eve Macarro begins her training in the assassin traditions of the Ruska Roma.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R",
    "tmdbTitle": "Ballerina"
  },
  {
    "title": "Bandits",
    "tmdbTitle": "Bandits",
    "type": "movie",
    "tmdbId": 3172,
    "poster": "https://image.tmdb.org/t/p/w500/vy5oMqjiYjjd7VWLnqo6c3u88lC.jpg",
    "year": "2001",
    "runtime": "123m",
    "genre": "Comedy / Crime",
    "director": "Barry Levinson",
    "cast": "Bruce Willis, Billy Bob Thornton, Cate Blanchett, Troy Garity, William Converse-Roberts, Brían F. O'Byrne",
    "synopsis": "After escaping from prison, Joe and Terry go on a crime spree, robbing banks through Oregon and California in order to finance their scheme for a new life south of the border. Unfortunately, things get more complicated when they meet Kate, who runs into them with her car. She joins the bandits on their cross-country spree, and eventually she steals something, too: their hearts.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Bang the Drum Slowly",
    "tmdbTitle": "Bang the Drum Slowly",
    "type": "movie",
    "tmdbId": 42459,
    "poster": "https://image.tmdb.org/t/p/w500/2MojRzTHI2UMmhEANYZZCsMPHr.jpg",
    "year": "1973",
    "runtime": "96m",
    "genre": "Drama",
    "rated": "PG",
    "director": "John D. Hancock",
    "cast": "Michael Moriarty, Robert De Niro, Vincent Gardenia, Phil Foster, Ann Wedgeworth, Patrick McVey",
    "synopsis": "The story of a New York pro baseball team and two of its players. Henry Wiggen is the star pitcher and Bruce Pearson is the normal, everyday catcher who is far from the star player on the team and friend to all of his teammates. During the off-season, Bruce learns that he is terminally ill, and Henry, his only true friend, is determined to be the one person there for him during his last season with the club. Throughout the course of the season, Henry and his teammates attempt to deal with Bruce's impending illness, all the while attempting to make his last year a memorable one.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "baseball"
    ]
  },
  {
    "title": "Bank Job, The",
    "tmdbTitle": "The Bank Job",
    "type": "movie",
    "tmdbId": 8848,
    "poster": "https://image.tmdb.org/t/p/w500/bfXjFTytfFTdo9WeO7lYqzkHG7g.jpg",
    "year": "2008",
    "runtime": "112m",
    "genre": "Thriller / Crime / Drama",
    "rated": "R",
    "director": "Roger Donaldson",
    "cast": "Jason Statham, Saffron Burrows, Stephen Campbell Moore, Daniel Mays, James Faulkner, Andrew Brooke",
    "synopsis": "Terry is a small-time car dealer trying to leave his shady past behind and start a family. Martine is a beautiful model from Terry's old neighbourhood who knows that Terry is no angel. When Martine proposes a foolproof plan to rob a bank, Terry recognises the danger but realises this may be the opportunity of a lifetime.",
    "physical": [],
    "digital": [
      "Fandango"
    ]
  },
  {
    "title": "Barb & Star Go to Vista Del Mar",
    "tmdbTitle": "Barb & Star Go to Vista Del Mar",
    "type": "movie",
    "tmdbId": 595813,
    "poster": "https://image.tmdb.org/t/p/w500/m0kQFuMSe6ImokuyG9xfRPtWLQ4.jpg",
    "year": "2021",
    "runtime": "107m",
    "genre": "Comedy",
    "rated": "PG-13",
    "director": "Josh Greenbaum",
    "cast": "Kristen Wiig, Annie Mumolo, Jamie Dornan, Damon Wayans Jr., Vanessa Bayer, Fortune Feimster",
    "synopsis": "The story of best friends Barb and Star, who leave their small midwestern town for the first time to go on vacation in Vista Del Mar, Florida, where they soon find themselves tangled up in adventure, love, and a villain’s evil plot to kill everyone in town.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Barbie",
    "tmdbTitle": "Barbie",
    "type": "movie",
    "tmdbId": 346698,
    "poster": "https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg",
    "year": "2023",
    "runtime": "114m",
    "genre": "Comedy / Adventure / Fantasy",
    "director": "Greta Gerwig",
    "cast": "Margot Robbie, Ryan Gosling, America Ferrera, Ariana Greenblatt, Issa Rae, Kate McKinnon",
    "synopsis": "Barbie and Ken are having the time of their lives in the colorful and seemingly perfect world of Barbie Land. However, when they get a chance to go to the real world, they soon discover the joys and perils of living among humans.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Barry Lyndon",
    "tmdbTitle": "Barry Lyndon",
    "type": "movie",
    "tmdbId": 3175,
    "poster": "https://image.tmdb.org/t/p/w500/znfLskGQnXYB2xcOGM9eInRHPAV.jpg",
    "year": "1975",
    "runtime": "188m",
    "genre": "Drama / History",
    "director": "Stanley Kubrick",
    "cast": "Ryan O'Neal, Marisa Berenson, Patrick Magee, Hardy Krüger, Steven Berkoff, Gay Hamilton",
    "synopsis": "An Irish rogue uses his cunning and wit to work his way up the social classes of 18th century England, transforming himself from the humble Redmond Barry into the noble Barry Lyndon.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG"
  },
  {
    "title": "Basic Instinct",
    "tmdbTitle": "Basic Instinct",
    "type": "movie",
    "tmdbId": 402,
    "poster": "https://image.tmdb.org/t/p/w500/76Ts0yoHk8kVQj9MMnoMixhRWoh.jpg",
    "year": "1992",
    "runtime": "128m",
    "genre": "Thriller / Mystery",
    "director": "Paul Verhoeven",
    "cast": "Michael Douglas, Sharon Stone, George Dzundza, Jeanne Tripplehorn, Denis Arndt, Leilani Sarelle",
    "synopsis": "Catherine, a novelist with an insatiable sexual appetite, becomes a prime suspect when her boyfriend is brutally murdered -- a crime she had described in her latest story.",
    "physical": [],
    "digital": [
      "Prime"
    ],
    "rated": "R"
  },
  {
    "title": "Basic Instinct 2",
    "type": "movie",
    "tmdbId": 3093,
    "poster": "https://image.tmdb.org/t/p/w500/yNRSbx6AhOlW673t2073Wr2iH4U.jpg",
    "year": "2006",
    "runtime": "116m",
    "genre": "Crime / Mystery / Thriller",
    "director": "Michael Caton-Jones",
    "cast": "Sharon Stone, David Morrissey, Charlotte Rampling, David Thewlis, Stan Collymore, Indira Varma",
    "synopsis": "Novelist Catherine Tramell is once again in trouble with the law, and Scotland Yard appoints psychiatrist Dr. Michael Glass to evaluate her. Though, like Detective Nick Curran before him, Glass is entranced by Tramell and lured into a seductive game.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Basic Instinct 2"
  },
  {
    "title": "Batman & Mr. Freeze: SubZero",
    "tmdbTitle": "Batman & Mr. Freeze: SubZero",
    "type": "movie",
    "tmdbId": 15805,
    "poster": "https://image.tmdb.org/t/p/w500/kjjz8mVNrwNUa9uz8IMnqS79rxj.jpg",
    "year": "1998",
    "runtime": "67m",
    "genre": "Animation / Action / Crime",
    "director": "Boyd Kirkland",
    "cast": "Kevin Conroy, Michael Ansara, Loren Lester, Mary Kay Bergman, Robert Costanzo, Mari Devon",
    "synopsis": "When Mr. Freeze kidnaps Barbara Gordon, as an involuntary organ donor to save his dying wife, Batman and Robin must find her before the operation can begin.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "animated"
    ],
    "rated": "NR"
  },
  {
    "title": "Batman Begins",
    "tmdbTitle": "Batman Begins",
    "type": "movie",
    "tmdbId": 272,
    "poster": "https://image.tmdb.org/t/p/w500/sPX89Td70IDDjVr85jdSBb4rWGr.jpg",
    "year": "2005",
    "runtime": "140m",
    "genre": "Drama / Crime / Action",
    "director": "Christopher Nolan",
    "cast": "Christian Bale, Michael Caine, Liam Neeson, Katie Holmes, Gary Oldman, Cillian Murphy",
    "synopsis": "Driven by tragedy, billionaire Bruce Wayne dedicates his life to uncovering and defeating the corruption that plagues his home, Gotham City.  Unable to work within the system, he instead creates a new identity, a symbol of fear for the criminal underworld - The Batman.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Batman Forever",
    "tmdbTitle": "Batman Forever",
    "type": "movie",
    "tmdbId": 414,
    "poster": "https://image.tmdb.org/t/p/w500/i0fJS8M5UKoETjjJ0zwUiKaR8tr.jpg",
    "year": "1995",
    "runtime": "121m",
    "genre": "Action / Crime / Fantasy",
    "director": "Joel Schumacher",
    "cast": "Val Kilmer, Tommy Lee Jones, Jim Carrey, Nicole Kidman, Chris O'Donnell, Michael Gough",
    "synopsis": "Batman faces off against two foes: the schizophrenic, horribly scarred former District Attorney Harvey Dent, aka Two-Face, and the Riddler, a disgruntled ex-Wayne Enterprises inventor seeking revenge against his former employer by unleashing his brain-sucking weapon on Gotham City's residents. As the caped crusader also copes with tortured memories of his parents' murder, he has a new romance, with psychologist Chase Meridian.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Batman v Superman: Dawn of Justice",
    "tmdbTitle": "Batman v Superman: Dawn of Justice",
    "type": "movie",
    "tmdbId": 209112,
    "poster": "https://image.tmdb.org/t/p/w500/5UsK3grJvtQrtzEgqNlDljJW96w.jpg",
    "year": "2016",
    "runtime": "152m",
    "genre": "Action / Adventure / Fantasy",
    "director": "Zack Snyder",
    "cast": "Ben Affleck, Henry Cavill, Jesse Eisenberg, Gal Gadot, Amy Adams, Diane Lane",
    "synopsis": "Fearing the actions of a god-like Super Hero left unchecked, Gotham City’s own formidable, forceful vigilante takes on Metropolis’s most revered, modern-day savior, while the world wrestles with what sort of hero it really needs. And with Batman and Superman at war with one another, a new threat quickly arises, putting mankind in greater danger than it’s ever known before.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere",
      "Prime"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Batman, The",
    "type": "movie",
    "tmdbId": 414906,
    "poster": "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    "year": "2022",
    "runtime": "177m",
    "genre": "Crime / Mystery / Thriller",
    "director": "Matt Reeves",
    "cast": "Robert Pattinson, Zoë Kravitz, Jeffrey Wright, Colin Farrell, Paul Dano, John Turturro",
    "synopsis": "In his second year of fighting crime, Batman uncovers corruption in Gotham City that connects to his own family while facing a serial killer known as the Riddler.",
    "physical": [
      "4K UHD",
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "The Batman"
  },
  {
    "title": "Batman: Mask of the Phantasm",
    "tmdbTitle": "Batman: Mask of the Phantasm",
    "type": "movie",
    "tmdbId": 14919,
    "poster": "https://image.tmdb.org/t/p/w500/hT4ehUteagUrhUOHAtmYiY7mp5l.jpg",
    "year": "1993",
    "runtime": "76m",
    "genre": "Animation / Crime / Mystery",
    "director": "Bruce Timm, Eric Radomski",
    "cast": "Kevin Conroy, Dana Delany, Hart Bochner, Stacy Keach, Abe Vigoda, Dick Miller",
    "synopsis": "Andrea Beaumont leaves her father to return to Gotham, rekindling an old romance with Bruce Wayne. At the same time, a mysterious figure begins to hunt down Gotham's criminals, wrongly implicating Batman in the murders. Now on the run from the law, Batman must find and stop the culprit, while also navigating his relationship with Andrea.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "animated"
    ],
    "rated": "PG"
  },
  {
    "title": "Batman: The Animated Series",
    "type": "tv",
    "tmdbId": 2098,
    "poster": "https://image.tmdb.org/t/p/w500/lBomQFW1vlm1yUYMNSbFZ45R4Ox.jpg",
    "year": "1992",
    "runtime": "",
    "genre": "Action & Adventure / Animation / Drama / Mystery",
    "director": "Bruce Timm, Eric Radomski",
    "cast": "Kevin Conroy",
    "synopsis": "Vowing to avenge the murder of his parents, Bruce Wayne devotes his life to wiping out crime in Gotham City as the masked vigilante \"Batman\".",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "TV-PG",
    "tmdbTitle": "Batman: The Animated Series"
  },
  {
    "title": "Baywatch",
    "tmdbTitle": "Baywatch",
    "type": "movie",
    "tmdbId": 339846,
    "poster": "https://image.tmdb.org/t/p/w500/6HE4xd8zloDqmjMZuhUCCw2UcY1.jpg",
    "year": "2017",
    "runtime": "116m",
    "genre": "Comedy / Action / Crime",
    "director": "Seth Gordon",
    "cast": "Dwayne Johnson, Zac Efron, Priyanka Chopra Jonas, Alexandra Daddario, Kelly Rohrbach Walton, Ilfenesh Hadera",
    "synopsis": "Devoted lifeguard Mitch Buchannon butts heads with a brash new recruit. Together, they uncover a local criminal plot that threatens the future of the Bay.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "R"
  },
  {
    "title": "Be Cool",
    "tmdbTitle": "Be Cool",
    "type": "movie",
    "tmdbId": 4551,
    "poster": "https://image.tmdb.org/t/p/w500/ekKCH7Zkb5ZTr1f1AczZY23FH.jpg",
    "year": "2005",
    "runtime": "119m",
    "genre": "Comedy / Crime",
    "director": "F. Gary Gray",
    "cast": "John Travolta, Uma Thurman, Vince Vaughn, Cedric the Entertainer, Dwayne Johnson, André 3000",
    "synopsis": "Disenchanted with the movie industry, Chili Palmer tries the music industry, meeting and romancing a widow of a music executive along the way.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Beauty and the Beast",
    "tmdbTitle": "Beauty and the Beast",
    "type": "movie",
    "tmdbId": 10020,
    "poster": "https://image.tmdb.org/t/p/w500/hUJ0UvQ5tgE2Z9WpfuduVSdiCiU.jpg",
    "year": "1991",
    "runtime": "84m",
    "genre": "Romance / Family / Animation / Fantasy",
    "director": "Gary Trousdale",
    "cast": "Paige O'Hara, Robby Benson, Richard White, Jerry Orbach, David Ogden Stiers, Angela Lansbury",
    "synopsis": "Follow the adventures of Belle, a bright young woman who finds herself in the castle of a prince who's been turned into a mysterious beast. With the help of the castle's enchanted staff, Belle soon learns the most important lesson of all -- that true beauty comes from within.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Beauty and the Beast",
    "tmdbTitle": "Beauty and the Beast",
    "type": "movie",
    "tmdbId": 321612,
    "poster": "https://image.tmdb.org/t/p/w500/hKegSKIDep2ewJWPUQD7u0KqFIp.jpg",
    "year": "2017",
    "runtime": "129m",
    "genre": "Family / Fantasy / Romance",
    "director": "Bill Condon",
    "cast": "Emma Watson, Dan Stevens, Luke Evans, Kevin Kline, Emma Thompson, Ewan McGregor",
    "synopsis": "A live-action adaptation of Disney's version of the classic tale of a cursed prince and a beautiful young woman who helps him break the spell.",
    "physical": [
      "Blu-ray",
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG"
  },
  {
    "title": "Because I Said So",
    "tmdbTitle": "Because I Said So",
    "type": "movie",
    "tmdbId": 1257,
    "poster": "https://image.tmdb.org/t/p/w500/wQtGQnr5RPnmzSfV9zUcgh8R9NX.jpg",
    "year": "2007",
    "runtime": "102m",
    "genre": "Romance / Comedy / Rom-Com",
    "director": "Michael Lehmann",
    "cast": "Diane Keaton, Mandy Moore, Gabriel Macht, Tom Everett Scott, Lauren Graham, Piper Perabo",
    "synopsis": "In an effort to prevent family history from repeating itself, meddlesome mom Daphne Wilder attempts to set up her youngest daughter, Milly, with Mr. Right. Meanwhile, her other daughters try to keep their mom's good intentions under control.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Bedazzled",
    "tmdbTitle": "Bedazzled",
    "type": "movie",
    "tmdbId": 1636,
    "poster": "https://image.tmdb.org/t/p/w500/sBV28EVvWsJRosMsEFCbVmpAZEl.jpg",
    "year": "2000",
    "runtime": "93m",
    "genre": "Fantasy / Comedy / Romance / Rom-Com",
    "director": "Harold Ramis",
    "cast": "Brendan Fraser, Elizabeth Hurley, Frances O'Connor, Miriam Shor, Orlando Jones, Paul Adelstein",
    "synopsis": "Elliot Richards, a socially awkward IT worker, is given seven wishes to get the girl of his dreams when he meets a very seductive Satan. The catch: his soul. Some of his wishes include being a 7 foot basketball star, a wealthy, powerful man, and a sensitive caring guy. But, as could be expected, the Devil puts her own little twist on each of his fantasies.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Bedknobs and Broomsticks",
    "tmdbTitle": "Bedknobs and Broomsticks",
    "type": "movie",
    "tmdbId": 12335,
    "poster": "https://image.tmdb.org/t/p/w500/1BBzsThIZ06UmjZ3rChYGZhJtFQ.jpg",
    "year": "1971",
    "runtime": "117m",
    "genre": "Family / Animation / Fantasy",
    "director": "Robert Stevenson",
    "cast": "Angela Lansbury, David Tomlinson, Roddy McDowall, Sam Jaffe, John Ericson, Bruce Forsyth",
    "synopsis": "Three children evacuated from London during World War II are forced to stay with an eccentric spinster. The children's initial fears disappear when they find out she is in fact a trainee witch.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "G"
  },
  {
    "title": "Beekeeper, The",
    "type": "movie",
    "tmdbId": 866398,
    "poster": "https://image.tmdb.org/t/p/w500/A7EByudX0eOzlkQ2FIbogzyazm2.jpg",
    "year": "2024",
    "runtime": "106m",
    "genre": "Action / Crime / Thriller / Adventure",
    "director": "David Ayer",
    "cast": "Jason Statham, Emmy Raver-Lampman, Josh Hutcherson, Jeremy Irons, Bobby Naderi, David Witts",
    "synopsis": "One man's campaign for vengeance takes on national stakes after he is revealed to be a former operative of a powerful and clandestine organization known as Beekeepers.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "R",
    "tmdbTitle": "The Beekeeper"
  },
  {
    "title": "Begin Again",
    "tmdbTitle": "Begin Again",
    "type": "movie",
    "tmdbId": 198277,
    "poster": "https://image.tmdb.org/t/p/w500/qx4HXHXt528hS4rwePZbZo20xqZ.jpg",
    "year": "2014",
    "runtime": "104m",
    "genre": "Comedy / Music / Romance / Drama / Rom-Com",
    "director": "John Carney",
    "cast": "Mark Ruffalo, Keira Knightley, Adam Levine, Hailee Steinfeld, Catherine Keener, James Corden",
    "synopsis": "Gretta, a budding songwriter, finds herself alone after her boyfriend Dave ditches her. Her life gains purpose when Dan, a record label executive, notices her talent.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Behind Enemy Lines",
    "tmdbTitle": "Behind Enemy Lines",
    "type": "movie",
    "tmdbId": 8007,
    "poster": "https://image.tmdb.org/t/p/w500/fZReMWU3zszvaktDUqOoWCzHssZ.jpg",
    "year": "2001",
    "runtime": "106m",
    "genre": "Action / Drama / Thriller / War",
    "director": "John Moore",
    "cast": "Owen Wilson, Gene Hackman, Gabriel Macht, Olek Krupa, Vladimir Mashkov, Marko Igonda",
    "synopsis": "While flying a routine reconnaissance mission over Bosnia, fighter pilot Lt. Chris Burnett photographs something he wasn't supposed to see and gets shot down behind enemy lines, where he must outrun an army led by a ruthless Serbian general. With time running out and a deadly tracker on his trail, Burnett's commanding officer, Admiral Reigart, decides to risk his career and launch a renegade rescue mission to save his life.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Being John Malkovich",
    "tmdbTitle": "Being John Malkovich",
    "type": "movie",
    "tmdbId": 492,
    "poster": "https://image.tmdb.org/t/p/w500/31FGQu3OnwdmS4COquENe0vMZc0.jpg",
    "year": "1999",
    "runtime": "113m",
    "genre": "Comedy / Drama / Fantasy",
    "director": "Spike Jonze",
    "cast": "John Cusack, Cameron Diaz, John Malkovich, Catherine Keener, Orson Bean, Mary Kay Place",
    "synopsis": "One day at work, unsuccessful puppeteer Craig finds a portal into the head of actor John Malkovich. The portal soon becomes a passion for anybody who enters its mad and controlling world of overtaking another human body.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Benchwarmers, The",
    "type": "movie",
    "tmdbId": 9957,
    "poster": "https://image.tmdb.org/t/p/w500/5yMPCr4qhuNg6fT538xicHaMaG7.jpg",
    "year": "2006",
    "runtime": "85m",
    "genre": "Comedy",
    "director": "Dennis Dugan",
    "cast": "Rob Schneider, David Spade, Jon Heder, Molly Sims, Jon Lovitz, Amaury Nolasco",
    "synopsis": "A trio of guys try and make up for missed opportunities in childhood by forming a three-player baseball team to compete against standard little league squads.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "baseball"
    ],
    "tmdbTitle": "The Benchwarmers",
    "rated": "PG-13"
  },
  {
    "title": "Best Christmas Pageant Ever, The",
    "type": "movie",
    "tmdbId": 1206617,
    "poster": "https://image.tmdb.org/t/p/w500/6XjvhydAlXbQodoWbIf77H0Dd9R.jpg",
    "year": "2024",
    "runtime": "99m",
    "genre": "Comedy / Drama / Family",
    "director": "Dallas Jenkins",
    "cast": "Judy Greer, Pete Holmes, Molly Belle Wright, Beatrice Schneider, Sebastian Billingsley-Rodriguez, Matthew Lamb",
    "synopsis": "The Herdman kids are undeniably the worst kids in the history of the world. They lie, steal, cheat, bully and overall terrorize their small community. But this Christmas, they're taking over their local church Pageant – and they just might unwittingly teach a shocked little town the true meaning of Christmas.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "christmas"
    ],
    "rated": "PG",
    "tmdbTitle": "The Best Christmas Pageant Ever"
  },
  {
    "title": "Big Daddy",
    "tmdbTitle": "Big Daddy",
    "type": "movie",
    "tmdbId": 9032,
    "poster": "https://image.tmdb.org/t/p/w500/lEYg1X8RjqNB5NWEtodcbK7vm1G.jpg",
    "year": "1999",
    "runtime": "93m",
    "genre": "Comedy / Drama",
    "director": "Dennis Dugan",
    "cast": "Adam Sandler, Cole Sprouse, Dylan Sprouse, Joey Lauren Adams, Josh Mostel, Leslie Mann",
    "synopsis": "A lazy law school grad adopts a kid to impress his girlfriend, but everything doesn't go as planned. Now he's forced to grow up while navigating the challenges of fatherhood.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Big Hero 6",
    "tmdbTitle": "Big Hero 6",
    "type": "movie",
    "tmdbId": 177572,
    "poster": "https://image.tmdb.org/t/p/w500/2mxS4wUimwlLmI1xp6QW6NSU361.jpg",
    "year": "2014",
    "runtime": "102m",
    "genre": "Adventure / Family / Animation / Action / Comedy",
    "director": "Chris Williams, Don Hall",
    "cast": "Scott Adsit, Ryan Potter, Daniel Henney, T.J. Miller, Jamie Chung, Damon Wayans Jr.",
    "synopsis": "A special bond develops between plus-sized inflatable robot Baymax, and prodigy Hiro Hamada, who team up with a group of friends to form a band of high-tech heroes.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "animated"
    ],
    "rated": "PG"
  },
  {
    "title": "Big Short, The",
    "tmdbTitle": "The Big Short",
    "type": "movie",
    "tmdbId": 318846,
    "poster": "https://image.tmdb.org/t/p/w500/scVEaJEwP8zUix8vgmMoJJ9Nq0w.jpg",
    "year": "2015",
    "runtime": "131m",
    "genre": "Comedy / Drama",
    "rated": "R",
    "director": "Adam McKay",
    "cast": "Steve Carell, Christian Bale, Ryan Gosling, Brad Pitt, Marisa Tomei, Melissa Leo",
    "synopsis": "In 2008, Wall Street outsider Michael Burry discovers that the U.S. housing market is on the verge of collapse due to widespread defaults on subprime mortgages, causing him to bet against the housing market by throwing more than $1 billion of his investors' money into credit default swaps. His actions attract the attention of banker Jared Vennett, hedge-fund specialist Mark Baum, and other greedy opportunists. Together, these men make a fortune by taking full advantage of the impending economic collapse in America.",
    "physical": [],
    "digital": [
      "Fandango"
    ]
  },
  {
    "title": "Big Trouble in Little China",
    "tmdbTitle": "Big Trouble in Little China",
    "type": "movie",
    "tmdbId": 6978,
    "poster": "https://image.tmdb.org/t/p/w500/gI2Qs1yTTj3NcESJyttCkbmJ4k9.jpg",
    "year": "1986",
    "runtime": "100m",
    "genre": "Action / Adventure / Comedy / Fantasy",
    "director": "John Carpenter",
    "cast": "Kurt Russell, Kim Cattrall, Dennis Dun, James Hong, Victor Wong, Kate Burton",
    "synopsis": "Truck driver Jack Burton gets embroiled in a supernatural battle when his best friend Wang Chi's green-eyed fiancée is kidnapped by henchmen of the sorcerer Lo Pan, who must marry a girl with green eyes in order to return to the human realm.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Bill & Ted Face the Music",
    "tmdbTitle": "Bill & Ted Face the Music",
    "type": "movie",
    "tmdbId": 501979,
    "poster": "https://image.tmdb.org/t/p/w500/4V2nTPfeB59TcqJcUfQ9ziTi7VN.jpg",
    "year": "2020",
    "runtime": "92m",
    "genre": "Comedy / Science Fiction / Adventure / Music",
    "director": "Dean Parisot",
    "cast": "Keanu Reeves, Alex Winter, Kristen Schaal, Samara Weaving, Jack Haven, William Sadler",
    "synopsis": "Yet to fulfill their rock and roll destiny, the stakes are higher than ever for the now middle-aged Bill and Ted who set out on a new adventure when a visitor from the future warns them that only their song can save life as we know it.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Bill & Ted's Bogus Journey",
    "tmdbTitle": "Bill & Ted's Bogus Journey",
    "type": "movie",
    "tmdbId": 1649,
    "poster": "https://image.tmdb.org/t/p/w500/tldtDfLnPFOtTWp758EmIP2Hbz5.jpg",
    "year": "1991",
    "runtime": "93m",
    "genre": "Adventure / Comedy / Science Fiction",
    "director": "Peter Hewitt",
    "cast": "Keanu Reeves, Alex Winter, William Sadler, Joss Ackland, Pam Grier, George Carlin",
    "synopsis": "Amiable slackers Bill and Ted are once again roped into a fantastical adventure when De Nomolos, a villain from the future, sends evil robot duplicates of the two lads to terminate and replace them. The robot doubles actually succeed in killing Bill and Ted, but the two are determined to escape the afterlife, challenging the Grim Reaper to a series of games in order to return to the land of the living.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "rated": "PG"
  },
  {
    "title": "Bill & Ted's Excellent Adventure",
    "tmdbTitle": "Bill & Ted's Excellent Adventure",
    "type": "movie",
    "tmdbId": 1648,
    "poster": "https://image.tmdb.org/t/p/w500/tV25lGWGWGEqUe3U0xjQTBgilSx.jpg",
    "year": "1989",
    "runtime": "90m",
    "genre": "Adventure / Comedy / Science Fiction",
    "director": "Stephen Herek",
    "cast": "Keanu Reeves, Alex Winter, George Carlin, Terry Camilleri, Dan Shor, Tony Steedman",
    "synopsis": "Two rock-'n-rolling teens, on the verge of failing their class, set out on a quest to make the ultimate school history report after being presented with a time machine.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "rated": "PG"
  },
  {
    "title": "Billy Madison",
    "tmdbTitle": "Billy Madison",
    "type": "movie",
    "tmdbId": 11017,
    "poster": "https://image.tmdb.org/t/p/w500/sOdgtJdFalL9kRKaeJItARLTAEq.jpg",
    "year": "1995",
    "runtime": "90m",
    "genre": "Comedy",
    "director": "Tamra Davis",
    "cast": "Adam Sandler, Bradley Whitford, Josh Mostel, Bridgette Wilson, Darren McGavin, Norm Macdonald",
    "synopsis": "Billy Madison is the 27 year-old son of Bryan Madison, a very rich man who has made his living in the hotel industry. Billy stands to inherit his father's empire, but only if he can make it through all 12 grades, 2 weeks per grade, to prove that he has what it takes to run the family business.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Birds of Prey",
    "tmdbTitle": "Birds of Prey",
    "type": "movie",
    "tmdbId": 495764,
    "poster": "https://image.tmdb.org/t/p/w500/h4VB6m0RwcicVEZvzftYZyKXs6K.jpg",
    "year": "2020",
    "runtime": "109m",
    "genre": "Action / Crime",
    "director": "Cathy Yan",
    "cast": "Margot Robbie, Rosie Perez, Mary Elizabeth Winstead, Jurnee Smollett-Bell, Ewan McGregor, Ella Jay Basco",
    "synopsis": "Harley Quinn joins forces with a singer, an assassin and a police detective to help a young girl who had a hit placed on her after she stole a rare diamond from a crime lord.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Blade",
    "type": "movie",
    "tmdbId": 36647,
    "poster": "https://image.tmdb.org/t/p/w500/oWT70TvbsmQaqyphCZpsnQR7R32.jpg",
    "year": "1998",
    "runtime": "121m",
    "genre": "Horror / Action",
    "director": "Stephen Norrington",
    "cast": "Wesley Snipes, Stephen Dorff, Kris Kristofferson, N'Bushe Wright, Donal Logue, Udo Kier",
    "synopsis": "The Daywalker known as \"Blade\" - a half-vampire, half-mortal man - becomes the protector of humanity against an underground army of vampires.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R",
    "tmdbTitle": "Blade"
  },
  {
    "title": "Blade II",
    "tmdbTitle": "Blade II",
    "type": "movie",
    "tmdbId": 36586,
    "poster": "https://image.tmdb.org/t/p/w500/wAn6VYamKbnOtfyTZ6arVtkMzDv.jpg",
    "year": "2002",
    "runtime": "117m",
    "genre": "Fantasy / Horror / Action / Thriller",
    "rated": "R",
    "director": "Guillermo del Toro",
    "cast": "Wesley Snipes, Kris Kristofferson, Ron Perlman, Leonor Varela, Norman Reedus, Thomas Kretschmann",
    "synopsis": "Blade forms an uneasy alliance with the vampire council in order to combat the Reapers, who are feeding on vampires.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Blade Runner",
    "tmdbTitle": "Blade Runner",
    "type": "movie",
    "tmdbId": 78,
    "poster": "https://image.tmdb.org/t/p/w500/63N9uy8nd9j7Eog2axPQ8lbr3Wj.jpg",
    "year": "1982",
    "runtime": "118m",
    "genre": "Science Fiction / Drama / Thriller",
    "rated": "R",
    "director": "Ridley Scott",
    "cast": "Harrison Ford, Rutger Hauer, Sean Young, Edward James Olmos, M. Emmet Walsh, Daryl Hannah",
    "synopsis": "In the smog-choked dystopian Los Angeles of 2019, blade runner Rick Deckard is called out of retirement to terminate a quartet of replicants who have escaped to Earth seeking their creator for a way to extend their short life spans.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Blade Runner 2049",
    "tmdbTitle": "Blade Runner 2049",
    "type": "movie",
    "tmdbId": 335984,
    "poster": "https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg",
    "year": "2017",
    "runtime": "164m",
    "genre": "Science Fiction / Drama",
    "director": "Denis Villeneuve",
    "cast": "Ryan Gosling, Harrison Ford, Ana de Armas, Dave Bautista, Robin Wright, Sylvia Hoeks",
    "synopsis": "Thirty years after the events of the first film, a new blade runner, LAPD Officer K, unearths a long-buried secret that has the potential to plunge what's left of society into chaos. K's discovery leads him on a quest to find Rick Deckard, a former LAPD blade runner who has been missing for 30 years.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Blade: Trinity",
    "type": "movie",
    "tmdbId": 36648,
    "poster": "https://image.tmdb.org/t/p/w500/6f7iXvPOnf83MaLB1JmPzUor1rr.jpg",
    "year": "2004",
    "runtime": "113m",
    "genre": "Action / Horror / Science Fiction",
    "director": "David S. Goyer",
    "cast": "Wesley Snipes, Jessica Biel, Ryan Reynolds, Kris Kristofferson, Dominic Purcell, Parker Posey",
    "synopsis": "For years, Blade has fought against the vampires in the cover of the night. But now, after falling into the crosshairs of the FBI, he is forced out into the daylight, where he is driven to join forces with a clan of human vampire hunters he never knew existed—The Nightstalkers. Together with Abigail and Hannibal, two deftly trained Nightstalkers, Blade follows a trail of blood to the ancient creature that is also hunting him—the original vampire, Dracula.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R",
    "tmdbTitle": "Blade: Trinity"
  },
  {
    "title": "Blades of Glory",
    "tmdbTitle": "Blades of Glory",
    "type": "movie",
    "tmdbId": 9955,
    "poster": "https://image.tmdb.org/t/p/w500/yclY3zyzrL1MS9b6Eygs9ks0ZTY.jpg",
    "year": "2007",
    "runtime": "93m",
    "genre": "Comedy",
    "director": "Josh Gordon",
    "cast": "Will Ferrell, Jon Heder, Will Arnett, Amy Poehler, Jenna Fischer, William Fichtner",
    "synopsis": "When a much-publicized ice-skating scandal strips them of their gold medals, two world-class athletes skirt their way back onto the ice via a loophole that allows them to compete together as a pairs team.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Blast from the Past",
    "tmdbTitle": "Blast from the Past",
    "type": "movie",
    "tmdbId": 11622,
    "poster": "https://image.tmdb.org/t/p/w500/qVN4bbVX2tzaNbAdEJT5eOPq26c.jpg",
    "year": "1999",
    "runtime": "112m",
    "genre": "Drama / Romance / Comedy / Rom-Com",
    "rated": "PG-13",
    "director": "Hugh Wilson",
    "cast": "Brendan Fraser, Alicia Silverstone, Christopher Walken, Sissy Spacek, Dave Foley, Joey Slotnick",
    "synopsis": "Following a bomb scare in the 1960s that locked the Webbers into their bomb shelter for 35 years, Adam now ventures forth into Los Angeles to obtain food and supplies for his family, and a non-mutant wife for himself.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Blind Side, The",
    "tmdbTitle": "The Blind Side",
    "type": "movie",
    "tmdbId": 22881,
    "poster": "https://image.tmdb.org/t/p/w500/PhpAdRopu0sOWf0BY7vVtxrRD3.jpg",
    "year": "2009",
    "runtime": "129m",
    "genre": "Drama",
    "director": "John Lee Hancock",
    "cast": "Sandra Bullock, Tim McGraw, Quinton Aaron, Jae Head, Lily Collins, Ray McKinnon",
    "synopsis": "The story of Michael Oher, a homeless and traumatized boy who became an All American football player and first round NFL draft pick with the help of a caring woman and her family.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Blood Diamond",
    "tmdbTitle": "Blood Diamond",
    "type": "movie",
    "tmdbId": 1372,
    "poster": "https://image.tmdb.org/t/p/w500/tnLxPpajkbVdbQl5B9CuD7sSpz9.jpg",
    "year": "2006",
    "runtime": "143m",
    "genre": "Drama / Thriller / Action",
    "director": "Edward Zwick",
    "cast": "Leonardo DiCaprio, Djimon Hounsou, Jennifer Connelly, Kagiso Kuypers, Arnold Vosloo, Antony Coleman",
    "synopsis": "An ex-mercenary turned smuggler. A Mende fisherman. Amid the explosive civil war overtaking 1999 Sierra Leone, these men join for two desperate missions: recovering a rare pink diamond of immense value and rescuing the fisherman's son, conscripted as a child soldier into the brutal rebel forces ripping a swath of torture and bloodshed countrywide.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Bloodsport",
    "tmdbTitle": "Bloodsport",
    "type": "movie",
    "tmdbId": 11690,
    "poster": "https://image.tmdb.org/t/p/w500/kndxR9TRK0kJ5hxzDprRSS80F2W.jpg",
    "year": "1988",
    "runtime": "92m",
    "genre": "Action / Thriller / Drama",
    "director": "Newt Arnold",
    "cast": "Jean-Claude Van Damme, Donald Gibb, Leah Ayres, Norman Burton, Forest Whitaker, Bolo Yeung",
    "synopsis": "An American Army Major goes AWOL to Hong Kong for an outlawed martial arts contest called the Kumite.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Blow",
    "type": "movie",
    "tmdbId": 4133,
    "poster": "https://image.tmdb.org/t/p/w500/yYZFVfk8aeMP4GxBSU9MTvqs9mJ.jpg",
    "year": "2001",
    "runtime": "124m",
    "genre": "Crime / Drama",
    "director": "Ted Demme",
    "cast": "Johnny Depp, Penélope Cruz, Franka Potente, Rachel Griffiths, Ray Liotta, Jordi Mollà",
    "synopsis": "The story of how George Jung, together with the Medellín Cartel led by Pablo Escobar, established the billion-dollar cocaine empire in the United States in the 1970s.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "Blow",
    "rated": "R"
  },
  {
    "title": "Bodyguard, The",
    "tmdbTitle": "The Bodyguard",
    "type": "movie",
    "tmdbId": 619,
    "poster": "https://image.tmdb.org/t/p/w500/ihWF0uY1xnKqw9YK7ZHNLUZOhcO.jpg",
    "year": "1992",
    "runtime": "129m",
    "genre": "Action / Drama / Romance",
    "director": "Mick Jackson",
    "cast": "Kevin Costner, Whitney Houston, Gary Kemp, Bill Cobbs, Ralph Waite, Tomas Arana",
    "synopsis": "A former Secret Service agent grudgingly takes an assignment to protect a pop idol who's threatened by a crazed fan. At first, the safety-obsessed bodyguard and the self-indulgent diva totally clash. But before long, all that tension sparks fireworks of another sort, and the love-averse tough guy is torn between duty and romance.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Boiler Room",
    "tmdbTitle": "Boiler Room",
    "type": "movie",
    "tmdbId": 14181,
    "poster": "https://image.tmdb.org/t/p/w500/jFB5uvCZ3HXF00liAEAuOruCPs6.jpg",
    "year": "2000",
    "runtime": "119m",
    "genre": "Crime / Drama / Thriller",
    "director": "Ben Younger",
    "cast": "Giovanni Ribisi, Vin Diesel, Nia Long, Nicky Katt, Scott Caan, Ron Rifkin",
    "synopsis": "A college dropout gets a job as a broker for a suburban investment firm and is on the fast track to success—but the job might not be as legitimate as it sounds.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Bolt",
    "tmdbTitle": "Bolt",
    "type": "movie",
    "tmdbId": 13053,
    "poster": "https://image.tmdb.org/t/p/w500/v5aC4nrzXFGJDWY4JO1eengXzqk.jpg",
    "year": "2008",
    "runtime": "98m",
    "genre": "Animation / Family / Adventure / Comedy",
    "director": "Chris Williams, Byron Howard",
    "cast": "John Travolta, Miley Cyrus, Susie Essman, Mark Walton, Malcolm McDowell, James Lipton",
    "synopsis": "Bolt is the star of the biggest show in Hollywood. The only problem is, he thinks it's real. After he's accidentally shipped to New York City and separated from Penny, his beloved co-star and owner, Bolt must harness all his \"super powers\" to find a way home.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "PG"
  },
  {
    "title": "Boogie Nights",
    "tmdbTitle": "Boogie Nights",
    "type": "movie",
    "tmdbId": 4995,
    "poster": "https://image.tmdb.org/t/p/w500/2hVSN9yOfoI8EUTqcVW6zCIyQ1G.jpg",
    "year": "1997",
    "runtime": "156m",
    "genre": "Drama / Comedy",
    "director": "Paul Thomas Anderson",
    "cast": "Mark Wahlberg, Burt Reynolds, Julianne Moore, John C. Reilly, Heather Graham, Don Cheadle",
    "synopsis": "In 1977, an idealistic porn producer and his promising protege try to catch up with the end of an era before their never-ending party collides with cold, hard reality.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Bourne Identity, The",
    "tmdbTitle": "The Bourne Identity",
    "type": "movie",
    "tmdbId": 2501,
    "poster": "https://image.tmdb.org/t/p/w500/aP8swke3gmowbkfZ6lmNidu0y9p.jpg",
    "year": "2002",
    "runtime": "119m",
    "genre": "Action / Mystery / Thriller",
    "director": "Doug Liman",
    "cast": "Matt Damon, Franka Potente, Chris Cooper, Clive Owen, Brian Cox, Adewale Akinnuoye-Agbaje",
    "synopsis": "Wounded to the brink of death and suffering from amnesia, Jason Bourne is rescued at sea by a fisherman. With nothing to go on but a Swiss bank account number, he starts to reconstruct his life, but finds that many people he encounters want him dead. However, Bourne realizes that he has the combat and mental skills of a world-class spy—but who does he work for?",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Bourne Legacy, The",
    "tmdbTitle": "The Bourne Legacy",
    "type": "movie",
    "tmdbId": 49040,
    "poster": "https://image.tmdb.org/t/p/w500/1aExL5DTGHj25ZfIC3dDwS84RWi.jpg",
    "year": "2012",
    "runtime": "135m",
    "genre": "Action / Thriller",
    "director": "Tony Gilroy",
    "cast": "Jeremy Renner, Rachel Weisz, Edward Norton, Stacy Keach, Dennis Boutsikaris, Oscar Isaac",
    "synopsis": "New CIA operative Aaron Cross experiences life-or-death stakes that have been triggered by the previous actions of Jason Bourne.",
    "physical": [
      "Blu-ray + DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Bourne Supremacy, The",
    "tmdbTitle": "The Bourne Supremacy",
    "type": "movie",
    "tmdbId": 2502,
    "poster": "https://image.tmdb.org/t/p/w500/jupG9sFT64YwM8PSkwkUD2wHcYD.jpg",
    "year": "2004",
    "runtime": "108m",
    "genre": "Action / Drama / Thriller",
    "director": "Paul Greengrass",
    "cast": "Matt Damon, Franka Potente, Brian Cox, Julia Stiles, Karl Urban, Gabriel Mann",
    "synopsis": "A CIA operation to purchase classified Russian documents is blown by a rival agent, who then shows up in the sleepy seaside village where Bourne and Marie have been living. The pair run for their lives and Bourne, who promised retaliation should anyone from his former life attempt contact, is forced to once again take up his life as a trained assassin to survive.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Bourne Ultimatum, The",
    "tmdbTitle": "The Bourne Ultimatum",
    "type": "movie",
    "tmdbId": 2503,
    "poster": "https://image.tmdb.org/t/p/w500/15rMz5MRXFp7CP4VxhjYw4y0FUn.jpg",
    "year": "2007",
    "runtime": "115m",
    "genre": "Action / Drama / Mystery / Thriller",
    "director": "Paul Greengrass",
    "cast": "Matt Damon, Julia Stiles, David Strathairn, Scott Glenn, Paddy Considine, Edgar Ramírez",
    "synopsis": "Bourne is brought out of hiding once again by reporter Simon Ross who is trying to unveil Operation Blackbriar, an upgrade to Project Treadstone, in a series of newspaper columns. Information from the reporter stirs a new set of memories, and Bourne must finally uncover his dark past while dodging The Company's best efforts to eradicate him.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Brave",
    "tmdbTitle": "Brave",
    "type": "movie",
    "tmdbId": 62177,
    "poster": "https://image.tmdb.org/t/p/w500/1XAuDtMWpL0sYSFK0R6EZate2Ux.jpg",
    "year": "2012",
    "runtime": "93m",
    "genre": "Adventure / Animation / Family / Fantasy",
    "director": "Mark Andrews, Brenda Chapman",
    "cast": "Kelly Macdonald, Emma Thompson, Billy Connolly, Julie Walters, Robbie Coltrane, Kevin McKidd",
    "synopsis": "In the mystical Scottish Highlands, Merida is the princess of a kingdom ruled by King Fergus and Queen Elinor. An unruly daughter and an accomplished archer, Merida one day defies a sacred custom of the land and inadvertently brings turmoil to the kingdom. In an attempt to set things right, Merida seeks out an eccentric old Wise Woman and is granted an ill-fated wish. Also figuring into Merida's quest — and serving as comic relief — are the kingdom's three lords: the enormous Lord MacGuffin, the surly Lord Macintosh, and the disagreeable Lord Dingwall.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "animated"
    ],
    "rated": "PG"
  },
  {
    "title": "Braveheart",
    "type": "movie",
    "tmdbId": 197,
    "poster": "https://image.tmdb.org/t/p/w500/or1gBugydmjToAEq7OZY0owwFk.jpg",
    "year": "1995",
    "runtime": "178m",
    "genre": "Action / Drama / History / War",
    "director": "Mel Gibson",
    "cast": "Mel Gibson, Catherine McCormack, Sophie Marceau, Patrick McGoohan, Angus Macfadyen, Brendan Gleeson",
    "synopsis": "Enraged at the slaughter of Murron, his new bride and childhood love, Scottish warrior William Wallace slays a platoon of the local English lord's soldiers. This leads the village to revolt and, eventually, the entire country to rise up against English rule.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Braveheart"
  },
  {
    "title": "Breach",
    "type": "movie",
    "tmdbId": 4169,
    "poster": "https://image.tmdb.org/t/p/w500/m2iVkJPxDrrink7NiE412nFBMQj.jpg",
    "year": "2007",
    "runtime": "110m",
    "genre": "Drama / Thriller / Crime / History",
    "director": "Billy Ray",
    "cast": "Chris Cooper, Ryan Phillippe, Laura Linney, Caroline Dhavernas, Gary Cole, Dennis Haysbert",
    "synopsis": "Eric O'Neill, a low-level surveillance expert with the FBI, believes he is accomplishing his dream of becoming a full-fledged agent, with his unexpected promotion and assignment to clerk for Robert Hanssen, a renowned senior agent with 25 years in the FBI. However, he soon learns the reason for his promotion is to gain Hanssen's trust and find proof that he is a traitor to the country. Determined to draw the suspected double-agent out of deep cover, O'Neill finds himself in a lethal game of spy vs. spy, where nothing is as it seems.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "Breach",
    "rated": "PG-13"
  },
  {
    "title": "Break-Up, The",
    "type": "movie",
    "tmdbId": 9767,
    "poster": "https://image.tmdb.org/t/p/w500/ghCLIPRZNAndBoIZJ8f7lN5Mlly.jpg",
    "year": "2006",
    "runtime": "106m",
    "genre": "Romance / Comedy / Rom-Com",
    "director": "Peyton Reed",
    "cast": "Jennifer Aniston, Vince Vaughn, Joey Lauren Adams, Ann-Margret, Jason Bateman, Judy Davis",
    "synopsis": "Pushed to the breaking-up point after their latest 'why can't you do this one little thing for me?' argument, Brooke calls it quits with her boyfriend Gary. What follows is a hilarious series of remedies, war tactics, overtures and undermining tricks – all encouraged by the former couple's friends and confidantes …and the occasional total stranger! When neither ex is willing to move out of their shared apartment, the only solution is to continue living as hostile roommates until one of them reaches breaking point.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "The Break-Up"
  },
  {
    "title": "Breakfast at Tiffany's",
    "tmdbTitle": "Breakfast at Tiffany's",
    "type": "movie",
    "tmdbId": 164,
    "poster": "https://image.tmdb.org/t/p/w500/79xm4gXw4l7A5D0XukUOJRocFYQ.jpg",
    "year": "1961",
    "runtime": "115m",
    "genre": "Comedy / Romance / Drama / Rom-Com",
    "rated": "NR",
    "director": "Blake Edwards",
    "cast": "Audrey Hepburn, George Peppard, Patricia Neal, Buddy Ebsen, Martin Balsam, José Luis de Vilallonga",
    "synopsis": "Holly Golightly is an eccentric New York City playgirl determined to marry a Brazilian millionaire. But when young writer Paul Varjak moves into her apartment building, her past threatens to get in their way.",
    "physical": [],
    "digital": [
      "Fandango"
    ]
  },
  {
    "title": "Breakfast Club, The",
    "tmdbTitle": "The Breakfast Club",
    "type": "movie",
    "tmdbId": 2108,
    "poster": "https://image.tmdb.org/t/p/w500/gp4zlj7wgbiofLMNsTPndMuO3PN.jpg",
    "year": "1985",
    "runtime": "98m",
    "genre": "Comedy / Drama",
    "director": "John Hughes",
    "cast": "Emilio Estevez, Judd Nelson, Molly Ringwald, Anthony Michael Hall, Ally Sheedy, Paul Gleason",
    "synopsis": "Five high school students from different walks of life endure a Saturday detention under a power-hungry principal. The disparate group includes rebel John, princess Claire, outcast Allison, brainy Brian and Andrew, the jock. Each has a chance to tell his or her story, making the others see them a little differently -- and when the day ends, they question whether school will ever be the same.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Brewster's Millions",
    "type": "movie",
    "tmdbId": 11064,
    "poster": "https://image.tmdb.org/t/p/w500/t4p8r8kfB2jHiK8J36XnfSP8cRO.jpg",
    "year": "1985",
    "runtime": "97m",
    "genre": "Comedy",
    "director": "Walter Hill",
    "cast": "Richard Pryor, John Candy, Lonette McKee, Stephen Collins, Jerry Orbach, Pat Hingle",
    "synopsis": "Monty Brewster, an aging minor-league baseball player, stands to inherit $300 million if he can successfully spend $30 million in 30 days without anything to show for it, and without telling anyone what he's up to... A task that's a lot harder than it sounds!",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [],
    "rated": "PG",
    "tmdbTitle": "Brewster's Millions"
  },
  {
    "title": "Bride Wars",
    "type": "movie",
    "tmdbId": 10521,
    "poster": "https://image.tmdb.org/t/p/w500/eyXT8tmUoyHrg7YX1UVjmecHCWP.jpg",
    "year": "2009",
    "runtime": "89m",
    "genre": "Comedy / Romance",
    "director": "Gary Winick",
    "cast": "Kate Hudson, Anne Hathaway, Bryan Greenberg, Chris Pratt, Steve Howey, Candice Bergen",
    "synopsis": "Two best friends become rivals when their respective weddings are accidentally booked for the same day.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere",
      "Prime"
    ],
    "rated": "PG",
    "tmdbTitle": "Bride Wars"
  },
  {
    "title": "Bridesmaids",
    "tmdbTitle": "Bridesmaids",
    "type": "movie",
    "tmdbId": 55721,
    "poster": "https://image.tmdb.org/t/p/w500/gJtA7hYsBMQ7EM3sPBMUdBfU7a0.jpg",
    "year": "2011",
    "runtime": "125m",
    "genre": "Comedy / Romance",
    "rated": "R",
    "director": "Paul Feig",
    "cast": "Kristen Wiig, Maya Rudolph, Rose Byrne, Chris O'Dowd, Melissa McCarthy, Wendi McLendon-Covey",
    "synopsis": "Annie's life is a mess. But when she finds out her lifetime best friend is engaged, she simply must serve as Lillian's maid of honor. Though lovelorn and broke, Annie bluffs her way through the expensive and bizarre rituals. With one chance to get it perfect, she’ll show Lillian and her bridesmaids just how far you’ll go for someone you love.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere",
      "Apple"
    ]
  },
  {
    "title": "Bring It On",
    "tmdbTitle": "Bring It On",
    "type": "movie",
    "tmdbId": 1588,
    "poster": "https://image.tmdb.org/t/p/w500/bnVby0qI0dS7YunbShP7mw68HY3.jpg",
    "year": "2000",
    "runtime": "99m",
    "genre": "Comedy",
    "director": "Peyton Reed",
    "cast": "Kirsten Dunst, Eliza Dushku, Jesse Bradford, Gabrielle Union, Sherry Hursey, Holmes Osborne",
    "synopsis": "The Toro cheerleading squad from Rancho Carne High School in San Diego has got spirit, spunk, sass and a killer routine that's sure to land them the national championship trophy for the sixth year in a row. But for newly-elected team captain Torrance, the Toros' road to total cheer glory takes a shady turn when she discovers that their perfectly-choreographed routines were in fact stolen.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Broken Arrow",
    "tmdbTitle": "Broken Arrow",
    "type": "movie",
    "tmdbId": 9208,
    "poster": "https://image.tmdb.org/t/p/w500/iBPMwYYJFvdCBkXrwV75peo5Lz2.jpg",
    "year": "1996",
    "runtime": "108m",
    "genre": "Action / Thriller",
    "director": "John Woo",
    "cast": "John Travolta, Christian Slater, Samantha Mathis, Delroy Lindo, Frank Whaley, Bob Gunton",
    "synopsis": "When rogue stealth-fighter pilot Vic Deakins deliberately drops off the radar while on maneuvers, the Air Force ends up with two stolen nuclear warheads -- and Deakins's co-pilot, Riley Hale, is the military's only hope for getting them back. Traversing the deserted canyons of Utah, Hale teams with park ranger Terry Carmichael to put Deakins back in his box.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Brooklyn Nine-Nine - Complete Eighth Season",
    "tmdbTitle": "Brooklyn Nine-Nine",
    "type": "tv",
    "tmdbId": 48891,
    "poster": "https://image.tmdb.org/t/p/w500/8PmhuCEB9W3Cc5ZDJunnV1m68IZ.jpg",
    "year": "2021",
    "runtime": "",
    "genre": "Comedy / Crime",
    "rated": "TV-14",
    "director": "",
    "cast": "Andy Samberg, Melissa Fumero, Terry Crews, Joe Lo Truglio, Stephanie Beatriz, Andre Braugher",
    "synopsis": "A single-camera ensemble comedy following the lives of an eclectic group of detectives in a New York precinct, including one slacker who is forced to shape up when he gets a new boss.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "season": 8
  },
  {
    "title": "Brooklyn Nine-Nine - Complete Fifth Season",
    "tmdbTitle": "Brooklyn Nine-Nine",
    "type": "tv",
    "tmdbId": 48891,
    "poster": "https://image.tmdb.org/t/p/w500/dWOF2pJBNfunspM7PpVG6O9LWj3.jpg",
    "year": "2017",
    "runtime": "",
    "genre": "Comedy / Crime",
    "rated": "TV-14",
    "director": "",
    "cast": "Andy Samberg, Melissa Fumero, Terry Crews, Joe Lo Truglio, Stephanie Beatriz, Andre Braugher",
    "synopsis": "A single-camera ensemble comedy following the lives of an eclectic group of detectives in a New York precinct, including one slacker who is forced to shape up when he gets a new boss.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "season": 5
  },
  {
    "title": "Brooklyn Nine-Nine - Complete First Season",
    "tmdbTitle": "Brooklyn Nine-Nine",
    "type": "tv",
    "tmdbId": 48891,
    "poster": "https://image.tmdb.org/t/p/w500/9hL8os3A3pGpdvQtt029zj2pURy.jpg",
    "year": "2013",
    "runtime": "",
    "genre": "Comedy / Crime",
    "rated": "TV-14",
    "director": "",
    "cast": "Andy Samberg, Melissa Fumero, Terry Crews, Joe Lo Truglio, Stephanie Beatriz, Andre Braugher",
    "synopsis": "A single-camera ensemble comedy following the lives of an eclectic group of detectives in a New York precinct, including one slacker who is forced to shape up when he gets a new boss.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "season": 1
  },
  {
    "title": "Brooklyn Nine-Nine - Complete Fourth Season",
    "tmdbTitle": "Brooklyn Nine-Nine",
    "type": "tv",
    "tmdbId": 48891,
    "poster": "https://image.tmdb.org/t/p/w500/6fsr582nvms8E4ag3jb3oHL76en.jpg",
    "year": "2016",
    "runtime": "",
    "genre": "Comedy / Crime",
    "rated": "TV-14",
    "director": "",
    "cast": "Andy Samberg, Melissa Fumero, Terry Crews, Joe Lo Truglio, Stephanie Beatriz, Andre Braugher",
    "synopsis": "A single-camera ensemble comedy following the lives of an eclectic group of detectives in a New York precinct, including one slacker who is forced to shape up when he gets a new boss.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "season": 4
  },
  {
    "title": "Brooklyn Nine-Nine - Complete Second Season",
    "tmdbTitle": "Brooklyn Nine-Nine",
    "type": "tv",
    "tmdbId": 48891,
    "poster": "https://image.tmdb.org/t/p/w500/lvST5TSkJqN4yyhDy5IgyoBDize.jpg",
    "year": "2014",
    "runtime": "",
    "genre": "Comedy / Crime",
    "rated": "TV-14",
    "director": "",
    "cast": "Andy Samberg, Melissa Fumero, Terry Crews, Joe Lo Truglio, Stephanie Beatriz, Andre Braugher",
    "synopsis": "A single-camera ensemble comedy following the lives of an eclectic group of detectives in a New York precinct, including one slacker who is forced to shape up when he gets a new boss.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "season": 2
  },
  {
    "title": "Brooklyn Nine-Nine - Complete Seventh Season",
    "tmdbTitle": "Brooklyn Nine-Nine",
    "type": "tv",
    "tmdbId": 48891,
    "poster": "https://image.tmdb.org/t/p/w500/kJUpn3xnymCbdxInyZVGFW5vGYR.jpg",
    "year": "2020",
    "runtime": "",
    "genre": "Comedy / Crime",
    "rated": "TV-14",
    "director": "",
    "cast": "Andy Samberg, Melissa Fumero, Terry Crews, Joe Lo Truglio, Stephanie Beatriz, Andre Braugher",
    "synopsis": "A single-camera ensemble comedy following the lives of an eclectic group of detectives in a New York precinct, including one slacker who is forced to shape up when he gets a new boss.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "season": 7
  },
  {
    "title": "Brooklyn Nine-Nine - Complete Sixth Season",
    "tmdbTitle": "Brooklyn Nine-Nine",
    "type": "tv",
    "tmdbId": 48891,
    "poster": "https://image.tmdb.org/t/p/w500/xa9xA4Ieju9cyVkfJ47n1hnbHWB.jpg",
    "year": "2019",
    "runtime": "",
    "genre": "Comedy / Crime",
    "rated": "TV-14",
    "director": "",
    "cast": "Andy Samberg, Melissa Fumero, Terry Crews, Joe Lo Truglio, Stephanie Beatriz, Andre Braugher",
    "synopsis": "A single-camera ensemble comedy following the lives of an eclectic group of detectives in a New York precinct, including one slacker who is forced to shape up when he gets a new boss.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "season": 6
  },
  {
    "title": "Brooklyn Nine-Nine - Complete Third Season",
    "tmdbTitle": "Brooklyn Nine-Nine",
    "type": "tv",
    "tmdbId": 48891,
    "poster": "https://image.tmdb.org/t/p/w500/nqlpXFbyCGzeBaDVC2E6PO5itCw.jpg",
    "year": "2015",
    "runtime": "",
    "genre": "Comedy / Crime",
    "rated": "TV-14",
    "director": "",
    "cast": "Andy Samberg, Melissa Fumero, Terry Crews, Joe Lo Truglio, Stephanie Beatriz, Andre Braugher",
    "synopsis": "A single-camera ensemble comedy following the lives of an eclectic group of detectives in a New York precinct, including one slacker who is forced to shape up when he gets a new boss.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "season": 3
  },
  {
    "title": "Bruce Almighty",
    "tmdbTitle": "Bruce Almighty",
    "type": "movie",
    "tmdbId": 310,
    "poster": "https://image.tmdb.org/t/p/w500/wqkWrOFtYnZSvIMu8Lsmz7WIvKC.jpg",
    "year": "2003",
    "runtime": "101m",
    "genre": "Fantasy / Comedy",
    "director": "Tom Shadyac",
    "cast": "Jim Carrey, Morgan Freeman, Jennifer Aniston, Philip Baker Hall, Catherine Bell, Lisa Ann Walter",
    "synopsis": "Bruce Nolan toils as a \"human interest\" television reporter in Buffalo, NY, but despite his high ratings and the love of his beautiful girlfriend, Bruce remains unfulfilled. At the end of the worst day in his life, he angrily ridicules God — and the Almighty responds, endowing Bruce with all of His divine powers.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Bull Durham",
    "type": "movie",
    "tmdbId": 287,
    "poster": "https://image.tmdb.org/t/p/w500/q3T9bO6p74NcTxWOhdUA6fASQ5T.jpg",
    "year": "1988",
    "runtime": "108m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Ron Shelton",
    "cast": "Kevin Costner, Susan Sarandon, Tim Robbins, Trey Wilson, Robert Wuhl, William O'Leary",
    "synopsis": "Veteran catcher Crash Davis is brought to the minor league Durham Bulls to help their up and coming pitching prospect, \"Nuke\" Laloosh. Their relationship gets off to a rocky start and is further complicated when baseball groupie Annie Savoy sets her sights on the two men.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "baseball"
    ],
    "tmdbTitle": "Bull Durham",
    "rated": "R"
  },
  {
    "title": "Bullet to the Head",
    "tmdbTitle": "Bullet to the Head",
    "type": "movie",
    "tmdbId": 70074,
    "poster": "https://image.tmdb.org/t/p/w500/arJfxShfuZPhqfBZZU6DkPZfnjn.jpg",
    "year": "2012",
    "runtime": "92m",
    "genre": "Action / Crime / Thriller",
    "director": "Walter Hill",
    "cast": "Sylvester Stallone, Sung Kang, Sarah Shahi, Adewale Akinnuoye-Agbaje, Jason Momoa, Christian Slater",
    "synopsis": "After watching their respective partners die, a cop and a hitman form an alliance in order to bring down their common enemy.",
    "physical": [
      "Blu-ray",
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Burbs, The",
    "tmdbTitle": "The 'Burbs",
    "type": "movie",
    "tmdbId": 11974,
    "poster": "https://image.tmdb.org/t/p/w500/jwYKzJS0C3A711hmg1G4ptI0InF.jpg",
    "year": "1989",
    "runtime": "102m",
    "genre": "Comedy / Horror / Thriller",
    "director": "Joe Dante",
    "cast": "Tom Hanks, Bruce Dern, Carrie Fisher, Rick Ducommun, Wendy Schaal, Corey Feldman",
    "synopsis": "When secretive new neighbors move in next door, suburbanite Ray Peterson and his friends let their paranoia get the best of them as they start to suspect the newcomers of evildoings and commence an investigation. But it's hardly how Ray, who much prefers drinking beer, reading his newspaper and watching a ball game on the tube expected to spend his vacation.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG"
  },
  {
    "title": "Cable Guy, The",
    "tmdbTitle": "The Cable Guy",
    "type": "movie",
    "tmdbId": 9894,
    "poster": "https://image.tmdb.org/t/p/w500/YJt9l3RdrRohI95btQKPXwpdii.jpg",
    "year": "1996",
    "runtime": "96m",
    "genre": "Comedy / Drama / Thriller",
    "director": "Ben Stiller",
    "cast": "Jim Carrey, Matthew Broderick, Leslie Mann, Jack Black, George Segal, Diane Baker",
    "synopsis": "When recently single Steven moves into his new apartment, cable guy Chip comes to hook him up—and doesn't let go. Initially, Chip is just overzealous in his desire to be Steven's pal, but when Steven tries to end the 'friendship', Chip shows his dark side. He begins stalking Steven, who's left to fend for himself because no one else can believe Chip's capable of such behaviour.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Can't Hardly Wait",
    "tmdbTitle": "Can't Hardly Wait",
    "type": "movie",
    "tmdbId": 15037,
    "poster": "https://image.tmdb.org/t/p/w500/r3a5gGWfS0SDS9nriNrJzSSrErf.jpg",
    "year": "1998",
    "runtime": "100m",
    "genre": "Comedy / Romance",
    "director": "Harry Elfont, Deborah Kaplan",
    "cast": "Jennifer Love Hewitt, Ethan Embry, Charlie Korsmo, Lauren Ambrose, Peter Facinelli, Seth Green",
    "synopsis": "It's graduation day at Huntington Hills High, and you know what that means - time to party. And not just any party, either. This one will be a night to remember, as the nerds become studs, the jocks are humiliated, and freshman crushes blossom into grown-up romance.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Canadian Bacon",
    "tmdbTitle": "Canadian Bacon",
    "type": "movie",
    "tmdbId": 1775,
    "poster": "https://image.tmdb.org/t/p/w500/bzK2aQ8xUB67kwCR5LHTSY99HtT.jpg",
    "year": "1995",
    "runtime": "91m",
    "genre": "Comedy",
    "director": "Michael Moore",
    "cast": "John Candy, Alan Alda, Rhea Perlman, Kevin Pollak, Rip Torn, Kevin J. O'Connor",
    "synopsis": "The U.S. President, low in the opinion polls, gets talked into raising his popularity by trying to start a cold war with Canada.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG"
  },
  {
    "title": "Captain America: Civil War",
    "tmdbTitle": "Captain America: Civil War",
    "type": "movie",
    "tmdbId": 271110,
    "poster": "https://image.tmdb.org/t/p/w500/rAGiXaUfPzY7CDEyNKUofk3Kw2e.jpg",
    "year": "2016",
    "runtime": "147m",
    "genre": "Adventure / Action / Science Fiction",
    "director": "Joe Russo, Anthony Russo",
    "cast": "Chris Evans, Robert Downey Jr., Scarlett Johansson, Sebastian Stan, Anthony Mackie, Don Cheadle",
    "synopsis": "Following the events of Age of Ultron, the collective governments of the world pass an act designed to regulate all superhuman activity. This polarizes opinion amongst the Avengers, causing two factions to side with Iron Man or Captain America, which causes an epic battle between former allies.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Captain America: The First Avenger",
    "tmdbTitle": "Captain America: The First Avenger",
    "type": "movie",
    "tmdbId": 1771,
    "poster": "https://image.tmdb.org/t/p/w500/vSNxAJTlD0r02V9sPYpOjqDZXUK.jpg",
    "year": "2011",
    "runtime": "124m",
    "genre": "Action / Adventure / Science Fiction",
    "director": "Joe Johnston",
    "cast": "Chris Evans, Hayley Atwell, Sebastian Stan, Tommy Lee Jones, Hugo Weaving, Dominic Cooper",
    "synopsis": "During World War II, Steve Rogers is a sickly man from Brooklyn who's transformed into super-soldier Captain America to aid in the war effort. Rogers must stop the Red Skull – Adolf Hitler's ruthless head of weaponry, and the leader of an organization that intends to use a mysterious device of untold powers for world domination.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Captain America: The Winter Soldier",
    "tmdbTitle": "Captain America: The Winter Soldier",
    "type": "movie",
    "tmdbId": 100402,
    "poster": "https://image.tmdb.org/t/p/w500/tVFRpFw3xTedgPGqxW0AOI8Qhh0.jpg",
    "year": "2014",
    "runtime": "136m",
    "genre": "Action / Adventure / Science Fiction",
    "director": "Joe Russo",
    "cast": "Chris Evans, Samuel L. Jackson, Scarlett Johansson, Robert Redford, Sebastian Stan, Anthony Mackie",
    "synopsis": "After the cataclysmic events in New York with The Avengers, Steve Rogers, aka Captain America is living quietly in Washington, D.C. and trying to adjust to the modern world. But when a S.H.I.E.L.D. colleague comes under attack, Steve becomes embroiled in a web of intrigue that threatens to put the world at risk. Joining forces with the Black Widow, Captain America struggles to expose the ever-widening conspiracy while fighting off professional assassins sent to silence him at every turn. When the full scope of the villainous plot is revealed, Captain America and the Black Widow enlist the help of a new ally, the Falcon. However, they soon find themselves up against an unexpected and formidable enemy—the Winter Soldier.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Carrie",
    "tmdbTitle": "Carrie",
    "type": "movie",
    "tmdbId": 7340,
    "poster": "https://image.tmdb.org/t/p/w500/8tT1rqlsTguyfUBMrbHR9cv1rxM.jpg",
    "year": "1976",
    "runtime": "98m",
    "genre": "Horror / Thriller",
    "rated": "R",
    "director": "Brian De Palma",
    "cast": "Sissy Spacek, Piper Laurie, Amy Irving, William Katt, John Travolta, Nancy Allen",
    "synopsis": "Withdrawn and sensitive teenager Carrie White faces bullying from her classmates and abuse from her fanatically pious mother. When she begins to suspect that she has supernatural powers, things take a dark and violent turn.",
    "physical": [],
    "digital": [
      "Prime"
    ]
  },
  {
    "title": "Cars",
    "tmdbTitle": "Cars",
    "type": "movie",
    "tmdbId": 920,
    "poster": "https://image.tmdb.org/t/p/w500/2Touk3m5gzsqr1VsvxypdyHY5ci.jpg",
    "year": "2006",
    "runtime": "117m",
    "genre": "Animation / Adventure / Comedy / Family",
    "director": "John Lasseter",
    "cast": "Owen Wilson, Paul Newman, Bonnie Hunt, Larry the Cable Guy, Cheech Marin, Tony Shalhoub",
    "synopsis": "Lightning McQueen, a hotshot rookie race car driven to succeed, discovers that life is about the journey, not the finish line, when he finds himself unexpectedly detoured in the sleepy Route 66 town of Radiator Springs. On route across the country to the big Piston Cup Championship in California to compete against two seasoned pros, McQueen gets to know the town's offbeat characters.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Cat in the Hat, The",
    "tmdbTitle": "The Cat in the Hat",
    "type": "movie",
    "tmdbId": 10588,
    "poster": "https://image.tmdb.org/t/p/w500/uYYLz67e5xEQMsY858VSSCDsLU6.jpg",
    "year": "2003",
    "runtime": "82m",
    "genre": "Fantasy / Adventure / Family / Comedy",
    "director": "Bo Welch",
    "cast": "Mike Myers, Dakota Fanning, Spencer Breslin, Kelly Preston, Alec Baldwin, Amy Hill",
    "synopsis": "During a rainy day, and while their mother is out, Conrad and Sally, and their pet fish, are visited by the mischievous Cat in the Hat. Fun soon turns to mayhem, and the siblings must figure out how to rid themselves of the maniacal Cat.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG"
  },
  {
    "title": "Catch Me If You Can",
    "tmdbTitle": "Catch Me If You Can",
    "type": "movie",
    "tmdbId": 640,
    "poster": "https://image.tmdb.org/t/p/w500/ctjEj2xM32OvBXCq8zAdK3ZrsAj.jpg",
    "year": "2002",
    "runtime": "141m",
    "genre": "Drama / Crime",
    "director": "Steven Spielberg",
    "cast": "Leonardo DiCaprio, Tom Hanks, Christopher Walken, Martin Sheen, Nathalie Baye, Amy Adams",
    "synopsis": "A true story about Frank Abagnale Jr. who, before his 19th birthday, successfully conned millions of dollars worth of checks as a Pan Am pilot, doctor, and legal prosecutor. An FBI agent makes it his mission to put him behind bars. But Frank not only eludes capture, he revels in the pursuit.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Cell, The",
    "type": "movie",
    "tmdbId": 8843,
    "poster": "https://image.tmdb.org/t/p/w500/1LX8AOUGDSrBDzgC4KLtRvyJFgY.jpg",
    "year": "2000",
    "runtime": "107m",
    "genre": "Horror / Science Fiction / Thriller",
    "director": "Tarsem Singh",
    "cast": "Jennifer Lopez, Vince Vaughn, Vincent D'Onofrio, Catherine Sutherland, James Gammon, Colton James",
    "synopsis": "A psychotherapist journeys inside a comatose serial killer in the hopes of saving his latest victim.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "The Cell"
  },
  {
    "title": "Charlie's Angels",
    "tmdbTitle": "Charlie's Angels",
    "type": "movie",
    "tmdbId": 4327,
    "poster": "https://image.tmdb.org/t/p/w500/paDTaHGLxhacythNZCT86VPanm6.jpg",
    "year": "2000",
    "runtime": "98m",
    "genre": "Action / Comedy / Adventure",
    "director": "McG",
    "cast": "Cameron Diaz, Drew Barrymore, Lucy Liu, Bill Murray, Sam Rockwell, Tim Curry",
    "synopsis": "The captivating crime-fighting trio who are masters of disguise, espionage and martial arts are back! When a devious mastermind embroils them in a plot to destroy individual privacy, the Angels, aided by their loyal sidekick Bosley, set out to bring down the bad guys. But when a terrible secret is revealed, it makes the Angels targets for assassination.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [],
    "rated": "PG-13"
  },
  {
    "title": "Chasing Amy",
    "tmdbTitle": "Chasing Amy",
    "type": "movie",
    "tmdbId": 2255,
    "poster": "https://image.tmdb.org/t/p/w500/tqydORBcNlQxy3ijgSpPurgDHM2.jpg",
    "year": "1997",
    "runtime": "114m",
    "genre": "Comedy / Drama / Romance / Rom-Com",
    "director": "Kevin Smith",
    "cast": "Ben Affleck, Joey Lauren Adams, Jason Lee, King Mustafa Obafemi, Jason Mewes, Kevin Smith",
    "synopsis": "Holden and Banky are comic book artists. Everything is going good for them until they meet Alyssa, also a comic book artist. Holden falls for her, but his hopes are crushed when he finds out she's a lesbian.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Chicago",
    "tmdbTitle": "Chicago",
    "type": "movie",
    "tmdbId": 1574,
    "poster": "https://image.tmdb.org/t/p/w500/3ED8cWCXY9zkx77Sd0N5qMbsdDP.jpg",
    "year": "2002",
    "runtime": "113m",
    "genre": "Comedy / Crime / Music / Drama",
    "director": "Rob Marshall",
    "cast": "Renée Zellweger, Catherine Zeta-Jones, Richard Gere, Queen Latifah, Ekaterina Chtchelkanova, John C. Reilly",
    "synopsis": "Murderesses Velma Kelly and Roxie Hart find themselves on death row together and fight for the fame that will keep them from the gallows in 1920s Chicago.",
    "physical": [],
    "digital": [
      "Prime"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Chicago Cubs 2016 World Series Collector's Edition",
    "type": "misc",
    "tmdbId": 631038,
    "poster": "https://image.tmdb.org/t/p/w500/p9XXbUdpqC73vZBzUoChhCz2J1A.jpg",
    "year": "",
    "runtime": "1200m",
    "genre": "",
    "director": "",
    "cast": "",
    "synopsis": "\"I love tradition. I think tradition is worth time mentally, and tradition is worth being upheld, but curses and superstitions are not.” – Joe Maddon  The wait is over, the Chicago Cubs™ are 2016 World Series® champions! The Cubs overcame a 3-1 game deficit to the Cleveland Indians™ to win a 7-game Fall Classic™ for the ages. Dominating pitching, spectacular defense, and clutch offense all helped the Cubs end a 108-year title drought in dramatic fashion.  THE CHICAGO CUBS 2016 WORLD SERIES COLLECTOR'S EDITION includes all 7 games of the Fall Classic, as well as a bonus disc of the pennant-clinching NLCS™ Game 6 at Wrigley Field™. Relive every moment of the 2016 World Series starring Kris Bryant, Anthony Rizzo, Dexter Fowler, Javier Báez, Jake Arrieta, Jon Lester, and World Series MVP Ben Zobrist.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [],
    "categories": [
      "baseball"
    ],
    "rated": "NR",
    "tmdbTitle": "Chicago Cubs 2016 World Series Collector's Edition"
  },
  {
    "title": "Chicago Cubs: Legends, Great Games & Collector's Edition, The",
    "tmdbTitle": "",
    "type": "misc",
    "tmdbId": null,
    "poster": "",
    "year": "",
    "runtime": "",
    "genre": "",
    "director": "",
    "cast": "",
    "synopsis": "",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "baseball"
    ]
  },
  {
    "title": "Chicken Little",
    "tmdbTitle": "Chicken Little",
    "type": "movie",
    "tmdbId": 9982,
    "poster": "https://image.tmdb.org/t/p/w500/87FpA4b90eTaw3U6zmCNikoPLir.jpg",
    "year": "2005",
    "runtime": "81m",
    "genre": "Animation / Family / Comedy",
    "director": "Mark Dindal",
    "cast": "Zach Braff, Garry Marshall, Don Knotts, Amy Sedaris, Steve Zahn, Joan Cusack",
    "synopsis": "When the sky really is falling and sanity has flown the coop, who will rise to save the day? Together with his hysterical band of misfit friends, Chicken Little must hatch a plan to save the planet from alien invasion and prove that the world's biggest hero is a little chicken.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Chitty Chitty Bang Bang",
    "type": "movie",
    "tmdbId": 11708,
    "poster": "https://image.tmdb.org/t/p/w500/wJ62FzGeCAs6PjCIK1as6xzdIY5.jpg",
    "year": "1968",
    "runtime": "144m",
    "genre": "Family / Adventure / Fantasy / Comedy",
    "director": "Ken Hughes",
    "cast": "Dick Van Dyke, Sally Ann Howes, Lionel Jeffries, Gert Fröbe, Anna Quayle, Benny Hill",
    "synopsis": "A hapless inventor finally finds success with a flying car, which a dictator from a foreign government sets out to take for himself.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "Chitty Chitty Bang Bang",
    "rated": "G"
  },
  {
    "title": "Christmas in Connecticut",
    "tmdbTitle": "Christmas in Connecticut",
    "type": "movie",
    "tmdbId": 13669,
    "poster": "https://image.tmdb.org/t/p/w500/oH1hM9wOZZflPZ5smKqWXvLXcyX.jpg",
    "year": "1945",
    "runtime": "102m",
    "genre": "Rom-Com / Comedy / Romance",
    "director": "Peter Godfrey",
    "cast": "Barbara Stanwyck, Dennis Morgan, Sydney Greenstreet, Reginald Gardiner, S.Z. Sakall, Robert Shayne",
    "synopsis": "While recovering in a hospital, war hero Jefferson Jones grows familiar with the \"Diary of a Housewife\" column written by Elizabeth Lane. Jeff's nurse arranges with Elizabeth's publisher, Alexander Yardley, for Jeff to spend the holiday at Elizabeth's bucolic Connecticut farm with her husband and child. But the column is a sham, so Elizabeth and her editor, Dudley Beecham, in fear of losing their jobs, hasten to set up the single, childless and entirely  nondomestic Elizabeth on a country farm.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "christmas"
    ],
    "rated": "NR"
  },
  {
    "title": "Christmas with the Campbells",
    "tmdbTitle": "Christmas with the Campbells",
    "type": "movie",
    "tmdbId": 934559,
    "poster": "https://image.tmdb.org/t/p/w500/eZATja47WCrQNJqZw34Qa8OeHwT.jpg",
    "year": "2022",
    "runtime": "88m",
    "genre": "Comedy / Romance",
    "rated": "NR",
    "director": "Clare Niederpruem",
    "cast": "Brittany Snow, Justin Long, Alex Moffat, Julia Duffy, George Wendt, JoAnna Garcia Swisher",
    "synopsis": "After her boyfriend Shawn breaks up with her right before Christmas, Jesse is persuaded by Shawn’s parents to still spend the holiday with them while he is away. There, she develops a connection with his cousin David, complicating matters when Shawn returns.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere",
      "Prime"
    ]
  },
  {
    "title": "Christmas with the Kranks",
    "tmdbTitle": "Christmas with the Kranks",
    "type": "movie",
    "tmdbId": 13673,
    "poster": "https://image.tmdb.org/t/p/w500/q866vL3KhAjbkZH1enT7AoxmRHx.jpg",
    "year": "2004",
    "runtime": "99m",
    "genre": "Comedy / Family",
    "director": "Joe Roth",
    "cast": "Tim Allen, Jamie Lee Curtis, Dan Aykroyd, M. Emmet Walsh, Elizabeth Franz, Erik Per Sullivan",
    "synopsis": "When their only daughter Blair leaves the family nest, Luther and Nora Krank decide to book an island cruise to beat the yuletide blues and just skip the holidays. But their decision to boycott tradition has the whole neighborhood in an uproar, and when Blair calls on Christmas Eve to announce a surprise visit with her new fiancée, the Kranks have just twelve hours to perform a miracle and pull themselves and their neighbors together to throw the best celebration ever!",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "christmas"
    ],
    "rated": "PG"
  },
  {
    "title": "Chronicles of Riddick, The",
    "tmdbTitle": "The Chronicles of Riddick",
    "type": "movie",
    "tmdbId": 2789,
    "poster": "https://image.tmdb.org/t/p/w500/bVO1r90diKfFLzvZ5D3qK6Z558O.jpg",
    "year": "2004",
    "runtime": "119m",
    "genre": "Action / Science Fiction",
    "director": "David Twohy",
    "cast": "Vin Diesel, Colm Feore, Thandiwe Newton, Judi Dench, Karl Urban, Alexa Davalos",
    "synopsis": "After years of outrunning ruthless bounty hunters, escaped convict Riddick suddenly finds himself caught between opposing forces in a fight for the future of the human race. Now, waging incredible battles on fantastic and deadly worlds, this lone, reluctant hero will emerge as humanity's champion - and the last hope for a universe on the edge of annihilation.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Cinderella",
    "tmdbTitle": "Cinderella",
    "type": "movie",
    "tmdbId": 11224,
    "poster": "https://image.tmdb.org/t/p/w500/4nssBcQUBadCTBjrAkX46mVEKts.jpg",
    "year": "1950",
    "runtime": "74m",
    "genre": "Family / Fantasy / Animation / Romance",
    "director": "Clyde Geronimi, Wilfred Jackson, Hamilton Luske",
    "cast": "Ilene Woods, Eleanor Audley, Verna Felton, Claire Du Brey, Rhoda Williams, James MacDonald",
    "synopsis": "Cinderella has faith her dreams of a better life will come true. With help from her loyal mice friends and a wave of her Fairy Godmother's wand, Cinderella's rags are magically turned into a glorious gown and off she goes to the Royal Ball. But when the clock strikes midnight, the spell is broken, leaving a single glass slipper... the only key to the ultimate fairy-tale ending!",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Cinderella",
    "type": "movie",
    "tmdbId": 150689,
    "poster": "https://image.tmdb.org/t/p/w500/j91LJmcWo16CArFOoapsz84bwxb.jpg",
    "year": "2015",
    "runtime": "105m",
    "genre": "Romance / Fantasy / Family / Drama",
    "director": "Kenneth Branagh",
    "cast": "Lily James, Cate Blanchett, Richard Madden, Stellan Skarsgård, Holliday Grainger, Sophie McShera",
    "synopsis": "When her father unexpectedly passes away, young Ella finds herself at the mercy of her cruel stepmother and her daughters. Never one to give up hope, Ella's fortunes begin to change after meeting a dashing stranger in the woods.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "PG",
    "tmdbTitle": "Cinderella"
  },
  {
    "title": "Cinderella II",
    "tmdbTitle": "Cinderella II: Dreams Come True",
    "type": "movie",
    "tmdbId": 14128,
    "poster": "https://image.tmdb.org/t/p/w500/kEDbtKhZsqPo7ypCzoz3fkq73Pc.jpg",
    "year": "2002",
    "runtime": "74m",
    "genre": "Family / Animation / Romance / Fantasy",
    "director": "John Kafka",
    "cast": "Jennifer Hale, Rob Paulsen, Corey Burton, Andre Stojka, Russi Taylor, Susanne Blakeslee",
    "synopsis": "As a newly crowned princess, Cinderella quickly learns that life at the Palace - and her royal responsibilities - are more challenging than she had imagined. In three heartwarming tales, Cinderella calls on her animal friends and her Fairy Godmother to help as she brings her own grace and charm to her regal role and discovers that being true to yourself is the best way to make your dreams come true.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Cinderella III",
    "tmdbTitle": "Cinderella III: A Twist in Time",
    "type": "movie",
    "tmdbId": 16119,
    "poster": "https://image.tmdb.org/t/p/w500/9QzKXbQfPp59iZ3rwnkKEAkPaXx.jpg",
    "year": "2007",
    "runtime": "74m",
    "genre": "Animation / Romance / Family / Fantasy",
    "director": "Frank Nissen",
    "cast": "Jennifer Hale, Christopher Daniel Barnes, Susanne Blakeslee, Tress MacNeille, Russi Taylor, Andre Stojka",
    "synopsis": "When Lady Tremaine steals the Fairy Godmother's wand and changes history, it's up to Cinderella to restore the timeline and reclaim her prince.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Clerks",
    "tmdbTitle": "Clerks",
    "type": "movie",
    "tmdbId": 2292,
    "poster": "https://image.tmdb.org/t/p/w500/9IiSgiq4h4siTIS9H3o4nZ3h5L9.jpg",
    "year": "1994",
    "runtime": "92m",
    "genre": "Comedy",
    "director": "Kevin Smith",
    "cast": "Brian O'Halloran, Jeff Anderson, Marilyn Ghigliotti, Lisa Spoonauer, Jason Mewes, Kevin Smith",
    "synopsis": "Convenience and video store clerks Dante and Randal are sharp-witted, potty-mouthed and bored out of their minds. So in between needling customers, the counter jockeys play hockey on the roof, visit a funeral home and deal with their love lives.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Clerks II",
    "tmdbTitle": "Clerks II",
    "type": "movie",
    "tmdbId": 2295,
    "poster": "https://image.tmdb.org/t/p/w500/cLSW0nW94XT0DmBS69ublcLfQ9c.jpg",
    "year": "2006",
    "runtime": "97m",
    "genre": "Comedy",
    "director": "Kevin Smith",
    "cast": "Brian O'Halloran, Jeff Anderson, Rosario Dawson, Jason Mewes, Kevin Smith, Jennifer Schwalbach Smith",
    "synopsis": "A calamity at Dante and Randall's shops sends them looking for new horizons - but they ultimately settle at Mooby's, a fictional Disney-McDonald's-style fast-food empire.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Clerks III",
    "tmdbTitle": "Clerks III",
    "type": "movie",
    "tmdbId": 635891,
    "poster": "https://image.tmdb.org/t/p/w500/apzIqZIQLc8fNx5nbbcSSfPFtax.jpg",
    "year": "2022",
    "runtime": "100m",
    "genre": "Comedy / Drama",
    "director": "Kevin Smith",
    "cast": "Brian O'Halloran, Jeff Anderson, Rosario Dawson, Jason Mewes, Kevin Smith, Marilyn Ghigliotti",
    "synopsis": "After narrowly surviving a massive heart attack, Randal enlists his old friend Dante to help him make a movie immortalizing their youthful days at the little convenience store that started it all.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "rated": "R"
  },
  {
    "title": "Click",
    "tmdbTitle": "Click",
    "type": "movie",
    "tmdbId": 9339,
    "poster": "https://image.tmdb.org/t/p/w500/oL0k5JA53PyoHSZqKb3cNkhwBCE.jpg",
    "year": "2006",
    "runtime": "107m",
    "genre": "Comedy / Drama / Fantasy",
    "director": "Frank Coraci",
    "cast": "Adam Sandler, Kate Beckinsale, Christopher Walken, David Hasselhoff, Henry Winkler, Julie Kavner",
    "synopsis": "A married workaholic, Michael Newman doesn't have time for his wife and children, not if he's to impress his ungrateful boss and earn a well-deserved promotion. So when he meets Morty, a loopy sales clerk, he gets the answer to his prayers: a magical remote that allows him to bypass life's little distractions with increasingly hysterical results.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Cliffhanger",
    "tmdbTitle": "Cliffhanger",
    "type": "movie",
    "tmdbId": 9350,
    "poster": "https://image.tmdb.org/t/p/w500/b28DOM54OHb1c7Lsk6Nu7Kwuonj.jpg",
    "year": "1993",
    "runtime": "113m",
    "genre": "Action / Adventure / Thriller",
    "director": "Renny Harlin",
    "cast": "Sylvester Stallone, John Lithgow, Michael Rooker, Janine Turner, Rex Linn, Caroline Goodall",
    "synopsis": "A year after losing his friend in a tragic 4,000-foot fall, former ranger Gabe Walker and his partner, Hal, are called to return to the same peak to rescue a group of stranded climbers, only to learn the climbers are actually thieving hijackers who are looking for boxes full of money.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Clue",
    "tmdbTitle": "Clue",
    "type": "movie",
    "tmdbId": 15196,
    "poster": "https://image.tmdb.org/t/p/w500/aRxbYOYHS8T73nzR8hsLousoplR.jpg",
    "year": "1985",
    "runtime": "94m",
    "genre": "Comedy / Crime / Mystery",
    "director": "Jonathan Lynn",
    "cast": "Tim Curry, Eileen Brennan, Madeline Kahn, Christopher Lloyd, Michael McKean, Martin Mull",
    "synopsis": "Clue finds six colorful dinner guests gathered at the mansion of their host, Mr. Boddy -- who turns up dead after his secret is exposed: He was blackmailing all of them. With the killer among them, the guests and Boddy's chatty butler must suss out the culprit before the body count rises.",
    "physical": [],
    "digital": [
      "Prime"
    ],
    "rated": "PG"
  },
  {
    "title": "Clueless",
    "tmdbTitle": "Clueless",
    "type": "movie",
    "tmdbId": 9603,
    "poster": "https://image.tmdb.org/t/p/w500/8AwVTcgpTnmeOs4TdTWqcFDXEsA.jpg",
    "year": "1995",
    "runtime": "97m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Amy Heckerling",
    "cast": "Alicia Silverstone, Stacey Dash, Brittany Murphy, Paul Rudd, Donald Faison, Elisa Donovan",
    "synopsis": "Shallow, rich and socially successful Cher is at the top of her Beverly Hills high school's pecking scale. Seeing herself as a matchmaker, Cher first coaxes two teachers into dating each other. Emboldened by her success, she decides to give hopelessly klutzy new student Tai a makeover. When Tai becomes more popular than she is, Cher realizes that her disapproving ex-stepbrother was right about how misguided she was -- and falls for him.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Cobra",
    "type": "movie",
    "tmdbId": 9874,
    "poster": "https://image.tmdb.org/t/p/w500/jCxfbTh8JvJil5edhNywxaTHoWv.jpg",
    "year": "1986",
    "runtime": "87m",
    "genre": "Action / Crime / Thriller",
    "director": "George P. Cosmatos",
    "cast": "Sylvester Stallone, Brigitte Nielsen, Reni Santoni, Brian Thompson, Lee Garlington, Art LaFleur",
    "synopsis": "A tough-on-crime street cop must protect the only surviving witness to a strange murderous cult with far reaching plans.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R",
    "tmdbTitle": "Cobra"
  },
  {
    "title": "Cocktail",
    "tmdbTitle": "Cocktail",
    "type": "movie",
    "tmdbId": 7520,
    "poster": "https://image.tmdb.org/t/p/w500/jFRhEPhtsln9tDwzMdZN3OlhUob.jpg",
    "year": "1988",
    "runtime": "104m",
    "genre": "Romance / Drama / Comedy",
    "director": "Roger Donaldson",
    "cast": "Tom Cruise, Bryan Brown, Elisabeth Shue, Lisa Banes, Kelly Lynch, Gina Gershon",
    "synopsis": "After being discharged from the Army, Brian Flanagan moves back to Queens and takes a job in a bar run by Doug Coughlin, who teaches Brian the fine art of bar-tending. Brian quickly becomes a patron favorite with his flashy drink-mixing style, and Brian adopts his mentor's cynical philosophy on life and goes for the money.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Cold Pursuit",
    "tmdbTitle": "Cold Pursuit",
    "type": "movie",
    "tmdbId": 438650,
    "poster": "https://image.tmdb.org/t/p/w500/5RILVnOchQyL1LbcVzmabipdJfc.jpg",
    "year": "2019",
    "runtime": "119m",
    "genre": "Crime / Action / Drama",
    "director": "Hans Petter Moland",
    "cast": "Liam Neeson, Tom Bateman, Tom Jackson, Laura Dern, Nicholas Holmes, Emmy Rossum",
    "synopsis": "The quiet family life of Nels Coxman, a snowplow driver, is upended after his son's murder. Nels begins a vengeful hunt for Viking, the drug lord he holds responsible for the killing, eliminating Viking's associates one by one. As Nels draws closer to Viking, his actions bring even more unexpected and violent consequences, as he proves that revenge is all in the execution.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Collateral",
    "tmdbTitle": "Collateral",
    "type": "movie",
    "tmdbId": 1538,
    "poster": "https://image.tmdb.org/t/p/w500/nV5316WUsVij8sVXLCF1g7TFitg.jpg",
    "year": "2004",
    "runtime": "120m",
    "genre": "Drama / Crime / Thriller",
    "director": "Michael Mann",
    "cast": "Tom Cruise, Jamie Foxx, Jada Pinkett Smith, Mark Ruffalo, Peter Berg, Javier Bardem",
    "synopsis": "Cab driver Max picks up a man who offers him $600 to drive him around. But the promise of easy money sours when Max realizes his fare is an assassin.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Coming to America",
    "tmdbTitle": "Coming to America",
    "type": "movie",
    "tmdbId": 9602,
    "poster": "https://image.tmdb.org/t/p/w500/8YZiA1o264dk0cr1USyMdph6SZl.jpg",
    "year": "1988",
    "runtime": "117m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "John Landis",
    "cast": "Eddie Murphy, Arsenio Hall, Shari Headley, John Amos, James Earl Jones, Madge Sinclair",
    "synopsis": "An African prince decides it’s time for him to find a princess... and his mission leads him and his most loyal friend to Queens, New York. In disguise as an impoverished immigrant, the pampered prince quickly finds himself a new job, new friends, new digs, new enemies and lots of trouble.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Commando",
    "tmdbTitle": "Commando",
    "type": "movie",
    "tmdbId": 10999,
    "poster": "https://image.tmdb.org/t/p/w500/ollPAAAgZ7euU8VisfqU3cuXhZ6.jpg",
    "year": "1985",
    "runtime": "90m",
    "genre": "Action / Adventure / Thriller",
    "director": "Mark L. Lester",
    "cast": "Arnold Schwarzenegger, Rae Dawn Chong, Dan Hedaya, Vernon Wells, James Olson, David Patrick Kelly",
    "synopsis": "John Matrix, the former leader of a special commando strike force that always got the toughest jobs done, is forced back into action when his young daughter is kidnapped. To find her, Matrix has to fight his way through an array of punks, killers, one of his former commandos, and a fully equipped private army. With the help of a feisty stewardess and an old friend, Matrix has only a few hours to overcome his greatest challenge: finding his daughter before she's killed.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Con Air",
    "tmdbTitle": "Con Air",
    "type": "movie",
    "tmdbId": 1701,
    "poster": "https://image.tmdb.org/t/p/w500/kOKjgrEzGOP92rVQ6srA9jtp60l.jpg",
    "year": "1997",
    "runtime": "116m",
    "genre": "Action / Thriller / Crime",
    "rated": "R",
    "director": "Simon West",
    "cast": "Nicolas Cage, John Cusack, John Malkovich, Ving Rhames, Mykelti Williamson, Dave Chappelle",
    "synopsis": "Newly-paroled former US Army ranger Cameron Poe is headed back to his wife, but must fly home aboard a prison transport flight dubbed \"Jailbird\" taking the “worst of the worst” prisoners, a group described as “pure predators”, to a new super-prison. Poe faces impossible odds when the transport plane is skyjacked mid-flight by the most vicious criminals in the country led by the mastermind — genius serial killer Cyrus \"The Virus\" Grissom, and backed by black militant Diamond Dog and psychopath Billy Bedlam.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Conan the Barbarian",
    "tmdbTitle": "Conan the Barbarian",
    "type": "movie",
    "tmdbId": 9387,
    "poster": "https://image.tmdb.org/t/p/w500/qw2A587Ee61IwcSOLNFRhuOACZZ.jpg",
    "year": "1982",
    "runtime": "130m",
    "genre": "Adventure / Fantasy / Action",
    "director": "John Milius",
    "cast": "Arnold Schwarzenegger, James Earl Jones, Sandahl Bergman, Ben Davidson, Cassandra Gava, Gerry Lopez",
    "synopsis": "A horde of rampaging warriors massacre the parents of young Conan and enslave the young child for years on The Wheel of Pain. As the sole survivor of the childhood massacre, Conan is released from slavery and taught the ancient arts of fighting. Transforming himself into a killing machine, Conan travels into the wilderness to seek vengeance on Thulsa Doom, the man responsible for killing his family. In the wilderness, Conan takes up with the thieves Valeria and Subotai. The group comes upon King Osric, who wants the trio of warriors to help rescue his daughter who has joined Doom in the hills.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Coneheads",
    "tmdbTitle": "Coneheads",
    "type": "movie",
    "tmdbId": 9612,
    "poster": "https://image.tmdb.org/t/p/w500/4eHnstayi28SCHv8ATcISFEv1Rl.jpg",
    "year": "1993",
    "runtime": "87m",
    "genre": "Comedy / Science Fiction",
    "rated": "PG",
    "director": "Steve Barron",
    "cast": "Dan Aykroyd, Jane Curtin, Michael McKean, Laraine Newman, Jason Alexander, Lisa Jane Persky",
    "synopsis": "A pair of aliens arrive on Earth to prepare for invasion, but crash instead. With enormous cone-shaped heads, robotlike walks and an appetite for toilet paper, aliens Beldar and Prymatt don't exactly blend in with the population of Paramus, N.J. But for some reason, everyone believes them when they say they're from France.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Confidence",
    "tmdbTitle": "Confidence",
    "type": "movie",
    "tmdbId": 10743,
    "poster": "https://image.tmdb.org/t/p/w500/yJzmAtY9DmhhjJwFnW0Zjlvz6yg.jpg",
    "year": "2003",
    "runtime": "97m",
    "genre": "Action / Comedy / Thriller / Crime / Mystery",
    "director": "James Foley",
    "cast": "Edward Burns, Rachel Weisz, Andy Garcia, Paul Giamatti, Morris Chestnut, Dustin Hoffman",
    "synopsis": "What Jake Vig doesn't know just might get him killed. A sharp and polished grifter, Jake has just swindled thousands of dollars from the unsuspecting Lionel Dolby with the help of his crew. It becomes clear that Lionel wasn't just any mark, he was an accountant for eccentric crime boss Winston King. Jake and his crew will have to stay one step ahead of both the criminals and the cops to finally settle their debt.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Conversation, The",
    "tmdbTitle": "The Conversation",
    "type": "movie",
    "tmdbId": 592,
    "poster": "https://image.tmdb.org/t/p/w500/dHqVBwcv1SGymOpUueRoKzcmdes.jpg",
    "year": "1974",
    "runtime": "115m",
    "genre": "Crime / Drama / Mystery",
    "director": "Francis Ford Coppola",
    "cast": "Gene Hackman, John Cazale, Allen Garfield, Frederic Forrest, Cindy Williams, Michael Higgins",
    "synopsis": "A paranoid, secretive surveillance expert has a crisis of conscience when he suspects that the couple he is spying on will be murdered.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "rated": "PG"
  },
  {
    "title": "Cougar Town - Complete First Season",
    "tmdbTitle": "Cougar Town",
    "type": "tv",
    "tmdbId": 18202,
    "poster": "https://image.tmdb.org/t/p/w500/oIRB1s2pXir3bIsJG5hGTTu9C3w.jpg",
    "year": "2009",
    "runtime": "30m",
    "genre": "Comedy",
    "director": "Bill Lawrence, Kevin Biegel",
    "cast": "Courteney Cox, Christa Miller, Busy Philipps, Dan Byrd, Josh Hopkins, Ian Gomez",
    "synopsis": "Jules Cobb is a mom in her forties facing the often humorous challenges, pitfalls and rewards of life's next chapter. Along for the journey is her son, her ex-husband, her husband/neighbor and her friends who together make up her dysfunctional, but supportive and caring extended family... even if they have a funny way of showing it sometimes.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Cougar Town - Season 2",
    "tmdbTitle": "Cougar Town",
    "type": "tv",
    "tmdbId": 18202,
    "season": 2,
    "poster": "https://image.tmdb.org/t/p/w500/sJYA4BKEf0jqscWQmEuIGuldHHe.jpg",
    "year": "2010",
    "runtime": "30m",
    "genre": "Comedy",
    "director": "Bill Lawrence",
    "cast": "Courteney Cox, Christa Miller, Busy Philipps, Dan Byrd, Josh Hopkins, Ian Gomez",
    "synopsis": "Jules Cobb is a mom in her forties facing the often humorous challenges, pitfalls and rewards of life's next chapter. Along for the journey is her son, her ex-husband, her husband/neighbor and her friends who together make up her dysfunctional, but supportive and caring extended family... even if they have a funny way of showing it sometimes.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Count of Monte Cristo, The",
    "type": "movie",
    "tmdbId": 11362,
    "poster": "https://image.tmdb.org/t/p/w500/ifMgDAUXVQLY4DeOu3VTTi55jSP.jpg",
    "year": "2002",
    "runtime": "131m",
    "genre": "Adventure / Drama / History / Action",
    "director": "Kevin Reynolds",
    "cast": "Jim Caviezel, Guy Pearce, Richard Harris, James Frain, Dagmara Dominczyk, Michael Wincott",
    "synopsis": "Young sailor Edmond Dantès is wrongfully imprisoned, escapes, finds treasure, and reinvents himself as the wealthy Count of Monte Cristo to exact revenge on those who betrayed him.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "The Count of Monte Cristo"
  },
  {
    "title": "Couples Retreat",
    "tmdbTitle": "Couples Retreat",
    "type": "movie",
    "tmdbId": 19899,
    "poster": "https://image.tmdb.org/t/p/w500/igXVSRZsNX3TZsKrQqSyEJvzHRF.jpg",
    "year": "2009",
    "runtime": "113m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Peter Billingsley",
    "cast": "Vince Vaughn, Jason Bateman, Jon Favreau, Faizon Love, Kristin Davis, Malin Akerman",
    "synopsis": "Four couples, all friends, descend on a tropical island resort. Though one husband and wife are there to work on their marriage, the others just want to enjoy some fun in the sun. They soon find, however, that paradise comes at a price: Participation in couples therapy sessions is mandatory. What started out as a cut-rate vacation turns into an examination of the common problems many face.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Cowboys & Aliens",
    "tmdbTitle": "Cowboys & Aliens",
    "type": "movie",
    "tmdbId": 49849,
    "poster": "https://image.tmdb.org/t/p/w500/9uZsGCP4rvOHVGCpMpYq5gNCuNI.jpg",
    "year": "2011",
    "runtime": "119m",
    "genre": "Action / Science Fiction / Thriller / Western",
    "director": "Jon Favreau",
    "cast": "Daniel Craig, Harrison Ford, Olivia Wilde, Sam Rockwell, Adam Beach, Paul Dano",
    "synopsis": "A stranger stumbles into the desert town of Absolution with no memory of his past and a futuristic shackle around his wrist. With the help of mysterious beauty Ella and the iron-fisted Colonel Dolarhyde, he finds himself leading an unlikely posse of cowboys, outlaws, and Apache warriors against a common enemy from beyond this world in an epic showdown for survival.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Craft, The",
    "tmdbTitle": "The Craft",
    "type": "movie",
    "tmdbId": 9100,
    "poster": "https://image.tmdb.org/t/p/w500/8bW2RdRkloYtEPhbQZN4wcdmJP4.jpg",
    "year": "1996",
    "runtime": "101m",
    "genre": "Horror / Drama / Fantasy",
    "rated": "R",
    "director": "Andrew Fleming",
    "cast": "Robin Tunney, Fairuza Balk, Neve Campbell, Rachel True, Skeet Ulrich, Christine Taylor",
    "synopsis": "A Catholic school newcomer falls in with a clique of teen witches who wield their powers against all who dare to cross them -- be they teachers, rivals or meddlesome parents.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Crank",
    "tmdbTitle": "Crank",
    "type": "movie",
    "tmdbId": 1948,
    "poster": "https://image.tmdb.org/t/p/w500/rsKmhnvzJezjwC1Ud2Hh37oNpdQ.jpg",
    "year": "2006",
    "runtime": "88m",
    "genre": "Action / Thriller / Crime",
    "director": "Brian Taylor, Mark Neveldine",
    "cast": "Jason Statham, Amy Smart, Jose Pablo Cantillo, Efren Ramirez, Dwight Yoakam, Carlos Sanz",
    "synopsis": "Chev Chelios, a hit man wanting to go straight, lets his latest target slip away. Then he awakes the next morning to a phone call that informs him he has been poisoned and has only an hour to live unless he keeps adrenaline coursing through his body while he searches for an antidote.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Crank: High Voltage",
    "tmdbTitle": "Crank: High Voltage",
    "type": "movie",
    "tmdbId": 15092,
    "poster": "https://image.tmdb.org/t/p/w500/tzTC4EEvF0OPL63frEiogxL2T8M.jpg",
    "year": "2009",
    "runtime": "96m",
    "genre": "Action / Thriller / Crime",
    "rated": "R",
    "director": "Mark Neveldine, Brian Taylor",
    "cast": "Jason Statham, Amy Smart, Dwight Yoakam, Efren Ramirez, Julanne Chidi Hill, Jose Pablo Cantillo",
    "synopsis": "Chelios faces a Chinese mobster who has stolen his nearly indestructible heart and replaced it with a battery-powered ticker that requires regular jolts of electricity to keep working.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Crazy Rich Asians",
    "tmdbTitle": "Crazy Rich Asians",
    "type": "movie",
    "tmdbId": 455207,
    "poster": "https://image.tmdb.org/t/p/w500/1XxL4LJ5WHdrcYcihEZUCgNCpAW.jpg",
    "year": "2018",
    "runtime": "121m",
    "genre": "Comedy / Romance / Rom-Com",
    "rated": "PG-13",
    "director": "Jon M. Chu",
    "cast": "Constance Wu, Henry Golding, Michelle Yeoh, Gemma Chan, Lisa Lu, Awkwafina",
    "synopsis": "An American-born Chinese economics professor accompanies her boyfriend to Singapore for his best friend's wedding, only to get thrust into the lives of Asia's rich and famous.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Crazy, Stupid, Love.",
    "tmdbTitle": "Crazy, Stupid, Love.",
    "type": "movie",
    "tmdbId": 50646,
    "poster": "https://image.tmdb.org/t/p/w500/p4RafgAPk558muOjnBMHhMArjS2.jpg",
    "year": "2011",
    "runtime": "118m",
    "genre": "Rom-Com / Comedy / Drama / Romance",
    "director": "Glenn Ficarra, John Requa",
    "cast": "Steve Carell, Ryan Gosling, Julianne Moore, Emma Stone, Lio Tipton, Jonah Bobo",
    "synopsis": "Cal Weaver is living the American dream. He has a good job, a beautiful house, great children and a beautiful wife, named Emily. Cal's seemingly perfect life unravels, however, when he learns that Emily has been unfaithful and wants a divorce. Over 40 and suddenly single, Cal is adrift in the fickle world of dating. Enter, Jacob Palmer, a self-styled player who takes Cal under his wing and teaches him how to be a hit with the ladies.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Creed",
    "tmdbTitle": "Creed",
    "type": "movie",
    "tmdbId": 312221,
    "poster": "https://image.tmdb.org/t/p/w500/1BfTsk5VWuw8FCocAhCyqnRbEzq.jpg",
    "year": "2015",
    "runtime": "133m",
    "genre": "Drama",
    "director": "Ryan Coogler",
    "cast": "Michael B. Jordan, Sylvester Stallone, Tessa Thompson, Phylicia Rashād, Andre Ward, Tony Bellew",
    "synopsis": "The former World Heavyweight Champion Rocky Balboa serves as a trainer and mentor to Adonis Johnson, the son of his late friend and former rival Apollo Creed.",
    "physical": [
      "Blu-ray",
      "4K UHD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Creed II",
    "tmdbTitle": "Creed II",
    "type": "movie",
    "tmdbId": 480530,
    "poster": "https://image.tmdb.org/t/p/w500/v3QyboWRoA4O9RbcsqH8tJMe8EB.jpg",
    "year": "2018",
    "runtime": "130m",
    "genre": "Drama / Action",
    "director": "Steven Caple Jr.",
    "cast": "Michael B. Jordan, Sylvester Stallone, Tessa Thompson, Wood Harris, Russell Hornsby, Phylicia Rashād",
    "synopsis": "Between personal obligations and training for his next big fight against an opponent with ties to his family's past, Adonis Creed is up against the challenge of his life.",
    "physical": [
      "Blu-ray",
      "4K UHD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Creed III",
    "tmdbTitle": "Creed III",
    "type": "movie",
    "tmdbId": 677179,
    "poster": "https://image.tmdb.org/t/p/w500/cvsXj3I9Q2iyyIo95AecSd1tad7.jpg",
    "year": "2023",
    "runtime": "116m",
    "genre": "Drama / Action",
    "director": "Michael B. Jordan",
    "cast": "Michael B. Jordan, Tessa Thompson, Jonathan Majors, Phylicia Rashād, Mila Davis-Kent, Wood Harris",
    "synopsis": "After dominating the boxing world, Adonis Creed has thrived in his career and family life. When a childhood friend and former boxing prodigy, Damian Anderson, resurfaces after serving a long sentence in prison, he is eager to prove that he deserves his shot in the ring. The face-off between former friends is more than just a fight. To settle the score, Adonis must put his future on the line to battle Damian — a fighter with nothing to lose.",
    "physical": [
      "Blu-ray",
      "4K UHD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Cross My Heart",
    "tmdbTitle": "Cross My Heart",
    "type": "movie",
    "tmdbId": 57738,
    "poster": "https://image.tmdb.org/t/p/w500/uxLHTkClfhUaKJvOlgjQTBF57pX.jpg",
    "year": "1987",
    "runtime": "90m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Armyan Bernstein",
    "cast": "Annette O'Toole, Martin Short, Paul Reiser, Joanna Kerns, Jessica Puscas, Lee Arenberg",
    "synopsis": "A man and a woman go out on a \"big\" third date. He's ashamed to admit he just lost his job, and she's afraid he'll run away if he finds out that she has a kid. Small lies lead to bigger ones and the night gets crazy very soon.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "D1: The Mighty Ducks",
    "tmdbTitle": "The Mighty Ducks",
    "type": "movie",
    "tmdbId": 10414,
    "poster": "https://image.tmdb.org/t/p/w500/zxaCHxKDFNi6frh1Q0dj19L216o.jpg",
    "year": "1992",
    "runtime": "101m",
    "genre": "Comedy / Drama / Family",
    "director": "Stephen Herek",
    "cast": "Emilio Estevez, Joss Ackland, Lane Smith, Heidi Kling, Josef Sommer, Joshua Jackson",
    "synopsis": "After reckless young lawyer Gordon Bombay gets arrested for drunk driving, he must coach a kids hockey team for his community service. Gordon has experience on the ice, but isn't eager to return to hockey, a point hit home by his tense dealings with his own former coach, Jack Reilly. The reluctant Gordon eventually grows to appreciate his team, which includes promising young Charlie Conway, and leads them to take on Reilly's tough players.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG"
  },
  {
    "title": "D2: The Mighty Ducks",
    "tmdbTitle": "D2: The Mighty Ducks",
    "type": "movie",
    "tmdbId": 11164,
    "poster": "https://image.tmdb.org/t/p/w500/veGW1N6QUglP4osDdOUI6CZCcBI.jpg",
    "year": "1994",
    "runtime": "106m",
    "genre": "Comedy / Action / Family / Drama",
    "director": "Sam Weisman",
    "cast": "Emilio Estevez, Kathryn Erbe, Michael Tucker, Jan Rubeš, Carsten Nørgaard, Joshua Jackson",
    "synopsis": "After Gordon Bombay's hockey comeback is cut short he is named coach of Team USA Hockey for the Junior Goodwill Games. Bombay reunites the Mighty Ducks and introduces a few new players, however, he finds himself distracted by his newfound fame and must regather if the Ducks are to defeat tournament favourites Iceland.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG"
  },
  {
    "title": "D3: The Mighty Ducks",
    "tmdbTitle": "D3: The Mighty Ducks",
    "type": "movie",
    "tmdbId": 10680,
    "poster": "https://image.tmdb.org/t/p/w500/wltMr1loUKSCaEV4EDgh21eCRI3.jpg",
    "year": "1996",
    "runtime": "104m",
    "genre": "Comedy / Action / Family / Drama",
    "director": "Rob Lieberman",
    "cast": "Emilio Estevez, Jeffrey Nordling, David Selby, Heidi Kling, Joshua Jackson, Joss Ackland",
    "synopsis": "The Ducks are offered scholarships at Eden Hall Academy but struggle with their new coach's methods and come under pressure from the board to retain their scholarships before their big game against the Varsity team.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG"
  },
  {
    "title": "Da Vinci Code, The",
    "tmdbTitle": "The Da Vinci Code",
    "type": "movie",
    "tmdbId": 591,
    "poster": "https://image.tmdb.org/t/p/w500/9ejKfNk0LBhSI9AahH4f9NJNZNM.jpg",
    "year": "2006",
    "runtime": "149m",
    "genre": "Thriller / Mystery",
    "director": "Ron Howard",
    "cast": "Tom Hanks, Audrey Tautou, Ian McKellen, Jean Reno, Paul Bettany, Alfred Molina",
    "synopsis": "A murder in Paris’ Louvre Museum and cryptic clues in some of Leonardo da Vinci’s most famous paintings lead to the discovery of a religious mystery. For 2,000 years a secret society closely guards information that — should it come to light — could rock the very foundations of Christianity.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Dangerous Minds",
    "type": "movie",
    "tmdbId": 9909,
    "poster": "https://image.tmdb.org/t/p/w500/yWHWC8fJRp2kLgiFrEa8o3krOH9.jpg",
    "year": "1995",
    "runtime": "99m",
    "genre": "Drama",
    "director": "John N. Smith",
    "cast": "Michelle Pfeiffer, George Dzundza, Courtney B. Vance, Robin Bartlett, Beatrice Winde, John Neville",
    "synopsis": "Former Marine Louanne Johnson lands a gig teaching in a pilot program for bright but underachieving teens at a notorious inner-city high school. After having a terrible first day, she decides she must throw decorum to the wind. When Johnson returns to the classroom, she does so armed with a no-nonsense attitude informed by her military training and a fearless determination to better the lives of her students -- no matter what the cost.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Dangerous Minds"
  },
  {
    "title": "Daredevil",
    "tmdbTitle": "Daredevil",
    "type": "movie",
    "tmdbId": 9480,
    "poster": "https://image.tmdb.org/t/p/w500/oCDBwSkntYamuw8VJIxMRCtDBmi.jpg",
    "year": "2003",
    "runtime": "103m",
    "genre": "Fantasy / Action",
    "director": "Mark Steven Johnson",
    "cast": "Ben Affleck, Jennifer Garner, Colin Farrell, Michael Clarke Duncan, Jon Favreau, Scott Terra",
    "synopsis": "A man blinded in a childhood accident fights crime using his superhumanly-elevated remaining senses.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Daredevil: Director's Cut",
    "type": "movie",
    "tmdbId": 1747497,
    "poster": "https://image.tmdb.org/t/p/w500/zSzxZVxkr0tdKkEoYAkPJOh7eOz.jpg",
    "year": "2004",
    "runtime": "15m",
    "genre": "Documentary",
    "director": "",
    "cast": "Avi Arad, Gary Foster, Mark Steven Johnson",
    "synopsis": "This documentary examines the longer Director's Cut edition and the editing of the film. We hear comments from Avi Arad, Gary Foster, Mark Steven Johnson about the choices made to pare down the film for theatrical release and other changes made for the director's cut as well as ratings issues.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "NR",
    "tmdbTitle": "Giving the Devil His Due: The Making of the 'Daredevil' Director's Cut"
  },
  {
    "title": "Dark City",
    "type": "movie",
    "tmdbId": 2666,
    "poster": "https://image.tmdb.org/t/p/w500/tNPEGju4DpTdbhBphNmZoEi9Bd3.jpg",
    "year": "1998",
    "runtime": "101m",
    "genre": "Mystery / Science Fiction",
    "director": "Alex Proyas",
    "cast": "Rufus Sewell, William Hurt, Kiefer Sutherland, Jennifer Connelly, Richard O'Brien, Ian Richardson",
    "synopsis": "A man struggles with memories of his past, including a wife he cannot remember, in a nightmarish world with no sun and run by beings with telekinetic powers who seek the souls of humans.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Dark City"
  },
  {
    "title": "Dark Knight Rises, The",
    "tmdbTitle": "The Dark Knight Rises",
    "type": "movie",
    "tmdbId": 49026,
    "poster": "https://image.tmdb.org/t/p/w500/hr0L2aueqlP2BYUblTTjmtn0hw4.jpg",
    "year": "2012",
    "runtime": "165m",
    "genre": "Action / Crime / Drama / Thriller",
    "director": "Christopher Nolan",
    "cast": "Christian Bale, Gary Oldman, Tom Hardy, Joseph Gordon-Levitt, Anne Hathaway, Marion Cotillard",
    "synopsis": "Following the death of District Attorney Harvey Dent, Batman assumes responsibility for Dent's crimes to protect the late attorney's reputation and is subsequently hunted by the Gotham City Police Department. Eight years later, Batman encounters the mysterious Selina Kyle and the villainous Bane, a new terrorist leader who overwhelms Gotham's finest. The Dark Knight resurfaces to protect a city that has branded him an enemy.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Dark Knight, The",
    "tmdbTitle": "The Dark Knight",
    "type": "movie",
    "tmdbId": 155,
    "poster": "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    "year": "2008",
    "runtime": "152m",
    "genre": "Action / Crime / Thriller",
    "director": "Christopher Nolan",
    "cast": "Christian Bale, Heath Ledger, Aaron Eckhart, Michael Caine, Maggie Gyllenhaal, Gary Oldman",
    "synopsis": "Batman raises the stakes in his war on crime. With the help of Lt. Jim Gordon and District Attorney Harvey Dent, Batman sets out to dismantle the remaining criminal organizations that plague the streets. The partnership proves to be effective, but they soon find themselves prey to a reign of chaos unleashed by a rising criminal mastermind known to the terrified citizens of Gotham as the Joker.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Dawn of the Planet of the Apes",
    "type": "movie",
    "tmdbId": 119450,
    "poster": "https://image.tmdb.org/t/p/w500/mSmAc9G25fhOHH45SLEeagR0qi7.jpg",
    "year": "2014",
    "runtime": "130m",
    "genre": "Science Fiction / Action / Drama / Thriller",
    "director": "Matt Reeves",
    "cast": "Andy Serkis, Jason Clarke, Toby Kebbell, Gary Oldman, Keri Russell, Kodi Smit-McPhee",
    "synopsis": "A group of scientists in San Francisco struggle to stay alive in the aftermath of a plague that is wiping out humanity, while Caesar tries to maintain dominance over his community of intelligent apes.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Dawn of the Planet of the Apes"
  },
  {
    "title": "Day After Tomorrow, The",
    "tmdbTitle": "The Day After Tomorrow",
    "type": "movie",
    "tmdbId": 435,
    "poster": "https://image.tmdb.org/t/p/w500/Wr4HeYQRvwVCxzOV5TmGE7UkXq.jpg",
    "year": "2004",
    "runtime": "124m",
    "genre": "Science Fiction / Thriller / Adventure",
    "director": "Roland Emmerich",
    "cast": "Dennis Quaid, Jake Gyllenhaal, Ian Holm, Emmy Rossum, Sela Ward, Dash Mihok",
    "synopsis": "After paleoclimatologist Jack Hall is largely ignored by UN officials when presenting his environmental concerns about the beginning of a new Ice Age, his research proves true when a superstorm develops, setting off catastrophic natural disasters throughout the world. Trying to get to his son, Sam, who is trapped in New York City with his friend Laura and others, Jack and his crew must travel to get to Sam before it's too late.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Daylight",
    "tmdbTitle": "Daylight",
    "type": "movie",
    "tmdbId": 11228,
    "poster": "https://image.tmdb.org/t/p/w500/bRWNxtm3q0QvIIM52uQqRIEvpl2.jpg",
    "year": "1996",
    "runtime": "115m",
    "genre": "Action / Adventure / Thriller",
    "director": "Rob Cohen",
    "cast": "Sylvester Stallone, Amy Brenneman, Viggo Mortensen, Stan Shaw, Barry Newman, Dan Hedaya",
    "synopsis": "A group of armed robbers fleeing the police head for the New Jersey Tunnel and run right into trucks transporting toxic waste. The spectacular explosion that follows results in both ends of the tunnel collapsing and the handful of people who survived the explosion are now in peril. Kit Latura is the only man with the skill and knowledge to lead the band of survivors out of the tunnel before the structure collapses.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Days of Thunder",
    "tmdbTitle": "Days of Thunder",
    "type": "movie",
    "tmdbId": 2119,
    "poster": "https://image.tmdb.org/t/p/w500/8UvcoeMJag8UWGF8sg7eYspzq0Q.jpg",
    "year": "1990",
    "runtime": "107m",
    "genre": "Adventure / Action / Drama",
    "rated": "PG-13",
    "director": "Tony Scott",
    "cast": "Tom Cruise, Robert Duvall, Nicole Kidman, Randy Quaid, Cary Elwes, Michael Rooker",
    "synopsis": "Talented but unproven stock car driver Cole Trickle gets a break and with the guidance of veteran Harry Hogge turns heads on the track. The young hotshot develops a rivalry with a fellow racer that threatens his career when the two smash their cars. But with the help of his doctor, Cole just might overcome his injuries-- and his fear.",
    "physical": [],
    "digital": [
      "Fandango"
    ]
  },
  {
    "title": "Dead Man on Campus",
    "tmdbTitle": "Dead Man on Campus",
    "type": "movie",
    "tmdbId": 14557,
    "poster": "https://image.tmdb.org/t/p/w500/mTr7ARy7lj8ggvg6snLWDo3CnEu.jpg",
    "year": "1998",
    "runtime": "96m",
    "genre": "Comedy",
    "director": "Alan Cohn",
    "cast": "Tom Everett Scott, Mark-Paul Gosselaar, Poppy Montgomery, Lochlyn Munro, Randy Pearlstein, Corey Page",
    "synopsis": "Two college roommates venture out to identify a fellow student, who is most likely to commit suicide as it will help them pass the semester.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Deadpool",
    "tmdbTitle": "Deadpool",
    "type": "movie",
    "tmdbId": 293660,
    "poster": "https://image.tmdb.org/t/p/w500/3E53WEZJqP6aM84D8CckXx4pIHw.jpg",
    "year": "2016",
    "runtime": "108m",
    "genre": "Action / Adventure / Comedy",
    "director": "Tim Miller",
    "cast": "Ryan Reynolds, Morena Baccarin, Ed Skrein, T.J. Miller, Gina Carano, Leslie Uggams",
    "synopsis": "The origin story of former Special Forces operative turned mercenary Wade Wilson, who, after being subjected to a rogue experiment that leaves him with accelerated healing powers, adopts the alter ego Deadpool. Armed with his new abilities and a dark, twisted sense of humor, Deadpool hunts down the man who nearly destroyed his life.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Dear Santa",
    "tmdbTitle": "Dear Santa",
    "type": "movie",
    "tmdbId": 1097870,
    "poster": "https://image.tmdb.org/t/p/w500/fRbDHbGBXg6kwQYr3CRYeKPJW5q.jpg",
    "year": "2024",
    "runtime": "108m",
    "genre": "Comedy / Fantasy",
    "director": "Bobby Farrelly",
    "cast": "Jack Black, Robert Timothy Smith, Keegan-Michael Key, Brianne Howey, Hayes MacArthur, P.J. Byrne",
    "synopsis": "Likeable 6th grader Liam writes to Santa asking him to prove that he's real. But Liam is dyslexic and accidentally sends his letter to Satan instead, who shows up at Liam's house, excited to have his first fanboy letter and wanting a little of Liam's soul.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "categories": [
      "christmas"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Death Becomes Her",
    "tmdbTitle": "Death Becomes Her",
    "type": "movie",
    "tmdbId": 9374,
    "poster": "https://image.tmdb.org/t/p/w500/kkWxyyyWFK5KNk9WVwQuGEC9H9H.jpg",
    "year": "1992",
    "runtime": "104m",
    "genre": "Comedy / Fantasy / Horror",
    "director": "Robert Zemeckis",
    "cast": "Meryl Streep, Goldie Hawn, Bruce Willis, Isabella Rossellini, Ian Ogilvy, Adam Storke",
    "synopsis": "Madeline is married to Ernest, who was once her arch-rival Helen's fiancé. After recovering from a mental breakdown, Helen vows to kill Madeline and steal back Ernest. Unfortunately for everyone, the introduction of a magic potion causes things to be a great deal more complicated than a mere murder plot.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Death Race",
    "tmdbTitle": "Death Race",
    "type": "movie",
    "tmdbId": 10483,
    "poster": "https://image.tmdb.org/t/p/w500/5A79GeOb3uChQ0l0ZDjDyODKQp3.jpg",
    "year": "2008",
    "runtime": "105m",
    "genre": "Action / Thriller / Science Fiction",
    "director": "Paul W. S. Anderson",
    "cast": "Jason Statham, Joan Allen, Ian McShane, Tyrese Gibson, Natalie Martinez, Max Ryan",
    "synopsis": "Terminal Island, New York: 2020. Overcrowding in the US penal system has reached a breaking point. Prisons have been turned over to a monolithic Weyland Corporation, which sees jails full of thugs as an opportunity for televised sport. Adrenalized inmates, a global audience hungry for violence and a spectacular, enclosed arena come together to form the 'Death Race', the biggest, most brutal event.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "R"
  },
  {
    "title": "Death Race 2",
    "tmdbTitle": "Death Race 2",
    "type": "movie",
    "tmdbId": 51620,
    "poster": "https://image.tmdb.org/t/p/w500/80mBFNVvak2bA9TJN1MD0yM7Lfi.jpg",
    "year": "2010",
    "runtime": "100m",
    "genre": "Action / Thriller / Science Fiction",
    "director": "Roel Reiné",
    "cast": "Luke Goss, Lauren Cohan, Sean Bean, Danny Trejo, Ving Rhames, Tanit Phoenix",
    "synopsis": "In the world's most dangerous prison, a new game is born: Death Race. The rules of this adrenaline-fueled blood sport are simple, drive or die. When repentant convict Carl Lucas discovers there's a price on his head, his only hope is to survive a twisted race against an army of hardened criminals and tricked-out cars.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Death Race 2000",
    "type": "movie",
    "tmdbId": 13282,
    "poster": "https://image.tmdb.org/t/p/w500/kwM8kkNGtv62gfPWVhD6qFxjDzg.jpg",
    "year": "1975",
    "runtime": "80m",
    "genre": "Action / Science Fiction / Comedy",
    "director": "Paul Bartel",
    "cast": "David Carradine, Simone Griffeth, Sylvester Stallone, Mary Woronov, Roberta Collins, Martin Kove",
    "synopsis": "In a boorish future, the government sponsors a popular, but bloody, cross-country race in which points are scored by mowing down pedestrians. Five teams, each comprised of a male and female, compete using cars equipped with deadly weapons. Frankenstein, the mysterious returning champion, has become America's hero, but this time he has a passenger from the underground resistance.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Death Race 2000"
  },
  {
    "title": "Death Race 2050",
    "tmdbTitle": "Death Race 2050",
    "type": "movie",
    "tmdbId": 401544,
    "poster": "https://image.tmdb.org/t/p/w500/5mI8yqZZBlZpvd0aT5YXbR8oEvT.jpg",
    "year": "2017",
    "runtime": "93m",
    "genre": "Action / Comedy / Science Fiction",
    "director": "G.J. Echternkamp",
    "cast": "Manu Bennett, Malcolm McDowell, Marci Miller, Burt Grinstead, Folake Olowofoyeku, Anessa Ramsey",
    "synopsis": "The year 2050 the planet has become overpopulated, to help control population the government develops a race. The Death Race. Annually competitors race across the country scoring points for killing people with their vehicles.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Death to Smoochy",
    "type": "movie",
    "tmdbId": 9275,
    "poster": "https://image.tmdb.org/t/p/w500/wrwwuNLITsA5N5cVnA3ftvHFqHj.jpg",
    "year": "2002",
    "runtime": "109m",
    "genre": "Comedy / Crime / Drama / Thriller",
    "director": "Danny DeVito",
    "cast": "Robin Williams, Edward Norton, Catherine Keener, Danny DeVito, Jon Stewart, Pam Ferris",
    "synopsis": "Tells the story of Rainbow Randolph, the corrupt, costumed star of a popular children's TV show, who is fired over a bribery scandal and replaced by squeaky-clean Smoochy, a puffy fuchsia rhinoceros. As Smoochy catapults to fame - scoring hit ratings and the affections of a network executive - Randolph makes the unsuspecting rhino the target of his numerous outrageous attempts to exact revenge and reclaim his status as America's sweetheart.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Death to Smoochy"
  },
  {
    "title": "Deck the Halls",
    "tmdbTitle": "Deck the Halls",
    "type": "movie",
    "tmdbId": 9969,
    "poster": "https://image.tmdb.org/t/p/w500/smJDzhYGhl6j9OrucsB7IkMNy82.jpg",
    "year": "2006",
    "runtime": "93m",
    "genre": "Comedy / Family",
    "director": "John Whitesell",
    "cast": "Danny DeVito, Matthew Broderick, Kristin Davis, Kristin Chenoweth, Alia Shawkat, Fred Armisen",
    "synopsis": "Determined to unseat Steve Finch's reign as the town's holiday season king, Buddy Hall plasters his house with so many decorative lights that it'll be visible from space! When their wives bond, and their kids follow suit, the two men only escalate their rivalry - and their decorating.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "christmas"
    ],
    "rated": "PG"
  },
  {
    "title": "Definitely, Maybe",
    "tmdbTitle": "Definitely, Maybe",
    "type": "movie",
    "tmdbId": 8390,
    "poster": "https://image.tmdb.org/t/p/w500/4FuN9nBJ7ttO4BUopJCpT6B0yhH.jpg",
    "year": "2008",
    "runtime": "112m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Adam Brooks",
    "cast": "Ryan Reynolds, Abigail Breslin, Elizabeth Banks, Isla Fisher, Rachel Weisz, Kevin Kline",
    "synopsis": "When Will decides to tell his daughter the story of how he met her mother, he discovers that a second look at the past might also give him a second chance at the future.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Demolition Man",
    "type": "movie",
    "tmdbId": 9739,
    "poster": "https://image.tmdb.org/t/p/w500/dq6AmlVFo92PRuoLCcIyFdoRuxf.jpg",
    "year": "1993",
    "runtime": "115m",
    "genre": "Crime / Action / Science Fiction",
    "director": "Marco Brambilla",
    "cast": "Sylvester Stallone, Wesley Snipes, Sandra Bullock, Nigel Hawthorne, Benjamin Bratt, Rob Schneider",
    "synopsis": "In 1996, brash L.A. detective John Spartan and maniac killer Simon Phoenix are both sentenced to decades in a cryogenic prison as punishment for a rescue mission gone wrong. When Phoenix escapes 36 years later to wreak havoc on the future, Spartan is awakened to capture his nemesis the old-fashioned way.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R",
    "tmdbTitle": "Demolition Man"
  },
  {
    "title": "Den of Thieves",
    "type": "movie",
    "tmdbId": 449443,
    "poster": "https://image.tmdb.org/t/p/w500/dAP5NpkrMMczir5dUPjRR6ywqgz.jpg",
    "year": "2018",
    "runtime": "140m",
    "genre": "Crime / Thriller / Action",
    "director": "Christian Gudegast",
    "cast": "Gerard Butler, Pablo Schreiber, O'Shea Jackson Jr., 50 Cent, Meadow Williams, Maurice Compte",
    "synopsis": "A gritty crime saga which follows the lives of an elite unit of the LA County Sheriff's Dept. and the state's most successful bank robbery crew as the outlaws plan a seemingly impossible heist on the Federal Reserve Bank.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Den of Thieves"
  },
  {
    "title": "Departed, The",
    "tmdbTitle": "The Departed",
    "type": "movie",
    "tmdbId": 1422,
    "poster": "https://image.tmdb.org/t/p/w500/nT97ifVT2J1yMQmeq20Qblg61T.jpg",
    "year": "2006",
    "runtime": "151m",
    "genre": "Drama / Thriller / Crime",
    "director": "Martin Scorsese",
    "cast": "Leonardo DiCaprio, Matt Damon, Jack Nicholson, Mark Wahlberg, Martin Sheen, Ray Winstone",
    "synopsis": "To take down South Boston's Irish Mafia, the police send in one of their own to infiltrate the underworld, not realizing the syndicate has done likewise. While an undercover cop curries favor with the mob kingpin, a career criminal rises through the police ranks. But both sides soon discover there's a mole among them.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Derailed",
    "tmdbTitle": "Derailed",
    "type": "movie",
    "tmdbId": 8999,
    "poster": "https://image.tmdb.org/t/p/w500/bcCoOkwEBHUS5Y7Rm1u1oTLUHdb.jpg",
    "year": "2005",
    "runtime": "108m",
    "genre": "Drama / Thriller",
    "director": "Mikael Håfström",
    "cast": "Clive Owen, Jennifer Aniston, Vincent Cassel, Melissa George, Giancarlo Esposito, RZA",
    "synopsis": "When two married business executives having an affair are blackmailed by a violent criminal, they are forced to turn the tables on him to save their families.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Descendants",
    "type": "movie",
    "tmdbId": 277217,
    "poster": "https://image.tmdb.org/t/p/w500/65DkgHPSLVjgr6IYkpY9Aqqqid5.jpg",
    "year": "2015",
    "runtime": "112m",
    "genre": "Family / Adventure / Fantasy / TV Movie",
    "director": "Kenny Ortega",
    "cast": "Dove Cameron, Sofia Carson, Cameron Boyce, Booboo Stewart, Brenna D'Amico, Mitchell Hope",
    "synopsis": "A present-day idyllic kingdom where the benevolent teenage son of King Adam and Queen Belle offers a chance of redemption for the troublemaking offspring of Disney's classic villains: Cruella De Vil (Carlos), Maleficent (Mal), the Evil Queen (Evie) and Jafar (Jay).",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "G",
    "tmdbTitle": "Descendants"
  },
  {
    "title": "Descendants 2",
    "type": "movie",
    "tmdbId": 417320,
    "poster": "https://image.tmdb.org/t/p/w500/qoNlGfQmFZ37Gf5fRBaCTLlOZtx.jpg",
    "year": "2017",
    "runtime": "111m",
    "genre": "Family / Fantasy / TV Movie / Adventure",
    "director": "Kenny Ortega",
    "cast": "Dove Cameron, Sofia Carson, Cameron Boyce, Booboo Stewart, China Anne McClain, Brenna D'Amico",
    "synopsis": "When the pressure to be royal becomes too much for Mal, she returns to the Isle of the Lost where her archenemy Uma, Ursula's daughter, has taken her spot as self-proclaimed queen.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "G",
    "tmdbTitle": "Descendants 2"
  },
  {
    "title": "Descendants 3",
    "type": "movie",
    "tmdbId": 506574,
    "poster": "https://image.tmdb.org/t/p/w500/7IRy0iHdaS0JI3ng4ZYlk5gLSFn.jpg",
    "year": "2019",
    "runtime": "106m",
    "genre": "Family / TV Movie / Adventure / Fantasy",
    "director": "Kenny Ortega",
    "cast": "Dove Cameron, Sofia Carson, Sarah Jeffery, Cameron Boyce, China Anne McClain, Booboo Stewart",
    "synopsis": "The teenagers of Disney's most infamous villains return to the Isle of the Lost to recruit a new batch of villainous offspring to join them at Auradon Prep.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG",
    "tmdbTitle": "Descendants 3"
  },
  {
    "title": "Desperado",
    "tmdbTitle": "Desperado",
    "type": "movie",
    "tmdbId": 8068,
    "poster": "https://image.tmdb.org/t/p/w500/e3gwpBeXpvGZsxUya9zNym5QXrw.jpg",
    "year": "1995",
    "runtime": "104m",
    "genre": "Thriller / Action / Crime",
    "director": "Robert Rodriguez",
    "cast": "Antonio Banderas, Salma Hayek Pinault, Joaquim de Almeida, Steve Buscemi, Cheech Marin, Carlos Gómez",
    "synopsis": "El Mariachi plunges headfirst into the dark border underworld when he follows a trail of blood to the last of the infamous Mexican drug lords, Bucho, for an action-packed, bullet-riddled showdown. With the help of his friend and a beautiful bookstore owner, El Mariachi tracks Bucho, takes on his army of desperados, and leaves his own trail of blood.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Devil Wears Prada, The",
    "tmdbTitle": "The Devil Wears Prada",
    "type": "movie",
    "tmdbId": 350,
    "poster": "https://image.tmdb.org/t/p/w500/8912AsVuS7Sj915apArUFbv6F9L.jpg",
    "year": "2006",
    "runtime": "109m",
    "genre": "Drama / Comedy",
    "director": "David Frankel",
    "cast": "Meryl Streep, Anne Hathaway, Emily Blunt, Stanley Tucci, Simon Baker, Adrian Grenier",
    "synopsis": "A young woman from the Midwest gets more than she bargained for when she moves to New York to become a writer and ends up as the assistant to the tyrannical, larger-than-life editor-in-chief of a major fashion magazine.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Devil's Advocate, The",
    "type": "movie",
    "tmdbId": 1813,
    "poster": "https://image.tmdb.org/t/p/w500/5ZzBGpxy55OQzHxKVY11IpY6a0o.jpg",
    "year": "1997",
    "runtime": "144m",
    "genre": "Horror / Drama / Mystery",
    "director": "Taylor Hackford",
    "cast": "Keanu Reeves, Al Pacino, Charlize Theron, Jeffrey Jones, Judith Ivey, Connie Nielsen",
    "synopsis": "Aspiring Florida defense lawyer Kevin Lomax accepts a job at a New York law firm. With the stakes getting higher every case, Kevin quickly learns that his boss has something far more evil planned.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "The Devil's Advocate"
  },
  {
    "title": "Dexter - Season 1",
    "tmdbTitle": "Dexter",
    "type": "tv",
    "tmdbId": 1405,
    "poster": "https://image.tmdb.org/t/p/w500/q8dWfc4JwQuv3HayIZeO84jAXED.jpg",
    "year": "2006",
    "runtime": "60m",
    "genre": "Crime / Drama / Mystery",
    "director": "James Manos Jr.",
    "cast": "Michael C. Hall, Jennifer Carpenter, Geoff Pierson, David Zayas, James Remar, Aimee Garcia",
    "synopsis": "Dexter Morgan, a blood spatter pattern analyst for the Miami Metro Police also leads a secret life as a serial killer, hunting down criminals who have slipped through the cracks of justice.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "season": 1,
    "rated": "TV-MA"
  },
  {
    "title": "Dexter - Season 2",
    "tmdbTitle": "Dexter",
    "type": "tv",
    "tmdbId": 1405,
    "season": 2,
    "poster": "https://image.tmdb.org/t/p/w500/t8o6P0pTsnfgsUo6AXSuaiw9fgG.jpg",
    "year": "2007",
    "runtime": "60m",
    "genre": "Crime / Drama / Mystery",
    "director": "James Manos Jr.",
    "cast": "Michael C. Hall, Jennifer Carpenter, Geoff Pierson, David Zayas, James Remar, Aimee Garcia",
    "synopsis": "In season two, the bodies of Dexter's victims are uncovered and an investigation is launched in Dexter's own department to find the killer, dubbed the \"Bay Harbor Butcher.\" Debra struggles to recover, and Rita sends Dexter to Narcotics Anonymous meetings when she suspects that he has an addiction. Sergeant James Doakes, stalks Dexter, suspecting that he is connected with the \"Ice Truck Killer\" killings.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-MA"
  },
  {
    "title": "Dexter - Season 3",
    "tmdbTitle": "Dexter",
    "type": "tv",
    "tmdbId": 1405,
    "season": 3,
    "poster": "https://image.tmdb.org/t/p/w500/8zyoh0AtArOyTq0F2USckRGzZEU.jpg",
    "year": "2008",
    "runtime": "60m",
    "genre": "Crime / Drama / Mystery",
    "director": "James Manos Jr.",
    "cast": "Michael C. Hall, Jennifer Carpenter, Geoff Pierson, David Zayas, James Remar, Aimee Garcia",
    "synopsis": "After a runin with a man, Dexter initiates a friendship with his brother, Assistant District Attorney Miguel Prado. In the meantime, Rita discovers that she is pregnant, and Debra investigates the murders of a new serial killer, called \"The Skinner,\" hoping to gain a promotion to detective.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-MA"
  },
  {
    "title": "Dexter - Season 4",
    "tmdbTitle": "Dexter",
    "type": "tv",
    "tmdbId": 1405,
    "season": 4,
    "poster": "https://image.tmdb.org/t/p/w500/1Oh0QmXVTnyV9QqpDcEpvxtKYFw.jpg",
    "year": "2009",
    "runtime": "60m",
    "genre": "Crime / Drama / Mystery",
    "director": "James Manos Jr.",
    "cast": "Michael C. Hall, Jennifer Carpenter, Geoff Pierson, David Zayas, James Remar, Aimee Garcia",
    "synopsis": "Dexter as a father and husband struggles to figure out how to survive for years to come. He seeks to learn from Arthur Mitchell, a serial killer and family man, who has murdered for over thirty years without being discovered.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-MA"
  },
  {
    "title": "Dexter - Season 5",
    "tmdbTitle": "Dexter",
    "type": "tv",
    "tmdbId": 1405,
    "season": 5,
    "poster": "https://image.tmdb.org/t/p/w500/sKDHRvdaHfhiYzCFCXQoo1TuHhb.jpg",
    "year": "2010",
    "runtime": "60m",
    "genre": "Crime / Drama / Mystery",
    "director": "James Manos Jr.",
    "cast": "Michael C. Hall, Jennifer Carpenter, Geoff Pierson, David Zayas, James Remar, Aimee Garcia",
    "synopsis": "In season five, Dexter comes to terms with the aftermath of the Season 4 finale, stopping a group of serial rapists and avoiding a corrupt cop who learns his deadly secret.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-MA"
  },
  {
    "title": "Dexter - Season 6",
    "tmdbTitle": "Dexter",
    "type": "tv",
    "tmdbId": 1405,
    "season": 6,
    "poster": "https://image.tmdb.org/t/p/w500/yxylCqF28NttybWJvQtHztTdDKr.jpg",
    "year": "2011",
    "runtime": "60m",
    "genre": "Crime / Drama / Mystery",
    "director": "James Manos Jr.",
    "cast": "Michael C. Hall, Jennifer Carpenter, Geoff Pierson, David Zayas, James Remar, Aimee Garcia",
    "synopsis": "Season six follows Dexter's and Miami Metro's investigations into a string of bizarre ritualistic killings featuring overtly religious apocalyptic symbolism.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-MA"
  },
  {
    "title": "Dick Tracy",
    "tmdbTitle": "Dick Tracy",
    "type": "movie",
    "tmdbId": 8592,
    "poster": "https://image.tmdb.org/t/p/w500/sjeP4bpgsUvAGE8oFcICy2GaHxw.jpg",
    "year": "1990",
    "runtime": "105m",
    "genre": "Adventure / Comedy / Crime",
    "director": "Warren Beatty",
    "cast": "Warren Beatty, Al Pacino, Madonna, Dustin Hoffman, James Caan, Charlie Korsmo",
    "synopsis": "The comic strip detective finds his life vastly complicated when Breathless Mahoney makes advances towards him while he is trying to battle Big Boy Caprice's united mob.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG"
  },
  {
    "title": "Dickie Roberts: Former Child Star",
    "type": "movie",
    "tmdbId": 13778,
    "poster": "https://image.tmdb.org/t/p/w500/eyn1WbZmUUIXU8QoorKWJTQ1iLg.jpg",
    "year": "2003",
    "runtime": "98m",
    "genre": "Comedy",
    "director": "Sam Weisman",
    "cast": "David Spade, Mary McCormack, Jon Lovitz, Craig Bierko, Alyssa Milano, Rob Reiner",
    "synopsis": "TV child star of the '70s, Dickie Roberts is now 35 and parking cars. Craving to regain the spotlight, he auditions for a role of a normal guy, but the director quickly sees he is anything but normal. Desperate to win the part, Dickie hires a family to help him replay his childhood and assume the identity of an average, everyday loser.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "Dickie Roberts: Former Child Star",
    "rated": "PG-13"
  },
  {
    "title": "Die Hard",
    "type": "movie",
    "tmdbId": 562,
    "poster": "https://image.tmdb.org/t/p/w500/7Bjd8kfmDSOzpmhySpEhkUyK2oH.jpg",
    "year": "1988",
    "runtime": "132m",
    "genre": "Action / Thriller",
    "director": "John McTiernan",
    "cast": "Bruce Willis, Alan Rickman, Alexander Godunov, Bonnie Bedelia, Reginald VelJohnson, Paul Gleason",
    "synopsis": "High above the city of L.A. a team of terrorists has seized a building, taken hostages, and declared war. One man has manages to escape... An off-duty cop hiding somewhere inside. He's alone, tired... and the only chance anyone has got.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R",
    "tmdbTitle": "Die Hard"
  },
  {
    "title": "Die Hard 2",
    "type": "movie",
    "tmdbId": 1573,
    "poster": "https://image.tmdb.org/t/p/w500/ybki0UWO3OPhaM6MSniuKC7sy1R.jpg",
    "year": "1990",
    "runtime": "124m",
    "genre": "Action / Thriller",
    "director": "Renny Harlin",
    "cast": "Bruce Willis, Bonnie Bedelia, William Sadler, John Amos, Franco Nero, William Atherton",
    "synopsis": "One year after his heroics in Los Angeles, John McClane is an off-duty cop who is the wrong guy in the wrong place at the wrong time. On a snowy Christmas Eve, as he waits for his wife's plane to land at Washington Dulles International Airport, terrorists take over the air traffic control system in a plot to free a South American army general and drug smuggler being flown into the US to face drug charges. It's now up to McClane to take on the terrorists, while coping with an inept airport police chief, an uncooperative anti-terrorist squad, and the life of his wife and everyone else trapped in planes circling overhead.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R",
    "tmdbTitle": "Die Hard 2"
  },
  {
    "title": "Die Hard 4: Live Free or Die Hard",
    "type": "movie",
    "tmdbId": 1571,
    "poster": "https://image.tmdb.org/t/p/w500/31TT47YjBl7a7uvJ3ff1nrirXhP.jpg",
    "year": "2007",
    "runtime": "128m",
    "genre": "Action / Thriller",
    "director": "Len Wiseman",
    "cast": "Bruce Willis, Timothy Olyphant, Justin Long, Cliff Curtis, Mary Elizabeth Winstead, Jonathan Sadowski",
    "synopsis": "John McClane is back and badder than ever, and this time he calls on the services of a young hacker in his bid to stop a ring of Internet terrorists intent on taking control of America's computer infrastructure.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Live Free or Die Hard"
  },
  {
    "title": "Die Hard 5: A Good Day to Die Hard",
    "type": "movie",
    "tmdbId": 47964,
    "poster": "https://image.tmdb.org/t/p/w500/qJ0csDXAVFMsNn0cRcjy6W6PxAK.jpg",
    "year": "2013",
    "runtime": "98m",
    "genre": "Action / Thriller",
    "director": "John Moore",
    "cast": "Bruce Willis, Jai Courtney, Sebastian Koch, Yuliya Snigir, Radivoje Bukvić, Cole Hauser",
    "synopsis": "Iconoclastic, take-no-prisoners cop John McClane, finds himself for the first time on foreign soil after traveling to Moscow to help his wayward son Jack - unaware that Jack is really a highly-trained CIA operative out to stop a nuclear weapons heist. With the Russian underworld in pursuit, and battling a countdown to war, the two McClanes discover that their opposing methods make them unstoppable heroes.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R",
    "tmdbTitle": "A Good Day to Die Hard"
  },
  {
    "title": "Die Hard with a Vengeance",
    "type": "movie",
    "tmdbId": 1572,
    "poster": "https://image.tmdb.org/t/p/w500/buqmCdFQEWwEpL3agGgg2GVjN2d.jpg",
    "year": "1995",
    "runtime": "128m",
    "genre": "Action / Thriller",
    "director": "John McTiernan",
    "cast": "Bruce Willis, Jeremy Irons, Samuel L. Jackson, Larry Bryggman, Graham Greene, Anthony Peck",
    "synopsis": "New York detective John McClane is back and kicking bad-guy butt in the third installment of this action-packed series, which finds him teaming with civilian Zeus Carver to prevent the loss of innocent lives. McClane thought he'd seen it all, until a genius named Simon engages McClane, his new \"partner\" -- and his beloved city -- in a deadly game that demands their concentration.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R",
    "tmdbTitle": "Die Hard: With a Vengeance"
  },
  {
    "title": "Dirty Dancing",
    "type": "movie",
    "tmdbId": 88,
    "poster": "https://image.tmdb.org/t/p/w500/9Jw6jys7q9gjzVX5zm1z0gC8gY9.jpg",
    "year": "1987",
    "runtime": "100m",
    "genre": "Drama / Music / Romance",
    "director": "Emile Ardolino",
    "cast": "Jennifer Grey, Patrick Swayze, Jerry Orbach, Cynthia Rhodes, Jack Weston, Jane Brucker",
    "synopsis": "Expecting the usual tedium that accompanies a summer in the Catskills with her family, 17-year-old Frances 'Baby' Houseman is surprised to find herself stepping into the shoes of a professional hoofer—and unexpectedly falling in love.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "Dirty Dancing"
  },
  {
    "title": "Dirty Grandpa",
    "tmdbTitle": "Dirty Grandpa",
    "type": "movie",
    "tmdbId": 291870,
    "poster": "https://image.tmdb.org/t/p/w500/k0Lz1TfSlbcQthQKYGwE7blDfwN.jpg",
    "year": "2016",
    "runtime": "102m",
    "genre": "Comedy",
    "rated": "R",
    "director": "Dan Mazer",
    "cast": "Robert De Niro, Zac Efron, Aubrey Plaza, Zoey Deutch, Julianne Hough, Dermot Mulroney",
    "synopsis": "Jason Kelly is one week away from marrying his boss's uber-controlling daughter, putting him on the fast track for a partnership at the law firm. However, when the straight-laced Jason is tricked into driving his foul-mouthed grandfather, Dick, to Daytona for spring break, his pending nuptials are suddenly in jeopardy. Between riotous frat parties, bar fights, and an epic night of karaoke, Dick is on a quest to live his life to the fullest and bring Jason along for the ride.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Dirty Work",
    "tmdbTitle": "Dirty Work",
    "type": "movie",
    "tmdbId": 14577,
    "poster": "https://image.tmdb.org/t/p/w500/r6OcS6TQCHal2wHooJhHWSlFzfd.jpg",
    "year": "1998",
    "runtime": "82m",
    "genre": "Comedy",
    "director": "Bob Saget",
    "cast": "Norm Macdonald, Artie Lange, Jack Warden, Traylor Howard, Christopher McDonald, Chevy Chase",
    "synopsis": "Unemployed and recently dumped, Mitch and his buddy Sam start a revenge-for-hire business to raise the $50,000 that Sam's father needs to get a heart transplant.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Divergent Saga: Allegiant",
    "type": "movie",
    "tmdbId": 262504,
    "poster": "https://image.tmdb.org/t/p/w500/faq9JlF8znUGQ5p3En1W61Fi5p0.jpg",
    "year": "2016",
    "runtime": "120m",
    "genre": "Adventure / Science Fiction / Action / Mystery",
    "director": "Robert Schwentke",
    "cast": "Shailene Woodley, Theo James, Miles Teller, Zoë Kravitz, Naomi Watts, Jeff Daniels",
    "synopsis": "Beatrice Prior and Tobias Eaton venture into the world outside of the fence and are taken into protective custody by a mysterious agency known as the Bureau of Genetic Welfare.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Allegiant"
  },
  {
    "title": "Divergent Saga: Divergent",
    "type": "movie",
    "tmdbId": 157350,
    "poster": "https://image.tmdb.org/t/p/w500/aNh4Q3iuPKDMPi2SL7GgOpiLukX.jpg",
    "year": "2014",
    "runtime": "140m",
    "genre": "Action / Adventure / Science Fiction",
    "director": "Neil Burger",
    "cast": "Shailene Woodley, Theo James, Ashley Judd, Jai Courtney, Ray Stevenson, Zoë Kravitz",
    "synopsis": "In a world divided into factions based on personality types, Tris learns that she's been classified as Divergent and won't fit in. When she discovers a plot to destroy Divergents, Tris and the mysterious Four must find out what makes Divergents dangerous before it's too late.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Divergent"
  },
  {
    "title": "Divergent Saga: Insurgent",
    "type": "movie",
    "tmdbId": 262500,
    "poster": "https://image.tmdb.org/t/p/w500/dP5Fb6YRfzmCQtRbHOr2kO7tJW9.jpg",
    "year": "2015",
    "runtime": "119m",
    "genre": "Action / Science Fiction / Thriller",
    "director": "Robert Schwentke",
    "cast": "Shailene Woodley, Theo James, Miles Teller, Kate Winslet, Ansel Elgort, Zoë Kravitz",
    "synopsis": "Beatrice Prior must confront her inner demons and continue her fight against a powerful alliance which threatens to tear her society apart.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Insurgent"
  },
  {
    "title": "Doc Hollywood",
    "tmdbTitle": "Doc Hollywood",
    "type": "movie",
    "tmdbId": 11821,
    "poster": "https://image.tmdb.org/t/p/w500/36yGVgFWg7PvDdZ10Csg1uHpcZd.jpg",
    "year": "1991",
    "runtime": "104m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Michael Caton-Jones",
    "cast": "Michael J. Fox, Julie Warner, Barnard Hughes, Woody Harrelson, David Ogden Stiers, Frances Sternhagen",
    "synopsis": "After leaving Washington D.C. hospital, plastic surgeon Ben Stone heads for California, where a lucrative practice in Beverly Hills awaits. After a car accident, he's sentenced to perform as the community's general practitioner.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [],
    "rated": "PG-13"
  },
  {
    "title": "DodgeBall: A True Underdog Story",
    "tmdbTitle": "DodgeBall: A True Underdog Story",
    "type": "movie",
    "tmdbId": 9472,
    "poster": "https://image.tmdb.org/t/p/w500/r8KbNHkkwFXLjV1suGwm0Qjure5.jpg",
    "year": "2004",
    "runtime": "93m",
    "genre": "Comedy",
    "director": "Rawson Marshall Thurber",
    "cast": "Vince Vaughn, Christine Taylor, Ben Stiller, Rip Torn, Justin Long, Stephen Root",
    "synopsis": "When megalomaniacal White Goodman, the owner of a trendy, high-end fitness center, makes a move to take over the struggling local gym run by happy-go-lucky Pete La Fleur, there's only one way for La Fleur to fight back: dodgeball. Aided by a dodgeball guru and Goodman's attorney, La Fleur and his rag-tag team of underdogs launch a knock-down, drag-out battle in which the winner takes all.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Dogma",
    "tmdbTitle": "Dogma",
    "type": "movie",
    "tmdbId": 1832,
    "poster": "https://image.tmdb.org/t/p/w500/oxhHl2YokTqcP44QK5tiTgjgLgk.jpg",
    "year": "1999",
    "runtime": "130m",
    "genre": "Fantasy / Comedy / Adventure",
    "director": "Kevin Smith",
    "cast": "Ben Affleck, Matt Damon, Linda Fiorentino, Salma Hayek Pinault, Jason Lee, Jason Mewes",
    "synopsis": "An abortion clinic worker with a special heritage is called upon to save the existence of humanity from being negated by two renegade angels trying to exploit a loophole and re-enter Heaven.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [],
    "rated": "R"
  },
  {
    "title": "Don't Say a Word",
    "type": "movie",
    "tmdbId": 12103,
    "poster": "https://image.tmdb.org/t/p/w500/mDawnZWQnePqQbiisEWZaY9e4UI.jpg",
    "year": "2001",
    "runtime": "113m",
    "genre": "Thriller / Mystery / Crime",
    "director": "Gary Fleder",
    "cast": "Michael Douglas, Sean Bean, Brittany Murphy, Skye McCole Bartusiak, Guy Torry, Jennifer Esposito",
    "synopsis": "When the daughter of a psychiatrist is kidnapped, he is horrified to discover that the abductors' demand is that he break through to a young woman, suffering from PTSD, who knows a secret six digit code number.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "Don't Say a Word",
    "rated": "R"
  },
  {
    "title": "Donnie Brasco",
    "tmdbTitle": "Donnie Brasco",
    "type": "movie",
    "tmdbId": 9366,
    "poster": "https://image.tmdb.org/t/p/w500/xtKLvpOfARi1XVm8u2FTdhY5Piq.jpg",
    "year": "1997",
    "runtime": "127m",
    "genre": "Crime / Drama / Thriller",
    "director": "Mike Newell",
    "cast": "Johnny Depp, Al Pacino, Michael Madsen, Bruno Kirby, James Russo, Anne Heche",
    "synopsis": "An FBI undercover agent infiltrates the mob and identifies more with the mafia life at the expense of his regular one.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Double Jeopardy",
    "tmdbTitle": "Double Jeopardy",
    "type": "movie",
    "tmdbId": 10398,
    "poster": "https://image.tmdb.org/t/p/w500/dPd9QvEeMQpgHO6iLB1LqALTZl.jpg",
    "year": "1999",
    "runtime": "105m",
    "genre": "Thriller / Crime / Mystery",
    "director": "Bruce Beresford",
    "cast": "Tommy Lee Jones, Ashley Judd, Benjamin Weir, Jay Brazeau, Bruce Greenwood, John Maclaren",
    "synopsis": "Libby Parsons, wrongly convicted of her husband Nick's murder, thinks he is still alive. She survives the long years in prison with two burning desires sustaining her -- finding her son and solving the mystery that destroyed her once-happy life. Standing between her and her quest, however, is her parole officer, Travis Lehman. Libby poses a challenge to the cynical officer, one that forces him to face up to his own failings while pitting him against his superior and law enforcement colleagues, as she plunges into a desperate fight for justice, survival, and revenge.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Down in the Valley",
    "tmdbTitle": "Down in the Valley",
    "type": "movie",
    "tmdbId": 7870,
    "poster": "https://image.tmdb.org/t/p/w500/qgyp48naq0W7j4NbOttFi91DlYW.jpg",
    "year": "2005",
    "runtime": "112m",
    "genre": "Drama / Romance / Thriller / Western",
    "director": "David Jacobson",
    "cast": "Edward Norton, Evan Rachel Wood, David Morse, Rory Culkin, Bruce Dern, John Diehl",
    "synopsis": "On a trip to the beach, a teenage girl named Tobe meets a charismatic stranger named Harlan, who dresses like a cowboy and claims to be a former ranch hand. The pair feel an instant attraction and begin a relationship, but her father, a lawman, is suspicious of her lover.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Draft Day",
    "tmdbTitle": "Draft Day",
    "type": "movie",
    "tmdbId": 200505,
    "poster": "https://image.tmdb.org/t/p/w500/bnl2ocjS1io4UCPhjoFuPKmJ9bf.jpg",
    "year": "2014",
    "runtime": "110m",
    "genre": "Drama",
    "rated": "PG-13",
    "director": "Ivan Reitman",
    "cast": "Kevin Costner, Jennifer Garner, Denis Leary, Chadwick Boseman, Frank Langella, Josh Pence",
    "synopsis": "At the NFL Draft, general manager Sonny Weaver has the opportunity to rebuild his team when he trades for the number one pick. He must decide what he's willing to sacrifice on a life-changing day for a few hundred young men with NFL dreams.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Dreamgirls",
    "tmdbTitle": "Dreamgirls",
    "type": "movie",
    "tmdbId": 1125,
    "poster": "https://image.tmdb.org/t/p/w500/sG5JyOj8Spe13QkNJMH8b5kzQUh.jpg",
    "year": "2006",
    "runtime": "130m",
    "genre": "Drama / Music",
    "director": "Bill Condon",
    "cast": "Jamie Foxx, Beyoncé, Eddie Murphy, Danny Glover, Jennifer Hudson, Anika Noni Rose",
    "synopsis": "A trio of female soul singers cross over to the pop charts in the early 1960s, facing their own personal struggles along the way.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Dredd",
    "type": "movie",
    "tmdbId": 49049,
    "poster": "https://image.tmdb.org/t/p/w500/wLx65gtGVnUFCxceHWGszcruCZj.jpg",
    "year": "2012",
    "runtime": "96m",
    "genre": "Action / Science Fiction",
    "director": "Pete Travis",
    "cast": "Karl Urban, Olivia Thirlby, Lena Headey, Wood Harris, Langley Kirkwood, Tamer Burjaq",
    "synopsis": "In the future, America is a dystopian wasteland. The latest scourge is Ma-Ma, a prostitute-turned-drug pusher with a dangerous new drug and aims to take over the city. The only possibility of stopping her is an elite group of urban police called Judges, who combine the duties of judge, jury and executioner to deliver a brutal brand of swift justice. But even the top-ranking Judge, Dredd, discovers that taking down Ma-Ma isn’t as easy as it seems in this explosive adaptation of the hugely popular comic series.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R",
    "tmdbTitle": "Dredd"
  },
  {
    "title": "Driven",
    "type": "movie",
    "tmdbId": 10477,
    "poster": "https://image.tmdb.org/t/p/w500/8tJ4Ya8yEyxCMihDumEyvwvUuLB.jpg",
    "year": "2001",
    "runtime": "116m",
    "genre": "Action / Drama",
    "director": "Renny Harlin",
    "cast": "Sylvester Stallone, Burt Reynolds, Kip Pardue, Stacy Edwards, Til Schweiger, Gina Gershon",
    "synopsis": "Talented rookie race-car driver Jimmy Bly has started losing his focus and begins to slip in the race rankings. It's no wonder, with the immense pressure being shoveled on him by his overly ambitious promoter brother as well as Bly's romance with his arch rival's girlfriend Sophia. With much riding on Bly, car owner Carl Henry brings former racing star Joe Tanto on board to help Bly. To drive Bly back to the top of the rankings, Tanto must first deal with the emotional scars left over from a tragic racing accident which nearly took his life.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "Driven"
  },
  {
    "title": "Dude, Where's My Car?",
    "type": "movie",
    "tmdbId": 8859,
    "poster": "https://image.tmdb.org/t/p/w500/A5FBQplPsSVVvdYn4NHgtWYF8un.jpg",
    "year": "2000",
    "runtime": "83m",
    "genre": "Adventure / Comedy / Mystery / Science Fiction",
    "director": "Danny Leiner",
    "cast": "Ashton Kutcher, Seann William Scott, Jennifer Garner, Marla Sokoloff, Kristy Swanson, David Herman",
    "synopsis": "Two stoners wake up after a night of partying and cannot remember where they parked their car.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "Dude, Where's My Car?"
  },
  {
    "title": "Due Date",
    "type": "movie",
    "tmdbId": 41733,
    "poster": "https://image.tmdb.org/t/p/w500/sBxWS09pOOyXZ0dcnqfqqCAQGan.jpg",
    "year": "2010",
    "runtime": "95m",
    "genre": "Comedy / Drama",
    "director": "Todd Phillips",
    "cast": "Robert Downey Jr., Zach Galifianakis, Michelle Monaghan, Jamie Foxx, Juliette Lewis, Danny McBride",
    "synopsis": "Peter Highman must scramble across the US in five days to be present for the birth of his first child. He gets off to a bad start when his wallet and luggage are stolen, and put on the 'no-fly' list. Peter embarks on a terrifying journey when he accepts a ride from an actor.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Due Date"
  },
  {
    "title": "Dukes of Hazzard, The",
    "type": "movie",
    "tmdbId": 6519,
    "poster": "https://image.tmdb.org/t/p/w500/2ZrNyYJEgE0VIqhelQPqFTR20xF.jpg",
    "year": "2005",
    "runtime": "104m",
    "genre": "Comedy / Adventure / Action",
    "director": "Jay Chandrasekhar",
    "cast": "Johnny Knoxville, Seann William Scott, Jessica Simpson, Willie Nelson, Burt Reynolds, M.C. Gainey",
    "synopsis": "Cousins, Bo and Luke Duke, with the help of their eye-catching cousin, Daisy and moonshine-running Uncle Jesse, try and save the family farm from being destroyed by Hazzard County's corrupt commissioner, Boss Hogg. Their efforts constantly find the 'Duke Boys' eluding authorities in 'The General Lee', their 1969 orange Dodge Charger that keeps them one step ahead of the dimwitted antics of the small southern town's Sheriff, Roscoe P. Coltrane.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "The Dukes of Hazzard",
    "rated": "PG-13"
  },
  {
    "title": "Dumb and Dumber",
    "tmdbTitle": "Dumb and Dumber",
    "type": "movie",
    "tmdbId": 8467,
    "poster": "https://image.tmdb.org/t/p/w500/4LdpBXiCyGKkR8FGHgjKlphrfUc.jpg",
    "year": "1994",
    "runtime": "107m",
    "genre": "Comedy",
    "director": "Peter Farrelly",
    "cast": "Jim Carrey, Jeff Daniels, Lauren Holly, Teri Garr, Charles Rocket, Karen Duffy",
    "synopsis": "Lloyd and Harry are two men whose stupidity is really indescribable. When Mary, a beautiful woman, loses an important suitcase with money before she leaves for Aspen, the two friends (who have found the suitcase) decide to return it to her. After some \"adventures\" they finally get to Aspen where, using the lost money they live it up and fight for Mary's heart.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Dumb and Dumber To",
    "type": "movie",
    "tmdbId": 100042,
    "poster": "https://image.tmdb.org/t/p/w500/cvEi0xV7TUkabJGuzulhvbMjrHi.jpg",
    "year": "2014",
    "runtime": "110m",
    "genre": "Comedy",
    "director": "Bobby Farrelly, Peter Farrelly",
    "cast": "Jim Carrey, Jeff Daniels, Laurie Holden, Rachel Melvin, Kathleen Turner, Rob Riggle",
    "synopsis": "20 years since their first adventure, Lloyd and Harry go on a road trip to find Harry's newly discovered daughter, who was given up for adoption.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Dumb and Dumber To"
  },
  {
    "title": "Dumbo",
    "tmdbTitle": "Dumbo",
    "type": "movie",
    "tmdbId": 11360,
    "poster": "https://image.tmdb.org/t/p/w500/hKDdllslMtsU9JixAv5HR9biXlp.jpg",
    "year": "1941",
    "runtime": "64m",
    "genre": "Animation / Family",
    "director": "Ben Sharpsteen, Jack Kinney",
    "cast": "Edward Brophy, Margaret Wright, Verna Felton, Sarah Selby, Noreen Gammill, Dorothy Scott",
    "synopsis": "Dumbo is a baby elephant born with over-sized ears and a supreme lack of confidence. But thanks to his even more diminutive buddy Timothy the Mouse,  the pint-sized pachyderm learns to surmount all obstacles.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Dungeons & Dragons: Honor Among Thieves",
    "tmdbTitle": "Dungeons & Dragons: Honor Among Thieves",
    "type": "movie",
    "tmdbId": 493529,
    "poster": "https://image.tmdb.org/t/p/w500/v7UF7ypAqjsFZFdjksjQ7IUpXdn.jpg",
    "year": "2023",
    "runtime": "134m",
    "genre": "Adventure / Fantasy / Comedy",
    "director": "John Francis Daley, Jonathan Goldstein",
    "cast": "Chris Pine, Michelle Rodriguez, Justice Smith, Sophia Lillis, Hugh Grant, Regé-Jean Page",
    "synopsis": "A charming thief and a band of unlikely adventurers undertake an epic heist to retrieve a lost relic, but things go dangerously awry when they run afoul of the wrong people.",
    "physical": [],
    "digital": [
      "Prime"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Dutch",
    "tmdbTitle": "Dutch",
    "type": "movie",
    "tmdbId": 25330,
    "poster": "https://image.tmdb.org/t/p/w500/diBUesRJ2w6ilSbAizpk062Sajh.jpg",
    "year": "1991",
    "runtime": "107m",
    "genre": "Comedy / Drama / Adventure",
    "director": "Peter Faiman",
    "cast": "Ed O'Neill, Ethan Embry, JoBeth Williams, Christopher McDonald, Ari Meyers, E. G. Daily",
    "synopsis": "To get to know his girlfriend's son, a man volunteers to pick him up from a prep school... only to learn that her son's not the nicest kid.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Easy A",
    "tmdbTitle": "Easy A",
    "type": "movie",
    "tmdbId": 37735,
    "poster": "https://image.tmdb.org/t/p/w500/v5f1qO6NJnxWgONgkYg21TW39DT.jpg",
    "year": "2010",
    "runtime": "93m",
    "genre": "Rom-Com / Comedy",
    "director": "Will Gluck",
    "cast": "Emma Stone, Penn Badgley, Amanda Bynes, Dan Byrd, Thomas Haden Church, Patricia Clarkson",
    "synopsis": "Olive, an average high school student, sees her below-the-radar existence turn around overnight once she decides to use the school's gossip grapevine to advance her social standing. Now her classmates are turning against her and the school board is becoming concerned, including her favorite teacher and the distracted guidance counselor. With the support of her hilariously idiosyncratic parents and a little help from a long-time crush, Olive attempts to take on her notorious new identity and crush the rumor mill once and for all.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Ed",
    "tmdbTitle": "Ed",
    "type": "movie",
    "tmdbId": 32308,
    "poster": "https://image.tmdb.org/t/p/w500/oSNX3zyTpRMN0ExtOobt7eaJfPD.jpg",
    "year": "1996",
    "runtime": "94m",
    "genre": "Comedy / Family",
    "director": "Bill Couturié",
    "cast": "Matt LeBlanc, Jayne Brook, Bill Cobbs, Jack Warden, Jay Caputo, Denise Cheshire",
    "synopsis": "Jack Cooper could be a world-class baseball pitcher if he didn't keep buckling under the pressure. He tries to keep his spirits up after he's traded to a minor league team but loses all hope when he discovers that Ed, one of his teammates, is a chimp. Ed used to be the team mascot, but was promoted to third base when the owners realized he had a talent for baseball. As Jack struggles to get used to his new surroundings, Ed helps him regain his confidence on and off the field.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "baseball"
    ],
    "rated": "PG"
  },
  {
    "title": "Edward Scissorhands",
    "tmdbTitle": "Edward Scissorhands",
    "type": "movie",
    "tmdbId": 162,
    "poster": "https://image.tmdb.org/t/p/w500/e0FqKFvGPdQNWG8tF9cZBtev9Em.jpg",
    "year": "1990",
    "runtime": "105m",
    "genre": "Fantasy / Drama / Romance",
    "director": "Tim Burton",
    "cast": "Johnny Depp, Winona Ryder, Dianne Wiest, Anthony Michael Hall, Kathy Baker, Robert Oliveri",
    "synopsis": "A small suburban town receives a visit from a castaway unfinished science experiment named Edward.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Eight Men Out",
    "type": "movie",
    "tmdbId": 13554,
    "poster": "https://image.tmdb.org/t/p/w500/9nh0w2C9h9KfJb0OsVg65O65b5s.jpg",
    "year": "1988",
    "runtime": "120m",
    "genre": "Drama / History",
    "director": "John Sayles",
    "cast": "John Cusack, Clifton James, Michael Lerner, Christopher Lloyd, John Mahoney, Charlie Sheen",
    "synopsis": "Buck Weaver and Hap Felsch are young idealistic players on the Chicago White Sox, a pennant-winning team owned by Charles Comiskey -  a penny-pinching, hands-on manager who underpays his players and treats them with disdain. And when gamblers and hustlers discover that Comiskey's demoralized players are ripe for a money-making scheme, one by one the team members agree to throw the World Series. But when the White Sox are defeated, a couple of sports writers smell a fix and a national scandal explodes, ripping the cover off America's favorite pastime.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "baseball"
    ],
    "tmdbTitle": "Eight Men Out",
    "rated": "PG"
  },
  {
    "title": "Elf",
    "tmdbTitle": "Elf",
    "type": "movie",
    "tmdbId": 10719,
    "poster": "https://image.tmdb.org/t/p/w500/oOleziEempUPu96jkGs0Pj6tKxj.jpg",
    "year": "2003",
    "runtime": "97m",
    "genre": "Comedy / Family / Fantasy",
    "director": "Jon Favreau",
    "cast": "Will Ferrell, James Caan, Bob Newhart, Ed Asner, Mary Steenburgen, Zooey Deschanel",
    "synopsis": "When young Buddy falls into Santa's gift sack on Christmas Eve, he's transported back to the North Pole and raised as a toy-making elf by Santa's helpers. But as he grows into adulthood, he can't shake the nagging feeling that he doesn't belong. Buddy vows to visit Manhattan and find his real dad, a workaholic.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "christmas"
    ],
    "rated": "PG"
  },
  {
    "title": "Emperor's New Groove, The",
    "tmdbTitle": "The Emperor's New Groove",
    "type": "movie",
    "tmdbId": 11688,
    "poster": "https://image.tmdb.org/t/p/w500/wwbgkXQBEKtnyIJapk6gUgWkVw8.jpg",
    "year": "2000",
    "runtime": "78m",
    "genre": "Adventure / Animation / Comedy / Family / Fantasy",
    "director": "Mark Dindal",
    "cast": "David Spade, John Goodman, Eartha Kitt, Patrick Warburton, Wendie Malick, Kellyann Kelso",
    "synopsis": "When the self‑absorbed Emperor Kuzco is accidentally transformed into a llama, he must rely on a humble villager to survive the jungle and reclaim his throne.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Empire Records",
    "tmdbTitle": "Empire Records",
    "type": "movie",
    "tmdbId": 13531,
    "poster": "https://image.tmdb.org/t/p/w500/qKP7hVdjAAvRvbF3GBCbzi5LzMf.jpg",
    "year": "1995",
    "runtime": "90m",
    "genre": "Comedy / Drama / Romance",
    "director": "Allan Moyle",
    "cast": "Liv Tyler, Johnny Whitworth, Renée Zellweger, Robin Tunney, Anthony LaPaglia, Rory Cochrane",
    "synopsis": "The employees of an independent music store learn about each other as they try to stop the store from being absorbed by a large chain.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Enchanted",
    "tmdbTitle": "Enchanted",
    "type": "movie",
    "tmdbId": 4523,
    "poster": "https://image.tmdb.org/t/p/w500/8KCNzCArLlvLdQoHx6npua2VSVc.jpg",
    "year": "2007",
    "runtime": "107m",
    "genre": "Comedy / Family / Fantasy / Romance",
    "director": "Kevin Lima",
    "cast": "Amy Adams, Patrick Dempsey, James Marsden, Timothy Spall, Idina Menzel, Rachel Covey",
    "synopsis": "The beautiful princess Giselle is banished by an evil queen from her magical, musical animated land and finds herself in the gritty reality of the streets of modern-day Manhattan. Shocked by this strange new environment that doesn't operate on a \"happily ever after\" basis, Giselle is now adrift in a chaotic world badly in need of enchantment. But when Giselle begins to fall in love with a charmingly flawed divorce lawyer who has come to her aid - even though she is already promised to a perfect fairy tale prince back home - she has to wonder: Can a storybook view of romance survive in the real world?",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG"
  },
  {
    "title": "Ender's Game",
    "tmdbTitle": "Ender's Game",
    "type": "movie",
    "tmdbId": 80274,
    "poster": "https://image.tmdb.org/t/p/w500/pVcRI5YKnkkgaAD876jBeKb189d.jpg",
    "year": "2013",
    "runtime": "114m",
    "genre": "Science Fiction / Action / Adventure",
    "director": "Gavin Hood",
    "cast": "Asa Butterfield, Hailee Steinfeld, Harrison Ford, Viola Davis, Ben Kingsley, Abigail Breslin",
    "synopsis": "Based on the classic novel by Orson Scott Card, Ender's Game is the story of the Earth's most gifted children training to defend their homeplanet in the space wars of the future.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Enemy of the State",
    "tmdbTitle": "Enemy of the State",
    "type": "movie",
    "tmdbId": 9798,
    "poster": "https://image.tmdb.org/t/p/w500/x9pXrMKLsBGGOFyyZ0Gwt9YpVub.jpg",
    "year": "1998",
    "runtime": "132m",
    "genre": "Action / Drama / Thriller",
    "director": "Tony Scott",
    "cast": "Will Smith, Gene Hackman, Jon Voight, Regina King, Loren Dean, Jake Busey",
    "synopsis": "When the videotape of the murder of a congressman unknowingly ends up in the hands of labor lawyer and dedicated family man Robert Clayton Dean, he is framed for the murder. With the help of the mysterious Brill, Dean attempts to throw the NSA off his trail and prove his innocence.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Equalizer 2, The",
    "tmdbTitle": "The Equalizer 2",
    "type": "movie",
    "tmdbId": 345887,
    "poster": "https://image.tmdb.org/t/p/w500/cQvc9N6JiMVKqol3wcYrGshsIdZ.jpg",
    "year": "2018",
    "runtime": "121m",
    "genre": "Action / Thriller / Crime",
    "rated": "R",
    "director": "Antoine Fuqua",
    "cast": "Denzel Washington, Pedro Pascal, Ashton Sanders, Orson Bean, Bill Pullman, Melissa Leo",
    "synopsis": "Robert McCall, who serves an unflinching justice for the exploited and oppressed, embarks on a relentless, globe-trotting quest for vengeance when his former partner is murdered.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Equalizer, The",
    "tmdbTitle": "The Equalizer",
    "type": "movie",
    "tmdbId": 156022,
    "poster": "https://image.tmdb.org/t/p/w500/9u4yW7yPA0BQ2pv9XwiNzItwvp8.jpg",
    "year": "2014",
    "runtime": "132m",
    "genre": "Thriller / Action / Crime",
    "rated": "R",
    "director": "Antoine Fuqua",
    "cast": "Denzel Washington, Marton Csokas, Chloë Grace Moretz, David Harbour, Haley Bennett, Bill Pullman",
    "synopsis": "McCall believes he has put his mysterious past behind him and dedicated himself to beginning a new, quiet life. But when he meets Teri, a young girl under the control of ultra-violent Russian gangsters, he can’t stand idly by – he has to help her. Armed with hidden skills that allow him to serve vengeance against anyone who would brutalize the helpless, McCall comes out of his self-imposed retirement and finds his desire for justice reawakened. If someone has a problem, if the odds are stacked against them, if they have nowhere else to turn, McCall will help. He is The Equalizer.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Eraser",
    "tmdbTitle": "Eraser",
    "type": "movie",
    "tmdbId": 9268,
    "poster": "https://image.tmdb.org/t/p/w500/uu2gBpFElDfxTI6BI9bT4pZ4kvw.jpg",
    "year": "1996",
    "runtime": "115m",
    "genre": "Action / Mystery / Thriller",
    "director": "Chuck Russell",
    "cast": "Arnold Schwarzenegger, James Caan, Vanessa Williams, James Coburn, Robert Pastorelli, James Cromwell",
    "synopsis": "John \"The Eraser\" Kruger is the top gun in the US Marshall Witness Protection Program; he protects witnesses by erasing their pasts. His latest assignment is whistle-blower Dr. Lee Cullen, who has evidence that her employer, a major arms corporation, is entangled in a conspiracy involving a high-tech railgun, but there is danger lurking closer to home for Kruger, from within his own department.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Erin Brockovich",
    "type": "movie",
    "tmdbId": 462,
    "poster": "https://image.tmdb.org/t/p/w500/eMs20iUQyZVs05Ck7Q0LNnRsstr.jpg",
    "year": "2000",
    "runtime": "131m",
    "genre": "Drama",
    "director": "Steven Soderbergh",
    "cast": "Julia Roberts, Albert Finney, Aaron Eckhart, Marg Helgenberger, Cherry Jones, Veanne Cox",
    "synopsis": "A twice-divorced mother of three who sees an injustice, takes on the bad guy and wins -- with a little help from her push-up bra. Erin goes to work for an attorney and comes across medical records describing illnesses clustered in one nearby town. She starts investigating and soon exposes a monumental cover-up.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Erin Brockovich"
  },
  {
    "title": "Escape Plan",
    "tmdbTitle": "Escape Plan",
    "type": "movie",
    "tmdbId": 107846,
    "poster": "https://image.tmdb.org/t/p/w500/qOZPLflxDqKogu9v9hYw3lolxGs.jpg",
    "year": "2013",
    "runtime": "115m",
    "genre": "Action / Thriller",
    "director": "Mikael Håfström",
    "cast": "Sylvester Stallone, Arnold Schwarzenegger, Jim Caviezel, 50 Cent, Sam Neill, Vinnie Jones",
    "synopsis": "Ray Breslin is the world's foremost authority on structural security. After analyzing every high security prison and learning a vast array of survival skills so he can design escape-proof prisons, his skills are put to the test. He's framed and incarcerated in a master prison he designed himself. He needs to escape and find the person who put him behind bars.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Eternal Sunshine of the Spotless Mind",
    "tmdbTitle": "Eternal Sunshine of the Spotless Mind",
    "type": "movie",
    "tmdbId": 38,
    "poster": "https://image.tmdb.org/t/p/w500/5MwkWH9tYHv3mV9OdYTMR5qreIz.jpg",
    "year": "2004",
    "runtime": "108m",
    "genre": "Science Fiction / Drama / Romance",
    "director": "Michel Gondry",
    "cast": "Jim Carrey, Kate Winslet, Kirsten Dunst, Mark Ruffalo, Elijah Wood, Tom Wilkinson",
    "synopsis": "Joel Barish, heartbroken that his girlfriend underwent a procedure to erase him from her memory, decides to do the same. However, as he watches his memories of her fade away, he realises that he still loves her, and may be too late to correct his mistake.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "EuroTrip",
    "tmdbTitle": "EuroTrip",
    "type": "movie",
    "tmdbId": 9352,
    "poster": "https://image.tmdb.org/t/p/w500/iLdO4PwbZCCQSa9rchZMwuJm9xe.jpg",
    "year": "2004",
    "runtime": "92m",
    "genre": "Comedy",
    "director": "Jeff Schaffer, David Mandel",
    "cast": "Scott Mechlowicz, Jacob Pitts, Michelle Trachtenberg, Travis Wester, Vinnie Jones, Lucy Lawless",
    "synopsis": "When Scott learns that his longtime cyber-buddy from Berlin is a gorgeous young woman, he and his friends embark on a trip across Europe.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "EverAfter",
    "type": "movie",
    "tmdbId": 9454,
    "poster": "https://image.tmdb.org/t/p/w500/9TspO5dThMBioF0DFrvy6YqrngH.jpg",
    "year": "1998",
    "runtime": "121m",
    "genre": "Drama / Romance / Comedy / Rom-Com",
    "director": "Andy Tennant",
    "cast": "Drew Barrymore, Anjelica Huston, Dougray Scott, Patrick Godfrey, Megan Dodds, Melanie Lynskey",
    "synopsis": "Danielle, a vibrant young woman, was forced into servitude after the death of her father when she was a young girl. Danielle's stepmother, Rodmilla, is a heartless woman who forces Danielle to do the cooking and cleaning, while she tries to marry off the eldest of her two daughters to the prince. But Danielle's life takes a wonderful turn when, under the guise of a visiting royal, she meets the charming Prince Henry.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "EverAfter"
  },
  {
    "title": "Everybody Loves Raymond - Complete Eighth Season",
    "tmdbTitle": "Everybody Loves Raymond",
    "type": "tv",
    "tmdbId": 2140,
    "poster": "https://image.tmdb.org/t/p/w500/s3sjUypScIq4e3P334YXpPb9IOr.jpg",
    "year": "2003",
    "runtime": "30m",
    "genre": "Comedy",
    "director": "",
    "cast": "Ray Romano, Patricia Heaton, Brad Garrett, Madylin Sweeten, Sawyer Sweeten, Sullivan Sweeten",
    "synopsis": "Ray Barone is a successful sportswriter living on Long Island with his wife Debra, daughter Ally, and twin sons, Geoffrey and Michael. Ray's meddling parents, Frank and Marie, and brother, Robert, live directly across the street.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-PG"
  },
  {
    "title": "Everybody Loves Raymond - Complete Fifth Season",
    "tmdbTitle": "Everybody Loves Raymond",
    "type": "tv",
    "tmdbId": 2140,
    "poster": "https://image.tmdb.org/t/p/w500/mhqtta09NN7WQ27Qf7azOcG6X5D.jpg",
    "year": "2000",
    "runtime": "30m",
    "genre": "Comedy",
    "director": "",
    "cast": "Ray Romano, Patricia Heaton, Brad Garrett, Madylin Sweeten, Sawyer Sweeten, Sullivan Sweeten",
    "synopsis": "Ray Barone is a successful sportswriter living on Long Island with his wife Debra, daughter Ally, and twin sons, Geoffrey and Michael. Ray's meddling parents, Frank and Marie, and brother, Robert, live directly across the street.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-PG"
  },
  {
    "title": "Everybody Loves Raymond - Complete Fourth Season",
    "tmdbTitle": "Everybody Loves Raymond",
    "type": "tv",
    "tmdbId": 2140,
    "poster": "https://image.tmdb.org/t/p/w500/99Qp69ACeeIZSePx57XWonV0lf2.jpg",
    "year": "1999",
    "runtime": "30m",
    "genre": "Comedy",
    "director": "",
    "cast": "Ray Romano, Patricia Heaton, Brad Garrett, Madylin Sweeten, Sawyer Sweeten, Sullivan Sweeten",
    "synopsis": "Ray Barone is a successful sportswriter living on Long Island with his wife Debra, daughter Ally, and twin sons, Geoffrey and Michael. Ray's meddling parents, Frank and Marie, and brother, Robert, live directly across the street.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-PG"
  },
  {
    "title": "Everybody Loves Raymond - Complete Ninth Season",
    "tmdbTitle": "Everybody Loves Raymond",
    "type": "tv",
    "tmdbId": 2140,
    "poster": "https://image.tmdb.org/t/p/w500/8ZHuts9gxsMbpwsHaSj54V6jHdh.jpg",
    "year": "2004",
    "runtime": "30m",
    "genre": "Comedy",
    "director": "",
    "cast": "Ray Romano, Patricia Heaton, Brad Garrett, Madylin Sweeten, Sawyer Sweeten, Sullivan Sweeten",
    "synopsis": "Ray Barone is a successful sportswriter living on Long Island with his wife Debra, daughter Ally, and twin sons, Geoffrey and Michael. Ray's meddling parents, Frank and Marie, and brother, Robert, live directly across the street.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-PG"
  },
  {
    "title": "Everybody Loves Raymond - Complete Second Season",
    "tmdbTitle": "Everybody Loves Raymond",
    "type": "tv",
    "tmdbId": 2140,
    "poster": "https://image.tmdb.org/t/p/w500/n0jp73vC7F8NoLB4rWlzp06ebaj.jpg",
    "year": "1997",
    "runtime": "30m",
    "genre": "Comedy",
    "director": "",
    "cast": "Ray Romano, Patricia Heaton, Brad Garrett, Madylin Sweeten, Sawyer Sweeten, Sullivan Sweeten",
    "synopsis": "Ray Barone is a successful sportswriter living on Long Island with his wife Debra, daughter Ally, and twin sons, Geoffrey and Michael. Ray's meddling parents, Frank and Marie, and brother, Robert, live directly across the street.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-PG"
  },
  {
    "title": "Everybody Loves Raymond - Complete Seventh Season",
    "tmdbTitle": "Everybody Loves Raymond",
    "type": "tv",
    "tmdbId": 2140,
    "poster": "https://image.tmdb.org/t/p/w500/wlUMe3mqL24Oi9wLAYrlIB6RYGh.jpg",
    "year": "2002",
    "runtime": "30m",
    "genre": "Comedy",
    "director": "",
    "cast": "Ray Romano, Patricia Heaton, Brad Garrett, Madylin Sweeten, Sawyer Sweeten, Sullivan Sweeten",
    "synopsis": "Ray Barone is a successful sportswriter living on Long Island with his wife Debra, daughter Ally, and twin sons, Geoffrey and Michael. Ray's meddling parents, Frank and Marie, and brother, Robert, live directly across the street.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-PG"
  },
  {
    "title": "Everybody Loves Raymond - Complete Sixth Season",
    "tmdbTitle": "Everybody Loves Raymond",
    "type": "tv",
    "tmdbId": 2140,
    "poster": "https://image.tmdb.org/t/p/w500/A5CjkIPiVnSmzqZCM4V5TKpQn4a.jpg",
    "year": "2001",
    "runtime": "30m",
    "genre": "Comedy",
    "director": "",
    "cast": "Ray Romano, Patricia Heaton, Brad Garrett, Madylin Sweeten, Sawyer Sweeten, Sullivan Sweeten",
    "synopsis": "Ray Barone is a successful sportswriter living on Long Island with his wife Debra, daughter Ally, and twin sons, Geoffrey and Michael. Ray's meddling parents, Frank and Marie, and brother, Robert, live directly across the street.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-PG"
  },
  {
    "title": "Everybody Loves Raymond - Complete Third Season",
    "tmdbTitle": "Everybody Loves Raymond",
    "type": "tv",
    "tmdbId": 2140,
    "poster": "https://image.tmdb.org/t/p/w500/bWj5T3hb6gTXOJhr4xl9Kxjsqh0.jpg",
    "year": "1998",
    "runtime": "30m",
    "genre": "Comedy",
    "director": "",
    "cast": "Ray Romano, Patricia Heaton, Brad Garrett, Madylin Sweeten, Sawyer Sweeten, Sullivan Sweeten",
    "synopsis": "Ray Barone is a successful sportswriter living on Long Island with his wife Debra, daughter Ally, and twin sons, Geoffrey and Michael. Ray's meddling parents, Frank and Marie, and brother, Robert, live directly across the street.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-PG"
  },
  {
    "title": "Everybody Loves Raymond - Season 1",
    "tmdbTitle": "Everybody Loves Raymond",
    "type": "tv",
    "tmdbId": 2140,
    "poster": "https://image.tmdb.org/t/p/w500/dcCnVVggEBfNpzHrqzDJqhE6tGP.jpg",
    "year": "1996",
    "runtime": "30m",
    "genre": "Comedy",
    "director": "Phil Rosenthal",
    "cast": "Ray Romano, Patricia Heaton, Brad Garrett, Madylin Sweeten, Sawyer Sweeten, Sullivan Sweeten",
    "synopsis": "Ray Barone is a successful sportswriter living on Long Island with his wife Debra, daughter Ally, and twin sons, Geoffrey and Michael. Ray's meddling parents, Frank and Marie, and brother, Robert, live directly across the street.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "season": 1,
    "rated": "TV-PG"
  },
  {
    "title": "Everyone's Hero",
    "tmdbTitle": "Everyone's Hero",
    "type": "movie",
    "tmdbId": 15213,
    "poster": "https://image.tmdb.org/t/p/w500/zevMhG4AIAJpOKLqtUCxzC5T3JA.jpg",
    "year": "2006",
    "runtime": "87m",
    "genre": "Animation / Comedy / Family",
    "director": "Colin Brady, Christopher Reeve",
    "cast": "Jake T. Austin, Rob Reiner, William H. Macy, Mandy Patinkin, Richard Kind, Robert Wagner",
    "synopsis": "A boy begins a grand journey to return Babe Ruth's baseball bat before the deciding game of the 1932 World Series comes to a close.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "baseball",
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Ex, The",
    "tmdbTitle": "The Ex",
    "type": "movie",
    "tmdbId": 13171,
    "poster": "https://image.tmdb.org/t/p/w500/qpWQMCkLK8ocyUCKUibUfy6yFaq.jpg",
    "year": "2006",
    "runtime": "90m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Jesse Peretz",
    "cast": "Zach Braff, Amanda Peet, Jason Bateman, Charles Grodin, Mia Farrow, Lucian Maisel",
    "synopsis": "When his lawyer wife, Sofia, becomes pregnant, chronic underachiever Tom Reilly must take a job at his father-in-law's advertising firm. Tom has to adjust to the demands of a very high-powered job, and he finds himself in an increasingly hostile office rivalry with Chip, Sofia's paraplegic former lover.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Expendables 2, The",
    "tmdbTitle": "The Expendables 2",
    "type": "movie",
    "tmdbId": 76163,
    "poster": "https://image.tmdb.org/t/p/w500/74rTIGyGoIu5KSxDVMdr8H3MtMo.jpg",
    "year": "2012",
    "runtime": "103m",
    "genre": "Action / Adventure / Thriller",
    "director": "Simon West",
    "cast": "Sylvester Stallone, Jason Statham, Jet Li, Dolph Lundgren, Chuck Norris, Jean-Claude Van Damme",
    "synopsis": "Mr. Church reunites the Expendables for what should be an easy paycheck, but when one of their men is murdered on the job, their quest for revenge puts them deep in enemy territory and up against an unexpected threat.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Expendables 3, The",
    "tmdbTitle": "The Expendables 3",
    "type": "movie",
    "tmdbId": 138103,
    "poster": "https://image.tmdb.org/t/p/w500/utS5euWHlEdKBNnEFwjpZ2oGuhF.jpg",
    "year": "2014",
    "runtime": "126m",
    "genre": "Action / Adventure / Thriller",
    "director": "Patrick Hughes",
    "cast": "Sylvester Stallone, Jason Statham, Harrison Ford, Arnold Schwarzenegger, Mel Gibson, Wesley Snipes",
    "synopsis": "Barney, Christmas and the rest of the team comes face-to-face with Conrad Stonebanks, who years ago co-founded The Expendables with Barney. Stonebanks subsequently became a ruthless arms trader and someone who Barney was forced to kill… or so he thought. Stonebanks, who eluded death once before, now is making it his mission to end The Expendables -- but Barney has other plans. Barney decides that he has to fight old blood with new blood, and brings in a new era of Expendables team members, recruiting individuals who are younger, faster and more tech-savvy. The latest mission becomes a clash of classic old-school style versus high-tech expertise in the Expendables’ most personal battle yet.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Expendables, The",
    "tmdbTitle": "The Expendables",
    "type": "movie",
    "tmdbId": 27578,
    "poster": "https://image.tmdb.org/t/p/w500/j09ZkH6R4JWVylBcDai1laCmGw7.jpg",
    "year": "2010",
    "runtime": "103m",
    "genre": "Thriller / Adventure / Action",
    "director": "Sylvester Stallone",
    "cast": "Sylvester Stallone, Jason Statham, Jet Li, Dolph Lundgren, Eric Roberts, Randy Couture",
    "synopsis": "Barney Ross leads a band of highly skilled mercenaries including knife enthusiast Lee Christmas, a martial arts expert Yin Yang, heavy weapons specialist Hale Caesar, demolitionist Toll Road, and a loose-cannon sniper Gunner Jensen. When the group is commissioned by the mysterious Mr. Church to assassinate the dictator of a small South American island, Barney and Lee visit the remote locale to scout out their opposition and discover the true nature of the conflict engulfing the city.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Eye See You",
    "type": "movie",
    "tmdbId": 10375,
    "poster": "https://image.tmdb.org/t/p/w500/rn2Zu7zjOfNQCqQmqO7T1PDcBCq.jpg",
    "year": "2002",
    "runtime": "96m",
    "genre": "Thriller / Horror / Crime",
    "director": "Jim Gillespie",
    "cast": "Sylvester Stallone, Polly Walker, Charles S. Dutton, Kris Kristofferson, Christopher Fulford, Jeffrey Wright",
    "synopsis": "A disgraced FBI agent with a drinking problem joins nine other troubled law enforcement officers at an isolated detox clinic in the wilds of Wyoming. But the therapeutic sanctuary becomes a nightmarish hellhole when a major snowstorm cuts off the clinic from the outside world and enables a killer on the inside to get busy.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "D-Tox",
    "rated": "R"
  },
  {
    "title": "Eyes Wide Shut",
    "tmdbTitle": "Eyes Wide Shut",
    "type": "movie",
    "tmdbId": 345,
    "poster": "https://image.tmdb.org/t/p/w500/knEIz1eNGl5MQDbrEAVWA7iRqF9.jpg",
    "year": "1999",
    "runtime": "159m",
    "genre": "Drama / Thriller / Mystery",
    "director": "Stanley Kubrick",
    "cast": "Tom Cruise, Nicole Kidman, Sydney Pollack, Marie Richardson, Rade Šerbedžija, Todd Field",
    "synopsis": "After Dr. Bill Harford's wife, Alice, admits to having sexual fantasies about a man she met, Bill becomes obsessed with having a sexual encounter. He discovers an underground sexual group and attends one of their meetings -- and quickly discovers that he is in over his head.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "F1",
    "tmdbTitle": "F1",
    "type": "movie",
    "tmdbId": 911430,
    "poster": "https://image.tmdb.org/t/p/w500/9PXZIUsSDh4alB80jheWX4fhZmy.jpg",
    "year": "2025",
    "runtime": "156m",
    "genre": "Action / Drama",
    "director": "Joseph Kosinski",
    "cast": "Brad Pitt, Damson Idris, Javier Bardem, Kerry Condon, Tobias Menzies, Kim Bodnia",
    "synopsis": "Racing legend Sonny Hayes is coaxed out of retirement to lead a struggling Formula 1 team—and mentor a young hotshot driver—while chasing one more chance at glory.",
    "physical": [
      "4K",
      "Blu-ray"
    ],
    "digital": [
      "Apple"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Failure to Launch",
    "tmdbTitle": "Failure to Launch",
    "type": "movie",
    "tmdbId": 6877,
    "poster": "https://image.tmdb.org/t/p/w500/omReuKQ8ItWYD5pOLmsKh3MF24w.jpg",
    "year": "2006",
    "runtime": "97m",
    "genre": "Romance / Comedy / Rom-Com",
    "director": "Tom Dey",
    "cast": "Matthew McConaughey, Sarah Jessica Parker, Zooey Deschanel, Justin Bartha, Bradley Cooper, Terry Bradshaw",
    "synopsis": "At 35, Tripp has an interesting job, a hip car, a passion for sailing, an active dating life, and a great house - trouble is, he still lives with his parents, Al and Sue, who are not happy about it. Al and Sue are fascinated when friends whose adult son has recently moved away from home reveal they hired an expert to help. In desperation to push Tripp out of the nest once and for all, Al and Sue hatch a plan to hire Paula, an \"interventionist,\" who has a formula in these cases.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Fall Guy, The",
    "tmdbTitle": "The Fall Guy",
    "type": "movie",
    "tmdbId": 746036,
    "poster": "https://image.tmdb.org/t/p/w500/e7olqFmzcIX5c23kX4zSmLPJi8c.jpg",
    "year": "2024",
    "runtime": "127m",
    "genre": "Action / Comedy / Romance",
    "director": "David Leitch",
    "cast": "Ryan Gosling, Emily Blunt, Aaron Taylor-Johnson, Hannah Waddingham, Teresa Palmer, Stephanie Hsu",
    "synopsis": "Fresh off an almost career-ending accident, stuntman Colt Seavers has to track down a missing movie star, solve a conspiracy and try to win back the love of his life while still doing his day job.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Falling Down",
    "tmdbTitle": "Falling Down",
    "type": "movie",
    "tmdbId": 37094,
    "poster": "https://image.tmdb.org/t/p/w500/7ujqyF96Zg3rfrsh9M0cEF0Yzqj.jpg",
    "year": "1993",
    "runtime": "113m",
    "genre": "Crime / Drama / Thriller",
    "director": "Joel Schumacher",
    "cast": "Michael Douglas, Robert Duvall, Barbara Hershey, Rachel Ticotin, Tuesday Weld, Frederic Forrest",
    "synopsis": "An ordinary man frustrated with the various flaws he sees in society begins to psychotically and violently lash out against them.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Family Guy - Volume One: Seasons 1 & 2",
    "tmdbTitle": "Family Guy",
    "type": "tv",
    "tmdbId": 1434,
    "poster": "https://image.tmdb.org/t/p/w500/3PFsEuAiyLkWsP4GG6dIV37Q6gu.jpg",
    "year": "1999",
    "runtime": "",
    "genre": "Animation / Comedy",
    "director": "Seth MacFarlane",
    "cast": "Seth MacFarlane, Alex Borstein, Mila Kunis, Seth Green, Patrick Warburton, Arif Zahir",
    "synopsis": "Sick, twisted, politically incorrect and Freakin' Sweet animated series featuring the adventures of the dysfunctional Griffin family. Bumbling Peter and long-suffering Lois have three kids. Stewie (a brilliant but sadistic baby bent on killing his mother and taking over the world), Meg (the oldest, and is the most unpopular girl in town) and Chris (the middle kid, he's not very bright but has a passion for movies). The final member of the family is Brian - a talking dog and much more than a pet, he keeps Stewie in check whilst sipping Martinis and sorting through his own life issues.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "TV-14"
  },
  {
    "title": "Family Guy Presents Stewie Griffin: The Untold Story",
    "tmdbTitle": "Stewie Griffin: The Untold Story",
    "type": "movie",
    "tmdbId": 65215,
    "poster": "https://image.tmdb.org/t/p/w500/pgbMydwYuHlGcaASQMA963qpSH3.jpg",
    "year": "2005",
    "runtime": "88m",
    "genre": "Adventure / Animation / Comedy",
    "director": "Pete Michels",
    "cast": "Seth MacFarlane, Alex Borstein, Seth Green, Mila Kunis, Patrick Warburton, Lori Alan",
    "synopsis": "The maniacal baby of the Griffin family, Stewie, meets his future self. In doing this he discovers that his future image is not what he has anticipated because of a near death experience.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "NR"
  },
  {
    "title": "Family Man, The",
    "tmdbTitle": "The Family Man",
    "type": "movie",
    "tmdbId": 5994,
    "poster": "https://image.tmdb.org/t/p/w500/9wToOVsKuf0XeKhlauzCa3D8Gui.jpg",
    "year": "2000",
    "runtime": "125m",
    "genre": "Comedy / Drama / Romance / Fantasy / Rom-Com",
    "director": "Brett Ratner",
    "cast": "Nicolas Cage, Téa Leoni, Don Cheadle, Jeremy Piven, Saul Rubinek, Josef Sommer",
    "synopsis": "Jack's lavish, fast-paced lifestyle changes one Christmas night when he stumbles into a grocery store holdup and disarms the gunman. The next morning he wakes up in bed lying next to Kate, his college sweetheart he left in order to pursue his career, and to the horrifying discovery that his former life no longer exists. As he stumbles through this alternate suburban universe, Jack finds himself at a crossroad where he must choose between his high-power career and the woman he loves.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "christmas"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Family Plot",
    "tmdbTitle": "Family Plot",
    "type": "movie",
    "tmdbId": 5854,
    "poster": "https://image.tmdb.org/t/p/w500/oQ9QbyBuIM2uYaheSKjs2x1xIQV.jpg",
    "year": "1976",
    "runtime": "120m",
    "genre": "Comedy / Crime / Thriller",
    "director": "Alfred Hitchcock",
    "cast": "Barbara Harris, Bruce Dern, Karen Black, William Devane, Ed Lauter, Cathleen Nesbitt",
    "synopsis": "Spiritualist Blanche Tyler and her cab-driving boyfriend encounter a pair of serial kidnappers while trailing a missing heir in California.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "NR"
  },
  {
    "title": "Family Stone, The",
    "tmdbTitle": "The Family Stone",
    "type": "movie",
    "tmdbId": 9043,
    "poster": "https://image.tmdb.org/t/p/w500/nlqw53HmTP7o3b2NDttYNOtsK4V.jpg",
    "year": "2005",
    "runtime": "103m",
    "genre": "Comedy / Drama / Romance",
    "director": "Thomas Bezucha",
    "cast": "Dermot Mulroney, Sarah Jessica Parker, Diane Keaton, Luke Wilson, Claire Danes, Rachel McAdams",
    "synopsis": "An uptight, conservative businesswoman accompanies her boyfriend to his eccentric and outgoing family's annual Christmas celebration and finds that she's a fish out of water in their free-spirited way of life.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "christmas"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Fan, The",
    "type": "movie",
    "tmdbId": 9566,
    "poster": "https://image.tmdb.org/t/p/w500/lu7CjP8YES5dJMCFg5O9o9jCkjl.jpg",
    "year": "1996",
    "runtime": "116m",
    "genre": "Thriller / Action / Drama",
    "director": "Tony Scott",
    "cast": "Robert De Niro, Wesley Snipes, Ellen Barkin, John Leguizamo, Benicio del Toro, Patti D'Arbanville",
    "synopsis": "When the San Francisco Giants pay center-fielder, Bobby Rayburn $40 million to lead their team to the World Series, no one is happier or more supportive than #1 fan, Gil Renard.  When Rayburn becomes mired in the worst slump of his career, the obsessed Renard decides to stop at nothing to help his idol regain his former glory—not even murder.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "The Fan",
    "categories": [
      "baseball"
    ],
    "rated": "R"
  },
  {
    "title": "Fantasia",
    "tmdbTitle": "Fantasia",
    "type": "movie",
    "tmdbId": 756,
    "poster": "https://image.tmdb.org/t/p/w500/5m9njnidjR0syG2gpVPVgcEMB2X.jpg",
    "year": "1940",
    "runtime": "124m",
    "genre": "Animation / Family / Fantasy",
    "director": "Samuel Armstrong, James Algar",
    "cast": "Deems Taylor, Walt Disney, Julietta Novis, Leopold Stokowski",
    "synopsis": "Walt Disney's timeless masterpiece is an extravaganza of sight and sound! See the music come to life, hear the pictures burst into song and experience the excitement that is Fantasia over and over again.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Fantasia 2000",
    "tmdbTitle": "Fantasia 2000",
    "type": "movie",
    "tmdbId": 49948,
    "poster": "https://image.tmdb.org/t/p/w500/5rwAtUaKEK48CPUijVfVU0IPKPZ.jpg",
    "year": "2000",
    "runtime": "74m",
    "genre": "Animation / Family / Music",
    "director": "James Algar, Gaëtan Brizzi",
    "cast": "Steve Martin, Itzhak Perlman, Quincy Jones, Bette Midler, James Earl Jones, Penn Jillette",
    "synopsis": "Blending lively music and brilliant animation, this sequel to the original 'Fantasia' restores 'The Sorcerer's Apprentice' and adds seven new shorts.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Fantastic Beasts and Where to Find Them",
    "tmdbTitle": "Fantastic Beasts and Where to Find Them",
    "type": "movie",
    "tmdbId": 259316,
    "poster": "https://image.tmdb.org/t/p/w500/fLsaFKExQt05yqjoAvKsmOMYvJR.jpg",
    "year": "2016",
    "runtime": "133m",
    "genre": "Fantasy / Adventure",
    "director": "David Yates",
    "cast": "Eddie Redmayne, Katherine Waterston, Dan Fogler, Alison Sudol, Colin Farrell, Jon Voight",
    "synopsis": "In 1926, Newt Scamander arrives at the Magical Congress of the United States of America with a magically expanded briefcase, which houses a number of dangerous creatures and their habitats. When the creatures escape from the briefcase, it sends the American wizarding authorities after Newt, and threatens to strain even further the state of magical and non-magical relations.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Fantastic Beasts: The Crimes of Grindelwald",
    "tmdbTitle": "Fantastic Beasts: The Crimes of Grindelwald",
    "type": "movie",
    "tmdbId": 338952,
    "poster": "https://image.tmdb.org/t/p/w500/fMMrl8fD9gRCFJvsx0SuFwkEOop.jpg",
    "year": "2018",
    "runtime": "134m",
    "genre": "Fantasy / Adventure",
    "director": "David Yates",
    "cast": "Eddie Redmayne, Katherine Waterston, Dan Fogler, Alison Sudol, Johnny Depp, Jude Law",
    "synopsis": "Gellert Grindelwald has escaped imprisonment and has begun gathering followers to his cause—elevating wizards above all non-magical beings. The only one capable of putting a stop to him is the wizard he once called his closest friend, Albus Dumbledore. However, Dumbledore will need to seek help from the wizard who had thwarted Grindelwald once before, his former student Newt Scamander, who agrees to help, unaware of the dangers that lie ahead. Lines are drawn as love and loyalty are tested, even among the truest friends and family, in an increasingly divided wizarding world.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Fast & Furious: Fast 1",
    "type": "movie",
    "tmdbId": 9799,
    "poster": "https://image.tmdb.org/t/p/w500/gqY0ITBgT7A82poL9jv851qdnIb.jpg",
    "year": "2001",
    "runtime": "106m",
    "genre": "Action / Crime / Thriller",
    "director": "Rob Cohen",
    "cast": "Paul Walker, Vin Diesel, Michelle Rodriguez, Jordana Brewster, Rick Yune, Chad Lindberg",
    "synopsis": "Dominic Toretto is a Los Angeles street racer suspected of masterminding a series of big-rig hijackings. When undercover cop Brian O'Conner infiltrates Toretto's iconoclastic crew, he falls for Toretto's sister and must choose a side: the gang or the LAPD.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "The Fast and the Furious"
  },
  {
    "title": "Fast & Furious: Fast 10",
    "type": "movie",
    "tmdbId": 385687,
    "poster": "https://image.tmdb.org/t/p/w500/fiVW06jE7z9YnO4trhaMEdclSiC.jpg",
    "year": "2023",
    "runtime": "142m",
    "genre": "Action / Crime / Thriller",
    "director": "Louis Leterrier",
    "cast": "Vin Diesel, Michelle Rodriguez, Tyrese Gibson, Ludacris, John Cena, Nathalie Emmanuel",
    "synopsis": "Over many missions and against impossible odds, Dom Toretto and his family have outsmarted, out-nerved and outdriven every foe in their path. Now, they confront the most lethal opponent they've ever faced: A terrifying threat emerging from the shadows of the past who's fueled by blood revenge, and who is determined to shatter this family and destroy everything—and everyone—that Dom loves, forever.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Fast X"
  },
  {
    "title": "Fast & Furious: Fast 4",
    "tmdbTitle": "Fast & Furious",
    "type": "movie",
    "tmdbId": 13804,
    "poster": "https://image.tmdb.org/t/p/w500/lUtVoRukW7WNtUySwd8hWlByBds.jpg",
    "year": "2009",
    "runtime": "107m",
    "genre": "Action / Crime / Thriller",
    "director": "Justin Lin",
    "cast": "Vin Diesel, Paul Walker, Michelle Rodriguez, Jordana Brewster, John Ortiz, Laz Alonso",
    "synopsis": "When a crime brings them back to L.A., fugitive ex-con Dom Toretto reignites his feud with agent Brian O'Conner. But as they are forced to confront a shared enemy, Dom and Brian must give in to an uncertain new trust if they hope to outmaneuver him. And the two men will find the best way to get revenge: push the limits of what's possible behind the wheel.",
    "physical": [
      "Blu-ray",
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Fast & Furious: Fast 5",
    "tmdbTitle": "Fast Five",
    "type": "movie",
    "tmdbId": 51497,
    "poster": "https://image.tmdb.org/t/p/w500/gEfQjjQwY7fh5bI4GlG0RrBu7Pz.jpg",
    "year": "2011",
    "runtime": "131m",
    "genre": "Action / Thriller / Crime",
    "director": "Justin Lin",
    "cast": "Vin Diesel, Paul Walker, Jordana Brewster, Tyrese Gibson, Ludacris, Matt Schulze",
    "synopsis": "Former cop Brian O'Conner partners with ex-con Dom Toretto on the opposite side of the law. Since Brian and Mia Toretto broke Dom out of custody, they've blown across many borders to elude authorities. Now backed into a corner in Rio de Janeiro, they must pull one last job in order to gain their freedom.",
    "physical": [
      "Blu-ray",
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Fast & Furious: Fast 6",
    "tmdbTitle": "Fast & Furious 6",
    "type": "movie",
    "tmdbId": 82992,
    "poster": "https://image.tmdb.org/t/p/w500/thSmnRdrzPBBospIOJjLZBReqzo.jpg",
    "year": "2013",
    "runtime": "130m",
    "genre": "Action / Thriller / Crime",
    "director": "Justin Lin",
    "cast": "Vin Diesel, Paul Walker, Dwayne Johnson, Jordana Brewster, Michelle Rodriguez, Tyrese Gibson",
    "synopsis": "Hobbs has Dominic and Brian reassemble their crew to take down a team of mercenaries; Dominic unexpectedly gets sidetracked with facing his presumed deceased girlfriend, Letty.",
    "physical": [
      "Blu-ray",
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Fast & Furious: Fast 7",
    "tmdbTitle": "Furious 7",
    "type": "movie",
    "tmdbId": 168259,
    "poster": "https://image.tmdb.org/t/p/w500/ktofZ9Htrjiy0P6LEowsDaxd3Ri.jpg",
    "year": "2015",
    "runtime": "138m",
    "genre": "Action / Crime / Thriller",
    "director": "James Wan",
    "cast": "Vin Diesel, Paul Walker, Dwayne Johnson, Michelle Rodriguez, Tyrese Gibson, Ludacris",
    "synopsis": "Deckard Shaw seeks revenge against Dominic Toretto and his family for his comatose brother.",
    "physical": [
      "Blu-ray + DVD",
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Fast & Furious: Fast 8",
    "tmdbTitle": "The Fate of the Furious",
    "type": "movie",
    "tmdbId": 337339,
    "poster": "https://image.tmdb.org/t/p/w500/dImWM7GJqryWJO9LHa3XQ8DD5NH.jpg",
    "year": "2017",
    "runtime": "136m",
    "genre": "Action / Crime / Thriller",
    "director": "F. Gary Gray",
    "cast": "Vin Diesel, Jason Statham, Dwayne Johnson, Michelle Rodriguez, Tyrese Gibson, Ludacris",
    "synopsis": "When a mysterious woman seduces Dom into the world of crime and a betrayal of those closest to him, the crew face trials that will test them as never before.",
    "physical": [
      "Blu-ray + DVD",
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Fast & Furious: Fast 9",
    "tmdbTitle": "F9",
    "type": "movie",
    "tmdbId": 385128,
    "poster": "https://image.tmdb.org/t/p/w500/deEmLILTPejEb6OGsXRJ5MCvyDW.jpg",
    "year": "2021",
    "runtime": "143m",
    "genre": "Action / Adventure / Crime",
    "director": "Justin Lin",
    "cast": "Vin Diesel, Michelle Rodriguez, Tyrese Gibson, Ludacris, John Cena, Nathalie Emmanuel",
    "synopsis": "Dominic Toretto and his crew battle the most skilled assassin and high-performance driver they've ever encountered: his forsaken brother.",
    "physical": [
      "Blu-ray + DVD",
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Fast & Furious: Hobbs & Shaw",
    "tmdbTitle": "Fast & Furious Presents: Hobbs & Shaw",
    "type": "movie",
    "tmdbId": 384018,
    "poster": "https://image.tmdb.org/t/p/w500/qRyy2UmjC5ur9bDi3kpNNRCc5nc.jpg",
    "year": "2019",
    "runtime": "137m",
    "genre": "Action / Adventure / Comedy",
    "director": "David Leitch",
    "cast": "Dwayne Johnson, Jason Statham, Idris Elba, Vanessa Kirby, Helen Mirren, Eiza González",
    "synopsis": "Ever since US Diplomatic Security Service Agent Hobbs and lawless outcast Shaw first faced off, they just have traded smack talk and body blows. But when cyber-genetically enhanced anarchist Brixton's ruthless actions threaten the future of humanity, they join forces to defeat him.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Father Goose",
    "tmdbTitle": "Father Goose",
    "type": "movie",
    "tmdbId": 30295,
    "poster": "https://image.tmdb.org/t/p/w500/Tp4vSQef0qsI78M90SsZZLJzPE.jpg",
    "year": "1964",
    "runtime": "118m",
    "genre": "Rom-Com / Adventure / Comedy / Romance",
    "director": "Ralph Nelson",
    "cast": "Cary Grant, Leslie Caron, Trevor Howard, Jack Good, Sharyl Locke, Pip Sparke",
    "synopsis": "During World War II, South Sea beachcomber Walter Eckland is persuaded to spy on planes passing over his island. He gets more than he bargained for as schoolteacher Catherine Frenau arrives on the run from the Japanese with her pupils in tow!",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "rated": "NR"
  },
  {
    "title": "Feeling Minnesota",
    "tmdbTitle": "Feeling Minnesota",
    "type": "movie",
    "tmdbId": 12656,
    "poster": "https://image.tmdb.org/t/p/w500/fCJ5eUZw6mGS53spQxGUu7rzFm1.jpg",
    "year": "1996",
    "runtime": "99m",
    "genre": "Comedy / Drama / Thriller / Crime / Romance",
    "director": "Steven Baigelman",
    "cast": "Keanu Reeves, Cameron Diaz, Vincent D'Onofrio, Delroy Lindo, Dan Aykroyd, Courtney Love",
    "synopsis": "Sam Clayton's marriage to ex-stripper Freddie comes about when she's strong-armed into the match by Red, a club proprietor who once did her a favor. But Freddie falls in love with Jjaks, Sam's brother, and the pair tries to escape the situation together. It isn't long before both Sam and Red catch up with them, resulting in threats against the two of them -- although tension also starts to build between Sam and Red.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Ferris Bueller's Day Off",
    "tmdbTitle": "Ferris Bueller's Day Off",
    "type": "movie",
    "tmdbId": 9377,
    "poster": "https://image.tmdb.org/t/p/w500/9LTQNCvoLsKXP0LtaKAaYVtRaQL.jpg",
    "year": "1986",
    "runtime": "103m",
    "genre": "Comedy",
    "director": "John Hughes",
    "cast": "Matthew Broderick, Alan Ruck, Mia Sara, Jeffrey Jones, Jennifer Grey, Cindy Pickett",
    "synopsis": "After high school slacker Ferris Bueller successfully fakes an illness in order to skip school for the day, he goes on a series of adventures throughout Chicago with his girlfriend Sloane and best friend Cameron, all the while trying to outwit his wily school principal and fed-up sister.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Fever Pitch",
    "tmdbTitle": "Fever Pitch",
    "type": "movie",
    "tmdbId": 11431,
    "poster": "https://image.tmdb.org/t/p/w500/xwJBEOM5BVElAgQIA82KBLX10fu.jpg",
    "year": "2005",
    "runtime": "104m",
    "genre": "Romance / Comedy / Rom-Com",
    "director": "Bobby Farrelly",
    "cast": "Drew Barrymore, Jimmy Fallon, Jason Spevack, Jack Kehler, Maureen Keiller, Daniel Greene",
    "synopsis": "Lindsay is stuck in the middle of her relationship with Ben and his passion for the Boston Red Sox.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "baseball"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Field of Dreams",
    "type": "movie",
    "tmdbId": 2323,
    "poster": "https://image.tmdb.org/t/p/w500/oeM7nAw6FVFICwUaXKCRkDsKjqO.jpg",
    "year": "1989",
    "runtime": "105m",
    "genre": "Drama / Fantasy",
    "director": "Phil Alden Robinson",
    "cast": "Kevin Costner, Amy Madigan, Gaby Hoffmann, Ray Liotta, Timothy Busfield, James Earl Jones",
    "synopsis": "Ray Kinsella is an Iowa farmer who hears a mysterious voice telling him to turn his cornfield into a baseball diamond. He does, but the voice's directions don't stop -- even after the spirits of deceased ballplayers turn up to play.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "baseball"
    ],
    "tmdbTitle": "Field of Dreams",
    "rated": "PG"
  },
  {
    "title": "Fifth Element, The",
    "type": "movie",
    "tmdbId": 18,
    "poster": "https://image.tmdb.org/t/p/w500/fPtlCO1yQtnoLHOwKtWz7db6RGU.jpg",
    "year": "1997",
    "runtime": "126m",
    "genre": "Science Fiction / Action / Adventure",
    "director": "Luc Besson",
    "cast": "Bruce Willis, Milla Jovovich, Gary Oldman, Ian Holm, Chris Tucker, Luke Perry",
    "synopsis": "In 2257, a taxi driver is unintentionally given the task of saving a young girl who is part of the key that will ensure the survival of humanity.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "The Fifth Element"
  },
  {
    "title": "Fifty Shades Darker",
    "tmdbTitle": "Fifty Shades Darker",
    "type": "movie",
    "tmdbId": 341174,
    "poster": "https://image.tmdb.org/t/p/w500/w3qa274gvca9t8pkUoG8nfQgTU3.jpg",
    "year": "2017",
    "runtime": "118m",
    "genre": "Drama / Romance",
    "rated": "R",
    "director": "James Foley",
    "cast": "Dakota Johnson, Jamie Dornan, Eric Johnson, Eloise Mumford, Bella Heathcote, Rita Ora",
    "synopsis": "When a wounded Christian Grey tries to entice a cautious Ana Steele back into his life, she demands a new arrangement before she will give him another chance. As the two begin to build trust and find stability, shadowy figures from Christian’s past start to circle the couple, determined to destroy their hopes for a future together.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Fifty Shades Freed",
    "tmdbTitle": "Fifty Shades Freed",
    "type": "movie",
    "tmdbId": 337167,
    "poster": "https://image.tmdb.org/t/p/w500/jjPJ4s3DWZZvI4vw8Xfi4Vqa1Q8.jpg",
    "year": "2018",
    "runtime": "105m",
    "genre": "Drama / Romance",
    "rated": "R",
    "director": "James Foley",
    "cast": "Dakota Johnson, Jamie Dornan, Eric Johnson, Eloise Mumford, Rita Ora, Luke Grimes",
    "synopsis": "Believing they have left behind shadowy figures from their past, newlyweds Christian and Ana fully embrace an inextricable connection and shared life of luxury. But just as she steps into her role as Mrs. Grey and he relaxes into an unfamiliar stability, new threats could jeopardize their happy ending before it even begins.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Fifty Shades of Grey",
    "tmdbTitle": "Fifty Shades of Grey",
    "type": "movie",
    "tmdbId": 216015,
    "poster": "https://image.tmdb.org/t/p/w500/63kGofUkt1Mx0SIL4XI4Z5AoSgt.jpg",
    "year": "2015",
    "runtime": "125m",
    "genre": "Drama / Romance / Thriller",
    "rated": "R",
    "director": "Sam Taylor-Johnson",
    "cast": "Dakota Johnson, Jamie Dornan, Jennifer Ehle, Eloise Mumford, Victor Rasuk, Luke Grimes",
    "synopsis": "When college senior Anastasia Steele steps in for her sick roommate to interview prominent businessman Christian Grey for their campus paper, little does she realize the path her life will take. Christian, as enigmatic as he is rich and powerful, finds himself strangely drawn to Ana, and she to him. Though sexually inexperienced, Ana plunges headlong into an affair -- and learns that Christian's true sexual proclivities push the boundaries of pain and pleasure.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Fight Club",
    "tmdbTitle": "Fight Club",
    "type": "movie",
    "tmdbId": 550,
    "poster": "https://image.tmdb.org/t/p/w500/jSziioSwPVrOy9Yow3XhWIBDjq1.jpg",
    "year": "1999",
    "runtime": "139m",
    "genre": "Drama / Thriller",
    "director": "David Fincher",
    "cast": "Edward Norton, Brad Pitt, Helena Bonham Carter, Meat Loaf, Jared Leto, Zach Grenier",
    "synopsis": "A ticking-time-bomb insomniac and a slippery soap salesman channel primal male aggression into a shocking new form of therapy. Their concept catches on, with underground \"fight clubs\" forming in every town, until an eccentric gets in the way and ignites an out-of-control spiral toward oblivion.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "R"
  },
  {
    "title": "Fighter, The",
    "type": "movie",
    "tmdbId": 45317,
    "poster": "https://image.tmdb.org/t/p/w500/xfsFerGhO1h6rLk8vwLgMyQ8WVJ.jpg",
    "year": "2010",
    "runtime": "116m",
    "genre": "Drama",
    "director": "David O. Russell",
    "cast": "Mark Wahlberg, Christian Bale, Amy Adams, Melissa Leo, Mickey O'Keefe, Jack McGee",
    "synopsis": "Boxer \"Irish\" Micky Ward's unlikely road to the world light welterweight title. His Rocky-like rise was shepherded by half-brother Dicky, a boxer-turned-trainer who rebounded in life after nearly being KO'd by drugs and crime.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "The Fighter"
  },
  {
    "title": "Final Destination",
    "type": "movie",
    "tmdbId": 9532,
    "poster": "https://image.tmdb.org/t/p/w500/1mXhlQMnlfvJ2frxTjZSQNnA9Vp.jpg",
    "year": "2000",
    "runtime": "98m",
    "genre": "Horror",
    "director": "James Wong",
    "cast": "Devon Sawa, Ali Larter, Kerr Smith, Kristen Cloke, Daniel Roebuck, Roger Guenveur Smith",
    "synopsis": "After a teenager has a terrifying vision of him and his friends dying in a plane crash, he prevents the accident only to have Death hunt them down, one by one.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R",
    "tmdbTitle": "Final Destination"
  },
  {
    "title": "Final Destination 2",
    "type": "movie",
    "tmdbId": 9358,
    "poster": "https://image.tmdb.org/t/p/w500/vnFgxRlLTA9fDNcGXLiHmgwmIEo.jpg",
    "year": "2003",
    "runtime": "90m",
    "genre": "Horror / Mystery",
    "director": "David R. Ellis",
    "cast": "Ali Larter, A.J. Cook, Michael Landes, David Paetkau, James Kirk, Lynda Boyd",
    "synopsis": "When Kimberly has a violent premonition of a highway pileup she blocks the freeway, keeping a few others meant to die, safe...Or are they? The survivors mysteriously start dying and it's up to Kimberly to stop it before she's next.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R",
    "tmdbTitle": "Final Destination 2"
  },
  {
    "title": "Final Destination 3",
    "tmdbTitle": "Final Destination 3",
    "type": "movie",
    "tmdbId": 9286,
    "poster": "https://image.tmdb.org/t/p/w500/p7ARuNKUGPGvkBiDtIDvAzYzonX.jpg",
    "year": "2006",
    "runtime": "92m",
    "genre": "Horror / Mystery",
    "director": "James Wong",
    "cast": "Mary Elizabeth Winstead, Ryan Merriman, Kris Lemche, Alexz Johnson, Sam Easton, Jesse Moss",
    "synopsis": "High school senior Wendy's premonition of a deadly rollercoaster ride saves her life and a lucky few, but not from death itself — which seeks out those who escaped their fate.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Final Destination 4",
    "tmdbTitle": "The Final Destination",
    "type": "movie",
    "tmdbId": 19912,
    "poster": "https://image.tmdb.org/t/p/w500/5vxXrr1MqGsT4NNeRITpfDnl4Rq.jpg",
    "year": "2009",
    "runtime": "82m",
    "genre": "Horror / Mystery",
    "director": "David R. Ellis",
    "cast": "Bobby Campo, Shantel VanSanten, Nick Zano, Haley Webb, Mykelti Williamson, Krista Allen",
    "synopsis": "A horrifying premonition saves a young man and his friends from death during a racetrack accident but terrible fates await them nonetheless.",
    "physical": [],
    "digital": [
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Final Destination 5",
    "tmdbTitle": "Final Destination 5",
    "type": "movie",
    "tmdbId": 55779,
    "poster": "https://image.tmdb.org/t/p/w500/Akx1Po4ZLetOWfYJhQf75tbhTtK.jpg",
    "year": "2011",
    "runtime": "91m",
    "genre": "Horror / Mystery",
    "director": "Steven Quale",
    "cast": "Nicholas D'Agosto, Emma Bell, Miles Fisher, Ellen Wroe, Jacqueline MacInnes Wood, P.J. Byrne",
    "synopsis": "Death is just as omnipresent as ever, and is unleashed after one man’s premonition saves a group of coworkers from a terrifying suspension bridge collapse. But this group of unsuspecting souls was never supposed to survive, and, in a terrifying race against time, the ill-fated group frantically tries to discover a way to escape Death’s sinister agenda.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Final Destination Bloodlines",
    "tmdbTitle": "Final Destination Bloodlines",
    "type": "movie",
    "tmdbId": 574475,
    "poster": "https://image.tmdb.org/t/p/w500/6WxhEvFsauuACfv8HyoVX6mZKFj.jpg",
    "year": "2025",
    "runtime": "110m",
    "genre": "Horror / Mystery",
    "rated": "R",
    "director": "Adam Stein, Zach Lipovsky",
    "cast": "Kaitlyn Santa Juana, Teo Briones, Rya Kihlstedt, Richard Harmon, Owen Patrick Joyner, Anna Lore",
    "synopsis": "Plagued by a violent recurring nightmare, college student Stefanie heads home to track down the one person who might be able to break the cycle and save her family from the grisly demise that inevitably awaits them all.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Finding Nemo",
    "tmdbTitle": "Finding Nemo",
    "type": "movie",
    "tmdbId": 12,
    "poster": "https://image.tmdb.org/t/p/w500/eHuGQ10FUzK1mdOY69wF5pGgEf5.jpg",
    "year": "2003",
    "runtime": "100m",
    "genre": "Animation / Family / Adventure",
    "director": "Andrew Stanton",
    "cast": "Albert Brooks, Ellen DeGeneres, Alexander Gould, Willem Dafoe, Geoffrey Rush, Brad Garrett",
    "synopsis": "Nemo, an adventurous young clownfish, is unexpectedly taken from his Great Barrier Reef home to a dentist's office aquarium. It's up to his worrisome father Marlin and a friendly but forgetful fish Dory to bring Nemo home -- meeting vegetarian sharks, surfer dude turtles, hypnotic jellyfish, hungry seagulls, and more along the way.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Finding Neverland",
    "type": "movie",
    "tmdbId": 866,
    "poster": "https://image.tmdb.org/t/p/w500/A9jgLICNCEb3lvWdNaIKAG9pRdp.jpg",
    "year": "2004",
    "runtime": "106m",
    "genre": "Drama / Fantasy",
    "director": "Marc Forster",
    "cast": "Johnny Depp, Kate Winslet, Julie Christie, Dustin Hoffman, Freddie Highmore, Radha Mitchell",
    "synopsis": "During a writing slump, playwright J.M. Barrie meets a widow and her four children, all young boys—who soon become an important part of Barrie’s life and the inspiration that lead him to create his masterpiece. Peter Pan.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG",
    "tmdbTitle": "Finding Neverland"
  },
  {
    "title": "Firewall",
    "tmdbTitle": "Firewall",
    "type": "movie",
    "tmdbId": 9754,
    "poster": "https://image.tmdb.org/t/p/w500/v4HHAWJthAGxnvefLGSyeSInZZx.jpg",
    "year": "2006",
    "runtime": "105m",
    "genre": "Action / Crime / Thriller",
    "director": "Richard Loncraine",
    "cast": "Harrison Ford, Paul Bettany, Virginia Madsen, Carly Schroeder, Jimmy Bennett, Mary Lynn Rajskub",
    "synopsis": "State-of-the-art security system creator Jack Stanfield has cemented his reputation as a man who's thought of everything. But when a criminal finds a way into his personal life, everything Jack holds dear is suddenly at stake.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Flash, The",
    "tmdbTitle": "The Flash",
    "type": "movie",
    "tmdbId": 298618,
    "poster": "https://image.tmdb.org/t/p/w500/rktDFPbfHfUbArZ6OOOKsXcv0Bm.jpg",
    "year": "2023",
    "runtime": "144m",
    "genre": "Action / Science Fiction / Adventure",
    "director": "Andy Muschietti",
    "cast": "Ezra Miller, Sasha Calle, Michael Keaton, Michael Shannon, Ron Livingston, Maribel Verdú",
    "synopsis": "When his attempt to save his family inadvertently alters the future, Barry Allen becomes trapped in a reality in which General Zod has returned and there are no Super Heroes to turn to. In order to save the world that he is in and return to the future that he knows, Barry's only hope is to race for his life. But will making the ultimate sacrifice be enough to reset the universe?",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Flashdance",
    "type": "movie",
    "tmdbId": 535,
    "poster": "https://image.tmdb.org/t/p/w500/ziiy6ORt8BlxWFXskBChBMInvDA.jpg",
    "year": "1983",
    "runtime": "95m",
    "genre": "Drama / Romance",
    "director": "Adrian Lyne",
    "cast": "Jennifer Beals, Michael Nouri, Sunny Johnson, Kyle T. Heffner, Cynthia Rhodes, Lee Ving",
    "synopsis": "Alex Owens, a young woman juggling between two odd jobs, aspires to become a successful ballet dancer. Nick, who is her boss and lover, supports and encourages her to fulfil her dream.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Flashdance"
  },
  {
    "title": "Fool's Gold",
    "tmdbTitle": "Fool's Gold",
    "type": "movie",
    "tmdbId": 8676,
    "poster": "https://image.tmdb.org/t/p/w500/f4djEBW3nyGRPLTcDlWYyaO43mx.jpg",
    "year": "2008",
    "runtime": "112m",
    "genre": "Adventure / Romance / Comedy / Rom-Com",
    "director": "Andy Tennant",
    "cast": "Matthew McConaughey, Kate Hudson, Donald Sutherland, Alexis Dziena, Ewen Bremner, Ray Winstone",
    "synopsis": "Treasure hunter Ben \"Finn\" Finnegan has sunk his marriage to Tess and his trusty boat in his obsessive quest to find the legendary Queen's Dowry. When he finds a vital clue that may finally pinpoint the treasure's whereabouts, he drags Tess and her boss, billionaire Nigel Honeycutt, along on the hunt. But Finn is not the only one interested in the gold; his former mentor-turned-enemy Moe Fitch, hired by rapper-turned-gangster Bigg Bunny, will stop at nothing to beat him to it.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "For Love of the Game",
    "tmdbTitle": "For Love of the Game",
    "type": "movie",
    "tmdbId": 10390,
    "poster": "https://image.tmdb.org/t/p/w500/vkeKxoSXE1qMArcFNTNBBH8TjKZ.jpg",
    "year": "1999",
    "runtime": "138m",
    "genre": "Rom-Com / Drama / Romance",
    "director": "Sam Raimi",
    "cast": "Kevin Costner, Kelly Preston, John C. Reilly, Jena Malone, Brian Cox, J.K. Simmons",
    "synopsis": "A baseball legend almost finished with his distinguished career at the age of forty has one last chance to prove who he is, what he is capable of, and win the heart of the woman he has loved for the past four years.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "baseball"
    ],
    "rated": "PG-13"
  },
  {
    "title": "For Love or Money",
    "tmdbTitle": "For Love or Money",
    "type": "movie",
    "tmdbId": 9024,
    "poster": "https://image.tmdb.org/t/p/w500/cXkkdmC0EJxZ1JuN1RBHwqktxiT.jpg",
    "year": "1993",
    "runtime": "94m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Barry Sonnenfeld",
    "cast": "Michael J. Fox, Gabrielle Anwar, Anthony Higgins, Fyvush Finkel, Sandra Reaves-Phillips, LaChanze",
    "synopsis": "New York concierge Doug Ireland wants to go into business for himself and refurbish a hotel on Roosevelt Island, N.Y., but he needs an investor. With a few weeks left before his option on the site runs out, Doug agrees to help wealthy Christian Hanover conceal his affair with salesgirl Andy Hart from his wife. Despite his own attraction to Andy, Doug tries to stay focused on getting Christian to invest $3 million in his project.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG"
  },
  {
    "title": "Forgetting Sarah Marshall",
    "tmdbTitle": "Forgetting Sarah Marshall",
    "type": "movie",
    "tmdbId": 9870,
    "poster": "https://image.tmdb.org/t/p/w500/d4elOzyhNWVlxpG7BwigrumkFTe.jpg",
    "year": "2008",
    "runtime": "111m",
    "genre": "Comedy / Romance / Drama / Rom-Com",
    "director": "Nicholas Stoller",
    "cast": "Jason Segel, Kristen Bell, Mila Kunis, Russell Brand, Bill Hader, Jonah Hill",
    "synopsis": "When actress Sarah Marshall dumps aspiring musician Peter Bretter for rock star Aldous Snow, Peter's world comes crashing down. His best friend Brian suggests that Peter should get away from everything and to fly off to Hawaii to escape all his problems. After arriving in Hawaii and meeting the beautiful receptionist Rachel Jansen, Peter is shocked to see not only Aldous in Hawaii, but also Sarah.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Four Brothers",
    "tmdbTitle": "Four Brothers",
    "type": "movie",
    "tmdbId": 8292,
    "poster": "https://image.tmdb.org/t/p/w500/8cO39cnWSZQi2ncPG5TxL3YRzKc.jpg",
    "year": "2005",
    "runtime": "109m",
    "genre": "Action / Crime",
    "director": "John Singleton",
    "cast": "Mark Wahlberg, Tyrese Gibson, André 3000, Garrett Hedlund, Terrence Howard, Josh Charles",
    "synopsis": "Four adopted brothers return to their Detroit hometown when their mother is murdered and vow to exact revenge on the killers.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Four Christmases",
    "tmdbTitle": "Four Christmases",
    "type": "movie",
    "tmdbId": 12193,
    "poster": "https://image.tmdb.org/t/p/w500/zixj44TC7rwzpxtJAG5OzFJnEqe.jpg",
    "year": "2008",
    "runtime": "88m",
    "genre": "Comedy / Romance / Drama / Rom-Com",
    "director": "Seth Gordon",
    "cast": "Vince Vaughn, Reese Witherspoon, Robert Duvall, Sissy Spacek, Mary Steenburgen, Jon Voight",
    "synopsis": "Brad and Kate have made something of an art form out of avoiding their families during the holidays, but this year their foolproof plan is about go bust -- big time. Stuck at the city airport after all departing flights are canceled, the couple is embarrassed to see their ruse exposed to the world by an overzealous television reporter. Now, Brad and Kate are left with precious little choice other than to swallow their pride and suffer the rounds.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "christmas"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Fox and the Hound, The",
    "tmdbTitle": "The Fox and the Hound",
    "type": "movie",
    "tmdbId": 10948,
    "poster": "https://image.tmdb.org/t/p/w500/aC3k6XBaYnulGSkK8263ABjU3Md.jpg",
    "year": "1981",
    "runtime": "82m",
    "genre": "Adventure / Animation / Drama / Family",
    "director": "Richard Rich, Art Stevens",
    "cast": "Mickey Rooney, Kurt Russell, Pearl Bailey, Jack Albertson, Sandy Duncan, Jeanette Nolan",
    "synopsis": "When a feisty little fox named Tod is adopted into a farm family, he quickly becomes friends with a fun and adorable hound puppy named Copper. Life is full of hilarious adventures until Copper is expected to take on his role as a hunting dog -- and the object of his search is his best friend!",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Fred Claus",
    "tmdbTitle": "Fred Claus",
    "type": "movie",
    "tmdbId": 5375,
    "poster": "https://image.tmdb.org/t/p/w500/9gATbvoRMxVeoHInwS8nR0KZMVc.jpg",
    "year": "2007",
    "runtime": "115m",
    "genre": "Action / Comedy / Drama",
    "director": "David Dobkin",
    "cast": "Vince Vaughn, Paul Giamatti, John Michael Higgins, Miranda Richardson, Rachel Weisz, Kathy Bates",
    "synopsis": "Fred Claus and Santa Claus have been estranged brothers for many years. Now Fred must reconcile his differences with his brother whom he believes overshadows him. When an efficiency expert assesses the workings at the North Pole and threatens to shut Santa down, Fred must help his brother to save Christmas.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "christmas"
    ],
    "rated": "PG"
  },
  {
    "title": "Frequency",
    "tmdbTitle": "Frequency",
    "type": "movie",
    "tmdbId": 10559,
    "poster": "https://image.tmdb.org/t/p/w500/aFuw2yow5Og0e2M7uEHQtpS5GPz.jpg",
    "year": "2000",
    "runtime": "118m",
    "genre": "Science Fiction / Crime / Thriller",
    "director": "Gregory Hoblit",
    "cast": "Dennis Quaid, Jim Caviezel, Shawn Doyle, Elizabeth Mitchell, Andre Braugher, Noah Emmerich",
    "synopsis": "When a rare phenomenon gives police officer John Sullivan the chance to speak to his father, 30 years in the past, he takes the opportunity to prevent his dad's tragic death.  After his actions inadvertently give rise to a series of brutal murders he and his father must find a way to fix the consequences of altering time.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Friends - Complete Eighth Season",
    "tmdbTitle": "Friends",
    "type": "tv",
    "tmdbId": 1668,
    "poster": "https://image.tmdb.org/t/p/w500/2koX1xLkpTQM4IZebYvKysFW1Nh.jpg",
    "year": "1994",
    "runtime": "",
    "genre": "Comedy",
    "director": "Marta Kauffman, David Crane",
    "cast": "Jennifer Aniston, Courteney Cox, Lisa Kudrow, Matt LeBlanc, Matthew Perry, David Schwimmer",
    "synopsis": "Six young people from New York City, on their own and struggling to survive in the real world, find the companionship, comfort and support they get from each other to be the perfect antidote to the pressures of life.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Friends - Complete Fifth Season",
    "tmdbTitle": "Friends",
    "type": "tv",
    "tmdbId": 1668,
    "poster": "https://image.tmdb.org/t/p/w500/aEwLXWbo6gV1TNIv9veu4rRwsPZ.jpg",
    "year": "1998",
    "runtime": "",
    "genre": "Comedy",
    "director": "",
    "cast": "Jennifer Aniston, Courteney Cox, Lisa Kudrow, Matt LeBlanc, Matthew Perry, David Schwimmer",
    "synopsis": "Six young people from New York City, on their own and struggling to survive in the real world, find the companionship, comfort and support they get from each other to be the perfect antidote to the pressures of life.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Friends - Complete First Season",
    "tmdbTitle": "Friends",
    "type": "tv",
    "tmdbId": 1668,
    "poster": "https://image.tmdb.org/t/p/w500/odCW88Cq5hAF0ZFVOkeJmeQv1nV.jpg",
    "year": "1994",
    "runtime": "",
    "genre": "Comedy",
    "director": "",
    "cast": "Jennifer Aniston, Courteney Cox, Lisa Kudrow, Matt LeBlanc, Matthew Perry, David Schwimmer",
    "synopsis": "Six young people from New York City, on their own and struggling to survive in the real world, find the companionship, comfort and support they get from each other to be the perfect antidote to the pressures of life.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Friends - Complete Fourth Season",
    "tmdbTitle": "Friends",
    "type": "tv",
    "tmdbId": 1668,
    "poster": "https://image.tmdb.org/t/p/w500/3WdH3FNMXgp3Qlx21T7kwKS8Mtc.jpg",
    "year": "1997",
    "runtime": "",
    "genre": "Comedy",
    "director": "",
    "cast": "Jennifer Aniston, Courteney Cox, Lisa Kudrow, Matt LeBlanc, Matthew Perry, David Schwimmer",
    "synopsis": "Six young people from New York City, on their own and struggling to survive in the real world, find the companionship, comfort and support they get from each other to be the perfect antidote to the pressures of life.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Friends - Complete Ninth Season",
    "tmdbTitle": "Friends",
    "type": "tv",
    "tmdbId": 1668,
    "poster": "https://image.tmdb.org/t/p/w500/1IvIdN4I5jJ0bwC3BkmDCy4pQ9j.jpg",
    "year": "2002",
    "runtime": "",
    "genre": "Comedy",
    "director": "",
    "cast": "Jennifer Aniston, Courteney Cox, Lisa Kudrow, Matt LeBlanc, Matthew Perry, David Schwimmer",
    "synopsis": "Six young people from New York City, on their own and struggling to survive in the real world, find the companionship, comfort and support they get from each other to be the perfect antidote to the pressures of life.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Friends - Complete Second Season",
    "tmdbTitle": "Friends",
    "type": "tv",
    "tmdbId": 1668,
    "poster": "https://image.tmdb.org/t/p/w500/kC9VHoMh1KkoAYfsY3QlHpZRxDy.jpg",
    "year": "1995",
    "runtime": "",
    "genre": "Comedy",
    "director": "",
    "cast": "Jennifer Aniston, Courteney Cox, Lisa Kudrow, Matt LeBlanc, Matthew Perry, David Schwimmer",
    "synopsis": "Six young people from New York City, on their own and struggling to survive in the real world, find the companionship, comfort and support they get from each other to be the perfect antidote to the pressures of life.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Friends - Complete Seventh Season",
    "tmdbTitle": "Friends",
    "type": "tv",
    "tmdbId": 1668,
    "poster": "https://image.tmdb.org/t/p/w500/yvUZVChjOnqCjB9rjdEqEmpDdnQ.jpg",
    "year": "2000",
    "runtime": "",
    "genre": "Comedy",
    "director": "",
    "cast": "Jennifer Aniston, Courteney Cox, Lisa Kudrow, Matt LeBlanc, Matthew Perry, David Schwimmer",
    "synopsis": "Six young people from New York City, on their own and struggling to survive in the real world, find the companionship, comfort and support they get from each other to be the perfect antidote to the pressures of life.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Friends - Complete Sixth Season",
    "tmdbTitle": "Friends",
    "type": "tv",
    "tmdbId": 1668,
    "poster": "https://image.tmdb.org/t/p/w500/7EU6bV6d8j1Xbc1F8QoNkOZrpsi.jpg",
    "year": "1999",
    "runtime": "",
    "genre": "Comedy",
    "director": "",
    "cast": "Jennifer Aniston, Courteney Cox, Lisa Kudrow, Matt LeBlanc, Matthew Perry, David Schwimmer",
    "synopsis": "Six young people from New York City, on their own and struggling to survive in the real world, find the companionship, comfort and support they get from each other to be the perfect antidote to the pressures of life.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Friends - Complete Tenth Season",
    "tmdbTitle": "Friends",
    "type": "tv",
    "tmdbId": 1668,
    "poster": "https://image.tmdb.org/t/p/w500/67ETB6XIqYc5vZkyAjN8XINOX5i.jpg",
    "year": "2003",
    "runtime": "",
    "genre": "Comedy",
    "director": "",
    "cast": "Jennifer Aniston, Courteney Cox, Lisa Kudrow, Matt LeBlanc, Matthew Perry, David Schwimmer",
    "synopsis": "Six young people from New York City, on their own and struggling to survive in the real world, find the companionship, comfort and support they get from each other to be the perfect antidote to the pressures of life.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Friends - Complete Third Season",
    "tmdbTitle": "Friends",
    "type": "tv",
    "tmdbId": 1668,
    "poster": "https://image.tmdb.org/t/p/w500/n9u4pslqb6tpiLc8soldL5IbAyG.jpg",
    "year": "1996",
    "runtime": "",
    "genre": "Comedy",
    "director": "",
    "cast": "Jennifer Aniston, Courteney Cox, Lisa Kudrow, Matt LeBlanc, Matthew Perry, David Schwimmer",
    "synopsis": "Six young people from New York City, on their own and struggling to survive in the real world, find the companionship, comfort and support they get from each other to be the perfect antidote to the pressures of life.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Friends with Benefits",
    "tmdbTitle": "Friends with Benefits",
    "type": "movie",
    "tmdbId": 50544,
    "poster": "https://image.tmdb.org/t/p/w500/nKhhDFCdzxeJ3GUunQ570LDpUkz.jpg",
    "year": "2011",
    "runtime": "109m",
    "genre": "Rom-Com / Romance / Comedy",
    "director": "Will Gluck",
    "cast": "Justin Timberlake, Mila Kunis, Jenna Elfman, Patricia Clarkson, Woody Harrelson, Richard Jenkins",
    "synopsis": "Dylan is done with relationships. Jamie decides to stop buying into the Hollywood clichés of true love. When the two become friends they decide to try something new and take advantage of their mutual attraction - but without any emotional attachment.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [],
    "rated": "R"
  },
  {
    "title": "Frosty Returns",
    "type": "movie",
    "tmdbId": 28042,
    "poster": "https://image.tmdb.org/t/p/w500/r4XMrwhhhic6W6LvxBTxzs8kXlt.jpg",
    "year": "1992",
    "runtime": "24m",
    "genre": "Animation / Family / TV Movie",
    "director": "Evert Brown, Bill Melendez",
    "cast": "Jonathan Winters, John Goodman, Elisabeth Moss, Brian Doyle-Murray, Jan Hooks, Andrea Martin",
    "synopsis": "Mr. Twitchell, a greedy old businessman, has invented Summer Wheeze: a spray that instantly removes snow and slush! Now Holly has to keep Frosty from melting, and convince everybody that snow's actually a good thing.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "christmas",
      "animated"
    ],
    "rated": "G",
    "tmdbTitle": "Frosty Returns"
  },
  {
    "title": "Frosty the Snowman",
    "type": "movie",
    "tmdbId": 13675,
    "poster": "https://image.tmdb.org/t/p/w500/gw7ie4W3iW8nefnZ4kuw8dgYNM2.jpg",
    "year": "1969",
    "runtime": "25m",
    "genre": "Family / Animation / TV Movie",
    "director": "Jules Bass",
    "cast": "Jimmy Durante, Billy De Wolfe, Jackie Vernon, Paul Frees, June Foray, Suzanne Davidson",
    "synopsis": "A discarded silk top-hat becomes the focus of a struggle between a washed-up stage magician and a group of schoolchildren, after it magically brings a snowman to life. Realizing that newly-living Frosty will melt in spring unless he takes refuge in a colder climate, the magic snowman and Karen, a young girl whom he befriends, stow away on a freight train headed for the North Pole. Little do they know that the magician is following them, and he wants his hat back!",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated",
      "christmas"
    ],
    "tmdbTitle": "Frosty the Snowman",
    "rated": "NR"
  },
  {
    "title": "Frozen",
    "tmdbTitle": "Frozen",
    "type": "movie",
    "tmdbId": 109445,
    "poster": "https://image.tmdb.org/t/p/w500/itAKcobTYGpYT8Phwjd8c9hleTo.jpg",
    "year": "2013",
    "runtime": "102m",
    "genre": "Animation / Family / Adventure / Fantasy",
    "director": "Chris Buck, Jennifer Lee",
    "cast": "Kristen Bell, Idina Menzel, Jonathan Groff, Josh Gad, Santino Fontana, Alan Tudyk",
    "synopsis": "Young princess Anna of Arendelle dreams about finding true love at her sister Elsa’s coronation. Fate takes her on a dangerous journey in an attempt to end the eternal winter that has fallen over the kingdom. She's accompanied by ice delivery man Kristoff, his reindeer Sven, and snowman Olaf. On an adventure where she will find out what friendship, courage, family, and true love really means.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "animated"
    ],
    "rated": "PG"
  },
  {
    "title": "Fugitive, The",
    "tmdbTitle": "The Fugitive",
    "type": "movie",
    "tmdbId": 5503,
    "poster": "https://image.tmdb.org/t/p/w500/b3rEtLKyOnF89mcK75GXDXdmOEf.jpg",
    "year": "1993",
    "runtime": "131m",
    "genre": "Action / Thriller / Drama",
    "director": "Andrew Davis",
    "cast": "Harrison Ford, Tommy Lee Jones, Joe Pantoliano, Jeroen Krabbé, Daniel Roebuck, L. Scott Caldwell",
    "synopsis": "Wrongfully convicted of murdering his wife and sentenced to death, Richard Kimble escapes from the law in an attempt to find the real killer and clear his name.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Full Metal Jacket",
    "tmdbTitle": "Full Metal Jacket",
    "type": "movie",
    "tmdbId": 600,
    "poster": "https://image.tmdb.org/t/p/w500/kMKyx1k8hWWscYFnPbnxxN4Eqo4.jpg",
    "year": "1987",
    "runtime": "117m",
    "genre": "Drama / War",
    "director": "Stanley Kubrick",
    "cast": "Matthew Modine, Adam Baldwin, Vincent D'Onofrio, R. Lee Ermey, Dorian Harewood, Kevyn Major Howard",
    "synopsis": "A pragmatic U.S. Marine observes the dehumanizing effects the U.S.-Vietnam War has on his fellow recruits from their brutal boot camp training to the bloody street fighting in Hue.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Fun with Dick and Jane",
    "tmdbTitle": "Fun with Dick and Jane",
    "type": "movie",
    "tmdbId": 7552,
    "poster": "https://image.tmdb.org/t/p/w500/xTcIPKpzCqQUQixNPS0Rb7HPEAf.jpg",
    "year": "2005",
    "runtime": "90m",
    "genre": "Comedy / Crime",
    "director": "Dean Parisot",
    "cast": "Jim Carrey, Téa Leoni, Alec Baldwin, Richard Jenkins, John Michael Higgins, Angie Harmon",
    "synopsis": "After Dick Harper loses his job at Globodyne in an Enron-esque collapse, he and his wife, Jane, turn to crime in order to handle the massive debt they now face. Two intelligent people, Dick and Jane actually get pretty good at robbing people and even enjoy it – but they have second thoughts when they're reminded that crime can hurt innocent people. When the couple hears that Globodyne boss Jack McCallister actually swindled the company, they plot revenge.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Funny Face",
    "tmdbTitle": "Funny Face",
    "type": "movie",
    "tmdbId": 13320,
    "poster": "https://image.tmdb.org/t/p/w500/tzTjalpIz6NyFrWPPlOBFoBjb7z.jpg",
    "year": "1957",
    "runtime": "103m",
    "genre": "Music / Comedy / Romance / Rom-Com",
    "rated": "NR",
    "director": "Stanley Donen",
    "cast": "Audrey Hepburn, Fred Astaire, Kay Thompson, Michel Auclair, Robert Flemyng, Dovima",
    "synopsis": "A shy Greenwich Village book clerk is discovered by a fashion photographer and whisked off to Paris where she becomes a reluctant model.",
    "physical": [],
    "digital": [
      "Fandango"
    ]
  },
  {
    "title": "Furious, The",
    "tmdbTitle": "The Furious",
    "type": "movie",
    "tmdbId": 1280738,
    "poster": "https://image.tmdb.org/t/p/w500/ivQ1Z3lI1xWvAeGDHBw3CCYZDGJ.jpg",
    "year": "2026",
    "runtime": "113m",
    "genre": "Action / Crime / Thriller",
    "rated": "R",
    "director": "Kenji Tanigaki",
    "cast": "Xie Miao, Joe Taslim, Yang Enyou, Yayan Ruhian, JeeJa Yanin, Brian Le",
    "synopsis": "When Wang Wei's daughter is abducted by a criminal organization and law enforcement declines to intervene due to corruption, Wei embarks on a solo mission to find her. His sole ally is Navin, a determined journalist whose wife has also mysteriously disappeared. Together, this improbable pair confronts the kidnappers in a fierce martial arts confrontation, driven by an intense desire for retribution.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "G.I. Joe: Retaliation",
    "type": "movie",
    "tmdbId": 72559,
    "poster": "https://image.tmdb.org/t/p/w500/3rWIZMzTKcCtV0eHJ70Z4Ru659f.jpg",
    "year": "2013",
    "runtime": "110m",
    "genre": "Action / Science Fiction / Adventure / Thriller",
    "director": "Jon M. Chu",
    "cast": "Dwayne Johnson, Bruce Willis, Jonathan Pryce, Adrianne Palicki, Ray Park, Ray Stevenson",
    "synopsis": "Framed for crimes against the country, the G.I. Joe team is terminated by Presidential order. This forces the G.I. Joes into not only fighting their mortal enemy Cobra; they are forced to contend with threats from within the government that jeopardize their very existence.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13",
    "tmdbTitle": "G.I. Joe: Retaliation"
  },
  {
    "title": "G.I. Joe: The Rise of Cobra",
    "type": "movie",
    "tmdbId": 14869,
    "poster": "https://image.tmdb.org/t/p/w500/mc9b25IAprHfsaOz0wTshOwGHcY.jpg",
    "year": "2009",
    "runtime": "118m",
    "genre": "Adventure / Action / Thriller / Science Fiction",
    "director": "Stephen Sommers",
    "cast": "Adewale Akinnuoye-Agbaje, Christopher Eccleston, Lee Byung-hun, Joseph Gordon-Levitt, Sienna Miller, Rachel Nichols",
    "synopsis": "From the Egyptian desert to deep below the polar ice caps, the elite G.I. JOE team uses the latest in next-generation spy and military equipment to fight the corrupt arms dealer Destro and the growing threat of the mysterious Cobra organization to prevent them from plunging the world into chaos.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "G.I. Joe: The Rise of Cobra"
  },
  {
    "title": "Game Night",
    "tmdbTitle": "Game Night",
    "type": "movie",
    "tmdbId": 445571,
    "poster": "https://image.tmdb.org/t/p/w500/85R8LMyn9f2Lev2YPBF8Nughrkv.jpg",
    "year": "2018",
    "runtime": "100m",
    "genre": "Mystery / Comedy / Crime",
    "director": "John Francis Daley, Jonathan Goldstein",
    "cast": "Jason Bateman, Rachel McAdams, Kyle Chandler, Sharon Horgan, Billy Magnussen, Lamorne Morris",
    "synopsis": "Max and Annie's weekly game night gets kicked up a notch when Max's brother Brooks arranges a murder mystery party -- complete with fake thugs and federal agents. So when Brooks gets kidnapped, it's all supposed to be part of the game. As the competitors set out to solve the case, they start to learn that neither the game nor Brooks are what they seem to be. The friends soon find themselves in over their heads as each twist leads to another unexpected turn over the course of one chaotic night.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Gamer",
    "tmdbTitle": "Gamer",
    "type": "movie",
    "tmdbId": 18501,
    "poster": "https://image.tmdb.org/t/p/w500/d5BTNmr87p7EvguTFW72vlL9l9H.jpg",
    "year": "2009",
    "runtime": "95m",
    "genre": "Action / Thriller / Science Fiction",
    "director": "Brian Taylor",
    "cast": "Gerard Butler, Amber Valletta, Michael C. Hall, Kyra Sedgwick, Logan Lerman, Alison Lohman",
    "synopsis": "Mind-control technology has taken society by a storm, a multiplayer on-line game called \"Slayers\" allows players to control human prisoners in mass-scale. Simon controls Kable, the online champion of the game. Kable's ultimate challenge becomes regaining his identity and independence by defeating the game's mastermind.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Garfield: The Movie",
    "tmdbTitle": "Garfield",
    "type": "movie",
    "tmdbId": 8920,
    "poster": "https://image.tmdb.org/t/p/w500/vqwTSWNLyH55g8kBT61s2DgNYEp.jpg",
    "year": "2004",
    "runtime": "80m",
    "genre": "Comedy / Family",
    "director": "Peter Hewitt",
    "cast": "Bill Murray, Breckin Meyer, Jennifer Love Hewitt, Stephen Tobolowsky, Evan Arnold, Mark Christopher Lawrence",
    "synopsis": "Garfield, the fat, lazy, lasagna lover, has everything a cat could want. But when Jon, in an effort to impress the Liz - the vet and an old high-school crush - adopts a dog named Odie and brings him home, Garfield gets the one thing he doesn't want. Competition.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG"
  },
  {
    "title": "Gentlemen, The",
    "type": "movie",
    "tmdbId": 522627,
    "poster": "https://image.tmdb.org/t/p/w500/jtrhTYB7xSrJxR1vusu99nvnZ1g.jpg",
    "year": "2020",
    "runtime": "113m",
    "genre": "Action / Comedy / Crime",
    "director": "Guy Ritchie",
    "cast": "Matthew McConaughey, Charlie Hunnam, Michelle Dockery, Jeremy Strong, Lyne Renee, Colin Farrell",
    "synopsis": "American expat Mickey Pearson has built a highly profitable marijuana empire in London. When word gets out that he’s looking to cash out of the business forever it triggers plots, schemes, bribery and blackmail in an attempt to steal his domain out from under him.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "The Gentlemen"
  },
  {
    "title": "Get Shorty",
    "tmdbTitle": "Get Shorty",
    "type": "movie",
    "tmdbId": 8012,
    "poster": "https://image.tmdb.org/t/p/w500/r82SdPhg4fnIcLt0ogIjQxqjdcO.jpg",
    "year": "1995",
    "runtime": "105m",
    "genre": "Comedy / Thriller / Crime",
    "director": "Barry Sonnenfeld",
    "cast": "John Travolta, Gene Hackman, Rene Russo, Danny DeVito, Dennis Farina, Delroy Lindo",
    "synopsis": "Chili Palmer is a Miami mobster who gets sent to L.A. to collect a bad debt from Harry Zimm, a Hollywood producer who specializes in cheesy horror films. When Chili meets Harry's leading lady, the romantic sparks fly. After pitching his own life story as a movie idea, Chili learns that being a mobster and being a Hollywood producer really aren't all that different.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [],
    "rated": "R"
  },
  {
    "title": "Get Smart",
    "tmdbTitle": "Get Smart",
    "type": "movie",
    "tmdbId": 11665,
    "poster": "https://image.tmdb.org/t/p/w500/sZUjbtUS8qxXp4mj90evnqPJqX7.jpg",
    "year": "2008",
    "runtime": "110m",
    "genre": "Action / Comedy / Thriller",
    "director": "Peter Segal",
    "cast": "Steve Carell, Anne Hathaway, Dwayne Johnson, Alan Arkin, Terence Stamp, James Caan",
    "synopsis": "When members of the nefarious crime syndicate KAOS attack the U.S. spy agency Control and the identities of secret agents are compromised, the Chief has to promote hapless but eager analyst Maxwell Smart to field agent. He is partnered with veteran and capable Agent 99, the only spy whose cover remains intact. Can they work together to thwart the evil world-domination plans of KAOS and its crafty operative?",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Ghost",
    "tmdbTitle": "Ghost",
    "type": "movie",
    "tmdbId": 251,
    "poster": "https://image.tmdb.org/t/p/w500/w9RaPHov8oM5cnzeE27isnFMsvS.jpg",
    "year": "1990",
    "runtime": "127m",
    "genre": "Rom-Com / Fantasy / Romance / Thriller",
    "director": "Jerry Zucker",
    "cast": "Patrick Swayze, Demi Moore, Whoopi Goldberg, Tony Goldwyn, Vincent Schiavelli, Rick Aviles",
    "synopsis": "After a young man is murdered, his spirit stays behind to warn his lover of impending danger, with the help of a reluctant psychic.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Ghost Town",
    "tmdbTitle": "Ghost Town",
    "type": "movie",
    "tmdbId": 12797,
    "poster": "https://image.tmdb.org/t/p/w500/b8VS14DwpLlugTxVWSllYU0Gjn5.jpg",
    "year": "2008",
    "runtime": "102m",
    "genre": "Comedy / Romance / Drama / Fantasy / Rom-Com",
    "director": "David Koepp",
    "cast": "Ricky Gervais, Greg Kinnear, Téa Leoni, Billy Campbell, Aasif Mandvi, Dana Ivey",
    "synopsis": "Bertram Pincus, a cranky, people-hating Manhattan dentist, develops the unwelcome ability to see dead people. Really annoying dead people. Even worse, they all want something from him, particularly Frank Herlihy, a smooth-talking ghost, who pesters him into a romantic scheme involving his widow Gwen. They are soon entangled in a hilarious predicament between the now and the hereafter!",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Ghostbusters",
    "type": "movie",
    "tmdbId": 620,
    "poster": "https://image.tmdb.org/t/p/w500/7E8nLijS9AwwUEPu2oFYOVKhdFA.jpg",
    "year": "1984",
    "runtime": "105m",
    "genre": "Comedy / Fantasy",
    "director": "Ivan Reitman",
    "cast": "Bill Murray, Dan Aykroyd, Sigourney Weaver, Harold Ramis, Rick Moranis, Annie Potts",
    "synopsis": "After losing their university jobs, three parapsychologists start a ghost-catching business in New York City and uncover a supernatural threat that could destroy the world.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Prime"
    ],
    "rated": "PG",
    "tmdbTitle": "Ghostbusters"
  },
  {
    "title": "Ghostbusters",
    "type": "movie",
    "tmdbId": 43074,
    "poster": "https://image.tmdb.org/t/p/w500/wJmWliwXIgZOCCVOcGRBhce7xPS.jpg",
    "year": "2016",
    "runtime": "117m",
    "genre": "Action / Fantasy / Comedy",
    "director": "Paul Feig",
    "cast": "Kristen Wiig, Melissa McCarthy, Kate McKinnon, Leslie Jones, Chris Hemsworth, Neil Casey",
    "synopsis": "Following a ghost invasion of Manhattan, paranormal enthusiasts Erin Gilbert and Abby Yates, nuclear engineer Jillian Holtzmann, and subway worker Patty Tolan band together to stop the otherworldly threat.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Ghostbusters"
  },
  {
    "title": "Ghostbusters II",
    "type": "movie",
    "tmdbId": 2978,
    "poster": "https://image.tmdb.org/t/p/w500/iUZPi31KDP0n5ycpycEsvl51BdV.jpg",
    "year": "1989",
    "runtime": "108m",
    "genre": "Comedy / Fantasy",
    "director": "Ivan Reitman",
    "cast": "Bill Murray, Dan Aykroyd, Sigourney Weaver, Harold Ramis, Ernie Hudson, Rick Moranis",
    "synopsis": "The discovery of a massive river of ectoplasm and a resurgence of spectral activity allows the staff of Ghostbusters to revive the business.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG",
    "tmdbTitle": "Ghostbusters II"
  },
  {
    "title": "Ghostbusters: Afterlife",
    "tmdbTitle": "Ghostbusters: Afterlife",
    "type": "movie",
    "tmdbId": 425909,
    "poster": "https://image.tmdb.org/t/p/w500/sg4xJaufDiQl7caFEskBtQXfD4x.jpg",
    "year": "2021",
    "runtime": "124m",
    "genre": "Fantasy / Comedy / Adventure",
    "director": "Jason Reitman",
    "cast": "Mckenna Grace, Finn Wolfhard, Carrie Coon, Paul Rudd, Logan Kim, Celeste O'Connor",
    "synopsis": "When single mom Callie and her two kids Trevor and Phoebe arrive in a small Oklahoma town, they begin to discover their connection to the original Ghostbusters and the secret legacy their grandfather left behind.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Gift, The",
    "tmdbTitle": "The Gift",
    "type": "movie",
    "tmdbId": 2046,
    "poster": "https://image.tmdb.org/t/p/w500/nQdBE1P0r4ZrgGqy5EX8sL2kXG6.jpg",
    "year": "2000",
    "runtime": "112m",
    "genre": "Horror / Drama / Thriller / Mystery",
    "director": "Sam Raimi",
    "cast": "Cate Blanchett, Giovanni Ribisi, Keanu Reeves, Katie Holmes, Greg Kinnear, Hilary Swank",
    "synopsis": "Annie Wilson, young widow and mother of three, makes her living foretelling others' futures⁠—though her own has become cloudier than even she can see. Threatened by a client's violent husband and plagued by visions of a missing local woman, Annie finds herself pulled into a thicket of lies and deception in which her extraordinary gift may ultimately get her killed.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Girl with the Dragon Tattoo, The",
    "tmdbTitle": "The Girl with the Dragon Tattoo",
    "type": "movie",
    "tmdbId": 65754,
    "poster": "https://image.tmdb.org/t/p/w500/8bokS83zGdhaXgN9tjidUKmAftW.jpg",
    "year": "2011",
    "runtime": "158m",
    "genre": "Thriller / Crime / Mystery",
    "director": "David Fincher",
    "cast": "Daniel Craig, Rooney Mara, Christopher Plummer, Stellan Skarsgård, Robin Wright, Yorick van Wageningen",
    "synopsis": "Disgraced journalist Mikael Blomkvist investigates the disappearance of a weary patriarch's niece from 40 years ago. He is aided by the pierced, tattooed, punk computer hacker named Lisbeth Salander. As they work together in the investigation, Blomkvist and Salander uncover immense corruption beyond anything they have ever imagined.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Gladiator",
    "tmdbTitle": "Gladiator",
    "type": "movie",
    "tmdbId": 98,
    "poster": "https://image.tmdb.org/t/p/w500/wN2xWp1eIwCKOD0BHTcErTBv1Uq.jpg",
    "year": "2000",
    "runtime": "155m",
    "genre": "Action / Drama / Adventure",
    "director": "Ridley Scott",
    "cast": "Russell Crowe, Joaquin Phoenix, Connie Nielsen, Oliver Reed, Richard Harris, Derek Jacobi",
    "synopsis": "After the death of Emperor Marcus Aurelius, his devious son takes power and demotes Maximus, one of Rome's most capable generals who Marcus preferred. Eventually, Maximus is forced to become a gladiator and battle to the death against other men for the amusement of paying audiences.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "R"
  },
  {
    "title": "Gladiator II",
    "tmdbTitle": "Gladiator II",
    "type": "movie",
    "tmdbId": 558449,
    "poster": "https://image.tmdb.org/t/p/w500/2cxhvwyEwRlysAmRH4iodkvo0z5.jpg",
    "year": "2024",
    "runtime": "148m",
    "genre": "Action / Adventure / Drama",
    "director": "Ridley Scott",
    "cast": "Paul Mescal, Denzel Washington, Pedro Pascal, Connie Nielsen, Joseph Quinn, Fred Hechinger",
    "synopsis": "Years after witnessing the death of the revered hero Maximus at the hands of his uncle, Lucius is forced to enter the Colosseum after his home is conquered by the tyrannical Emperors who now lead Rome with an iron fist. With rage in his heart and the future of the Empire at stake, Lucius must look to his past to find strength and honor to return the glory of Rome to its people.",
    "physical": [],
    "digital": [
      "Prime"
    ],
    "rated": "R"
  },
  {
    "title": "Glass House, The",
    "tmdbTitle": "The Glass House",
    "type": "movie",
    "tmdbId": 2176,
    "poster": "https://image.tmdb.org/t/p/w500/16obDcmphjfq17zwWKJlur53fCh.jpg",
    "year": "2001",
    "runtime": "107m",
    "genre": "Drama / Thriller",
    "director": "Daniel Sackheim",
    "cast": "Leelee Sobieski, Diane Lane, Stellan Skarsgård, Trevor Morgan, Chris Noth, Bruce Dern",
    "synopsis": "When Ruby and Rhett's parents are killed in a car accident, their carefree teenage lives are suddenly shattered. Moving to an incredible house in Malibu with the Glasses', old friends of the family, seems to be the beginning of a new life for them.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Go",
    "type": "movie",
    "tmdbId": 9430,
    "poster": "https://image.tmdb.org/t/p/w500/7UzD5Dmu3jqb2ls4Lnb4SYQqbYm.jpg",
    "year": "1999",
    "runtime": "102m",
    "genre": "Crime / Comedy / Thriller",
    "director": "Doug Liman",
    "cast": "Sarah Polley, Timothy Olyphant, Katie Holmes, Desmond Askew, Jay Mohr, Scott Wolf",
    "synopsis": "A supermarket clerk decides to step in for an absent drug dealer, setting off an explosive, comedic chain of events.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Go"
  },
  {
    "title": "Godfather Part II, The",
    "tmdbTitle": "The Godfather Part II",
    "type": "movie",
    "tmdbId": 240,
    "poster": "https://image.tmdb.org/t/p/w500/sSuQTCZwqKrNBNIsksO9IAUoWP9.jpg",
    "year": "1974",
    "runtime": "202m",
    "genre": "Drama / Crime",
    "rated": "R",
    "director": "Francis Ford Coppola",
    "cast": "Al Pacino, Robert Duvall, Diane Keaton, Robert De Niro, John Cazale, Talia Shire",
    "synopsis": "In the continuing saga of the Corleone crime family, a young Vito Corleone grows up in Sicily and in 1910s New York. In the 1950s, Michael Corleone attempts to expand the family business into Las Vegas, Hollywood and Cuba.",
    "physical": [],
    "digital": [
      "Fandango"
    ]
  },
  {
    "title": "Godfather Part III, The",
    "tmdbTitle": "The Godfather Part III",
    "type": "movie",
    "tmdbId": 242,
    "poster": "https://image.tmdb.org/t/p/w500/lm3pQ2QoQ16pextRsmnUbG2onES.jpg",
    "year": "1990",
    "runtime": "162m",
    "genre": "Crime / Drama / Thriller",
    "rated": "R",
    "director": "Francis Ford Coppola",
    "cast": "Al Pacino, Diane Keaton, Talia Shire, Andy Garcia, Eli Wallach, Joe Mantegna",
    "synopsis": "In the midst of trying to legitimize his business dealings in 1979 New York and Italy, aging mafia don, Michael Corleone seeks forgiveness for his sins while taking a young protege under his wing.",
    "physical": [],
    "digital": [
      "Fandango"
    ]
  },
  {
    "title": "Godfather, The",
    "tmdbTitle": "The Godfather",
    "type": "movie",
    "tmdbId": 238,
    "poster": "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
    "year": "1972",
    "runtime": "175m",
    "genre": "Drama / Crime",
    "rated": "R",
    "director": "Francis Ford Coppola",
    "cast": "Marlon Brando, Al Pacino, James Caan, Robert Duvall, Richard S. Castellano, Diane Keaton",
    "synopsis": "Spanning the years 1945 to 1955, a chronicle of the fictional Italian-American Corleone crime family. When organized crime family patriarch, Vito Corleone barely survives an attempt on his life, his youngest son, Michael steps in to take care of the would-be killers, launching a campaign of bloody revenge.",
    "physical": [],
    "digital": [
      "Fandango"
    ]
  },
  {
    "title": "Gone in Sixty Seconds",
    "tmdbTitle": "Gone in Sixty Seconds",
    "type": "movie",
    "tmdbId": 9679,
    "poster": "https://image.tmdb.org/t/p/w500/fToQDmkBtiXYGh9xfgAh3gpo6GZ.jpg",
    "year": "2000",
    "runtime": "118m",
    "genre": "Action / Crime / Thriller",
    "director": "Dominic Sena",
    "cast": "Nicolas Cage, Angelina Jolie, Giovanni Ribisi, Robert Duvall, Delroy Lindo, Timothy Olyphant",
    "synopsis": "Ex-car thief Randall Raines is forced out of retirement to save his brother Kip after a boost gone wrong. With the help of allies old and new, they race to meet the demands of notorious crime boss Raymond Calitri as the police are in hot pursuit.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Good Will Hunting",
    "tmdbTitle": "Good Will Hunting",
    "type": "movie",
    "tmdbId": 489,
    "poster": "https://image.tmdb.org/t/p/w500/z2FnLKpFi1HPO7BEJxdkv6hpJSU.jpg",
    "year": "1997",
    "runtime": "127m",
    "genre": "Drama",
    "director": "Gus Van Sant",
    "cast": "Matt Damon, Robin Williams, Ben Affleck, Stellan Skarsgård, Minnie Driver, Casey Affleck",
    "synopsis": "Will Hunting is a headstrong, working-class genius who is failing the lessons of life. After one too many run-ins with the law, Will's last chance is a psychology professor, who might be the only man who can reach him.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "GoodFellas",
    "tmdbTitle": "GoodFellas",
    "type": "movie",
    "tmdbId": 769,
    "poster": "https://image.tmdb.org/t/p/w500/9OkCLM73MIU2CrKZbqiT8Ln1wY2.jpg",
    "year": "1990",
    "runtime": "145m",
    "genre": "Drama / Crime",
    "rated": "R",
    "director": "Martin Scorsese",
    "cast": "Robert De Niro, Ray Liotta, Joe Pesci, Lorraine Bracco, Paul Sorvino, Frank Sivero",
    "synopsis": "The true story of Henry Hill, a half-Irish, half-Sicilian Brooklyn kid who is adopted by neighbourhood gangsters at an early age and climbs the ranks of a Mafia family under the guidance of Jimmy Conway.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Goonies, The",
    "tmdbTitle": "The Goonies",
    "type": "movie",
    "tmdbId": 9340,
    "poster": "https://image.tmdb.org/t/p/w500/eBU7gCjTCj9n2LTxvCSIXXOvHkD.jpg",
    "year": "1985",
    "runtime": "114m",
    "genre": "Adventure / Comedy / Family",
    "director": "Richard Donner",
    "cast": "Sean Astin, Josh Brolin, Jeff Cohen, Corey Feldman, Kerri Green, Martha Plimpton",
    "synopsis": "Young teen Mikey Walsh and his friends set off on a quest to find Pirate One-Eyed Willie's treasure in hopes of saving their homes from demolition. However, on their quest to find the treasure, they run into a family of recently escaped criminals, determined to capture the kids and reach the treasure first.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG"
  },
  {
    "title": "Gran Turismo",
    "tmdbTitle": "Gran Turismo",
    "type": "movie",
    "tmdbId": 980489,
    "poster": "https://image.tmdb.org/t/p/w500/51tqzRtKMMZEYUpSYkrUE7v9ehm.jpg",
    "year": "2023",
    "runtime": "135m",
    "genre": "Drama",
    "rated": "PG-13",
    "director": "Neill Blomkamp",
    "cast": "Archie Madekwe, David Harbour, Orlando Bloom, Djimon Hounsou, Darren Barnet, Maeve Courtier-Lilley",
    "synopsis": "The ultimate wish-fulfillment tale of a teenage Gran Turismo player whose gaming skills won him a series of Nissan competitions to become an actual professional racecar driver.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Grass Is Greener, The",
    "tmdbTitle": "The Grass Is Greener",
    "type": "movie",
    "tmdbId": 25767,
    "poster": "https://image.tmdb.org/t/p/w500/3peOV81MRImLDX8bnGUHOJSB0lN.jpg",
    "year": "1960",
    "runtime": "104m",
    "genre": "Rom-Com / Comedy / Romance",
    "director": "Stanley Donen",
    "cast": "Cary Grant, Deborah Kerr, Robert Mitchum, Jean Simmons, Moray Watson, Joan Benham",
    "synopsis": "Victor and Hillary are down on their luck to the point that they allow tourists to take guided tours of their castle. But Charles Delacro, a millionaire oil tycoon, visits, and takes a liking to more than the house. Soon, Hattie Durant gets involved and they have a good old fashioned love triangle.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "rated": "NR"
  },
  {
    "title": "Great Outdoors, The",
    "tmdbTitle": "The Great Outdoors",
    "type": "movie",
    "tmdbId": 2617,
    "poster": "https://image.tmdb.org/t/p/w500/zxIoPZiqKOxrWvieumpxA6bOgkt.jpg",
    "year": "1988",
    "runtime": "91m",
    "genre": "Comedy",
    "director": "Howard Deutch",
    "cast": "Dan Aykroyd, John Candy, Stephanie Faracy, Annette Bening, Chris Young, Lucy Deakins",
    "synopsis": "It's vacation time for outdoorsy Chicago man Chet Ripley, along with his wife, Connie, and their two kids, Buck and Ben. But a serene weekend of fishing at a Wisconsin lakeside cabin gets crashed by Connie's obnoxious brother-in-law, Roman Craig, his wife, Kate, and the couple's two daughters. As the excursion wears on, the Ripleys find themselves at odds with the stuffy Craig family.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG"
  },
  {
    "title": "Greatest Showman, The",
    "tmdbTitle": "The Greatest Showman",
    "type": "movie",
    "tmdbId": 316029,
    "poster": "https://image.tmdb.org/t/p/w500/b9CeobiihCx1uG1tpw8hXmpi7nm.jpg",
    "year": "2017",
    "runtime": "105m",
    "genre": "Drama",
    "director": "Michael Gracey",
    "cast": "Hugh Jackman, Zac Efron, Michelle Williams, Rebecca Ferguson, Zendaya, Keala Settle",
    "synopsis": "The story of American showman P.T. Barnum, founder of the circus that became the famous traveling Ringling Bros. and Barnum & Bailey Circus.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG"
  },
  {
    "title": "Greedy",
    "type": "movie",
    "tmdbId": 12778,
    "poster": "https://image.tmdb.org/t/p/w500/5OpvMU6CTXe4pRAQUVWcVJeZCSS.jpg",
    "year": "1994",
    "runtime": "113m",
    "genre": "Comedy",
    "director": "Jonathan Lynn",
    "cast": "Michael J. Fox, Kirk Douglas, Nancy Travis, Olivia D'Abo, Phil Hartman, Ed Begley Jr.",
    "synopsis": "Meet the McTeagues. They've come to stake a claim in their wealthy uncle's will… only he's not dead yet!",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "Greedy",
    "rated": "PG-13"
  },
  {
    "title": "Green Street Hooligans",
    "tmdbTitle": "Green Street Hooligans",
    "type": "movie",
    "tmdbId": 8923,
    "poster": "https://image.tmdb.org/t/p/w500/oTxHFRSbFcCWdfJB4ozA41Yq57c.jpg",
    "year": "2005",
    "runtime": "109m",
    "genre": "Crime / Drama",
    "director": "Lexi Alexander",
    "cast": "Elijah Wood, Charlie Hunnam, Claire Forlani, Marc Warren, Leo Gregory, Geoff Bell",
    "synopsis": "After being wrongfully expelled from Harvard University, American Matt Buckner flees to his sister's home in England. Once there, he is befriended by her charming and dangerous brother-in-law, Pete Dunham, and introduced to the underworld of British football hooliganism. Matt learns to stand his ground through a friendship that develops against the backdrop of this secret and often violent world. 'Green Street Hooligans' is a story of loyalty, trust and the sometimes brutal consequences of living close to the edge.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Grinch, The",
    "tmdbTitle": "The Grinch",
    "type": "movie",
    "tmdbId": 360920,
    "poster": "https://image.tmdb.org/t/p/w500/Al7DMUp8bqUN4JwXVNxfJYyv5cH.jpg",
    "year": "2018",
    "runtime": "85m",
    "genre": "Animation / Comedy / Family / Fantasy",
    "director": "Yarrow Cheney, Scott Mosier",
    "cast": "Benedict Cumberbatch, Rashida Jones, Kenan Thompson, Cameron Seely, Angela Lansbury, Pharrell Williams",
    "synopsis": "The Grinch hatches a scheme to ruin Christmas when the residents of Whoville plan their annual holiday celebration. But a certain little who might change things.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "animated",
      "christmas"
    ],
    "rated": "PG"
  },
  {
    "title": "Grosse Pointe Blank",
    "tmdbTitle": "Grosse Pointe Blank",
    "type": "movie",
    "tmdbId": 9434,
    "poster": "https://image.tmdb.org/t/p/w500/7lQ0MSNQqBTYpXTTZL82u1n95Z3.jpg",
    "year": "1997",
    "runtime": "107m",
    "genre": "Action / Comedy / Thriller / Romance",
    "director": "George Armitage",
    "cast": "John Cusack, Minnie Driver, Dan Aykroyd, Joan Cusack, Alan Arkin, Hank Azaria",
    "synopsis": "Hitman Martin Blank becomes a moving target after he rebuffs a fellow assassin's invitation to form a union. On the advice of his quirky assistant and neurotic psychiatrist, Martin begrudgingly heads out to Grosse Pointe, Michigan for his ten-year high school reunion, where he soon comes across the woman he jilted on prom night.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Groundhog Day",
    "tmdbTitle": "Groundhog Day",
    "type": "movie",
    "tmdbId": 137,
    "poster": "https://image.tmdb.org/t/p/w500/gCgt1WARPZaXnq523ySQEUKinCs.jpg",
    "year": "1993",
    "runtime": "101m",
    "genre": "Rom-Com / Romance / Fantasy / Comedy",
    "director": "Harold Ramis",
    "cast": "Bill Murray, Andie MacDowell, Chris Elliott, Stephen Tobolowsky, Brian Doyle-Murray, Marita Geraghty",
    "synopsis": "A cynical TV weatherman, along with his idealistic producer and his sardonic cameraman, is sent to report on Groundhog Day in the small town of Punxsutawney, where he finds himself repeating the same day over and over.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG"
  },
  {
    "title": "Grown Ups",
    "tmdbTitle": "Grown Ups",
    "type": "movie",
    "tmdbId": 38365,
    "poster": "https://image.tmdb.org/t/p/w500/cQGM5k1NtU85n4TUlrOrwijSCcm.jpg",
    "year": "2010",
    "runtime": "102m",
    "genre": "Comedy",
    "director": "Dennis Dugan",
    "cast": "Adam Sandler, Kevin James, Chris Rock, David Spade, Rob Schneider, Salma Hayek Pinault",
    "synopsis": "After their high school basketball coach passes away, five good friends and former teammates reunite for a Fourth of July holiday weekend.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [],
    "rated": "PG-13"
  },
  {
    "title": "Grown Ups 2",
    "tmdbTitle": "Grown Ups 2",
    "type": "movie",
    "tmdbId": 109418,
    "poster": "https://image.tmdb.org/t/p/w500/hT6ijOtjtYrnyDhN7VA2QWyGFAm.jpg",
    "year": "2013",
    "runtime": "101m",
    "genre": "Comedy",
    "director": "Dennis Dugan",
    "cast": "Adam Sandler, Kevin James, Chris Rock, David Spade, Salma Hayek Pinault, Maya Rudolph",
    "synopsis": "Lenny has relocated his family back to the small town where he and his friends grew up. This time around, the grown ups are the ones learning lessons from their kids on a day notoriously full of surprises—the last day of school.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [],
    "rated": "PG-13"
  },
  {
    "title": "Grudge Match",
    "tmdbTitle": "Grudge Match",
    "type": "movie",
    "tmdbId": 64807,
    "poster": "https://image.tmdb.org/t/p/w500/jTq9jYTKKo6EhQPso4xTMpPYYXW.jpg",
    "year": "2013",
    "runtime": "113m",
    "genre": "Comedy",
    "director": "Peter Segal",
    "cast": "Robert De Niro, Sylvester Stallone, Alan Arkin, Jon Bernthal, Kevin Hart, Ireland Baldwin",
    "synopsis": "A pair of aging boxing rivals are coaxed out of retirement to fight one final bout -- 30 years after their last match.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Guardians of the Galaxy",
    "tmdbTitle": "Guardians of the Galaxy",
    "type": "movie",
    "tmdbId": 118340,
    "poster": "https://image.tmdb.org/t/p/w500/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg",
    "year": "2014",
    "runtime": "121m",
    "genre": "Action / Science Fiction / Adventure",
    "director": "James Gunn",
    "cast": "Chris Pratt, Zoe Saldaña, Dave Bautista, Vin Diesel, Bradley Cooper, Lee Pace",
    "synopsis": "Light years from Earth, 26 years after being abducted, Peter Quill finds himself the prime target of a manhunt after discovering an orb wanted by Ronan the Accuser.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [],
    "categories": [],
    "rated": "PG-13"
  },
  {
    "title": "Guardians of the Galaxy Vol. 2",
    "type": "movie",
    "tmdbId": 283995,
    "poster": "https://image.tmdb.org/t/p/w500/y4MBh0EjBlMuOzv9axM4qJlmhzz.jpg",
    "year": "2017",
    "runtime": "137m",
    "genre": "Science Fiction / Adventure / Action",
    "director": "James Gunn",
    "cast": "Chris Pratt, Zoe Saldaña, Dave Bautista, Vin Diesel, Bradley Cooper, Kurt Russell",
    "synopsis": "The Guardians must fight to keep their newfound family together as they unravel the mysteries of Peter Quill's true parentage.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [],
    "rated": "PG-13",
    "tmdbTitle": "Guardians of the Galaxy Vol. 2"
  },
  {
    "title": "Hangmen",
    "tmdbTitle": "Hangmen",
    "type": "movie",
    "tmdbId": 47749,
    "poster": "https://image.tmdb.org/t/p/w500/gtSD18nFsPjOz2AnFVOoiUWHTf6.jpg",
    "year": "1987",
    "runtime": "90m",
    "genre": "Action / Thriller / Adventure",
    "director": "J. Christian Ingvordsen",
    "cast": "Rick Washburn, Dog Thomas, Keith Bogart, J. Christian Ingvordsen, Sandra Bullock, David Henry Keller",
    "synopsis": "Rob Greene has information about an undercover terror team inside the CIA led by Joe Connelly. To stay alive with the knowledge, he is advised to stay undercover by his supervisor Andrews. Connelly's men try to kill Greene, but he can escape and warns his son Danny that he also may be in danger and that he should look for Dog Thompson.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "special": "Sandra Bullock movie",
    "rated": "NR"
  },
  {
    "title": "Hangover Part II, The",
    "tmdbTitle": "The Hangover Part II",
    "type": "movie",
    "tmdbId": 45243,
    "poster": "https://image.tmdb.org/t/p/w500/cKZu0Fdkj7dmwbfMpgDqVVCkLJQ.jpg",
    "year": "2011",
    "runtime": "102m",
    "genre": "Comedy",
    "director": "Todd Phillips",
    "cast": "Bradley Cooper, Ed Helms, Zach Galifianakis, Justin Bartha, Mason Lee, Ken Jeong",
    "synopsis": "The Hangover crew heads to Thailand for Stu's wedding. After the disaster of a bachelor party in Las Vegas last year, Stu is playing it safe with a mellow pre-wedding brunch. However, nothing goes as planned and Bangkok is the perfect setting for another adventure with the rowdy group.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Hangover Part III, The",
    "tmdbTitle": "The Hangover Part III",
    "type": "movie",
    "tmdbId": 109439,
    "poster": "https://image.tmdb.org/t/p/w500/vtxuPWkdllLNLVyGjKYa267ntuH.jpg",
    "year": "2013",
    "runtime": "100m",
    "genre": "Comedy",
    "director": "Todd Phillips",
    "cast": "Bradley Cooper, Ed Helms, Zach Galifianakis, Justin Bartha, Ken Jeong, John Goodman",
    "synopsis": "This time, there's no wedding. No bachelor party. What could go wrong, right? But when the Wolfpack hits the road, all bets are off.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Hangover, The",
    "tmdbTitle": "The Hangover",
    "type": "movie",
    "tmdbId": 18785,
    "poster": "https://image.tmdb.org/t/p/w500/A0uS9rHR56FeBtpjVki16M5xxSW.jpg",
    "year": "2009",
    "runtime": "100m",
    "genre": "Comedy",
    "director": "Todd Phillips",
    "cast": "Bradley Cooper, Ed Helms, Zach Galifianakis, Justin Bartha, Heather Graham, Sasha Barrese",
    "synopsis": "When three friends finally come to after a raucous night of bachelor-party revelry, they find a baby in the closet and a tiger in the bathroom. But they can't seem to locate their best friend, Doug – who's supposed to be tying the knot. Launching a frantic search for Doug, the trio perseveres through a nasty hangover to try to make it to the church on time.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Hannibal",
    "tmdbTitle": "Hannibal",
    "type": "movie",
    "tmdbId": 9740,
    "poster": "https://image.tmdb.org/t/p/w500/v5wAZwRqpGWmyAaaJ8BBHYuNXnj.jpg",
    "year": "2001",
    "runtime": "131m",
    "genre": "Crime / Drama / Thriller",
    "director": "Ridley Scott",
    "cast": "Anthony Hopkins, Julianne Moore, Gary Oldman, Ray Liotta, Giancarlo Giannini, Željko Ivanek",
    "synopsis": "After having successfully eluded the authorities for years, Hannibal peacefully lives in Italy in disguise as an art scholar. Trouble strikes again when he's discovered leaving a deserving few dead in the process. He returns to America to make contact with now disgraced Agent Clarice Starling, who is suffering the wrath of a malicious FBI rival as well as the media.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Hardball",
    "type": "movie",
    "tmdbId": 20857,
    "poster": "https://image.tmdb.org/t/p/w500/9RMcwwnK8a9WCt8dVlwmtNsFCg3.jpg",
    "year": "2001",
    "runtime": "106m",
    "genre": "Drama",
    "director": "Brian Robbins",
    "cast": "Keanu Reeves, Diane Lane, John Hawkes, Bryan Hearne, Julian Griffith, Michael B. Jordan",
    "synopsis": "An aimless young man who is scalping tickets, gambling and drinking, agrees to coach a Little League team from the Cabrini Green housing project in Chicago as a condition of getting a loan from a friend.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "baseball"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Hardball"
  },
  {
    "title": "Harold & Kumar Go to White Castle",
    "type": "movie",
    "tmdbId": 11282,
    "poster": "https://image.tmdb.org/t/p/w500/5vO7R4xYlDipTp8gzfRbWegO8eb.jpg",
    "year": "2004",
    "runtime": "88m",
    "genre": "Comedy / Adventure",
    "director": "Danny Leiner",
    "cast": "John Cho, Kal Penn, Paula Garcés, Neil Patrick Harris, David Krumholtz, Eddie Kaye Thomas",
    "synopsis": "Nerdy accountant Harold and his irrepressible friend, Kumar, get stoned watching television and find themselves utterly bewitched by a commercial for White Castle. Convinced there must be one nearby, the two set out on a late-night odyssey that takes them deep into New Jersey. Somehow, the boys manage to run afoul of rednecks, cops and even a car-stealing Neil Patrick Harris before getting anywhere near their beloved sliders.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Harold & Kumar Go to White Castle"
  },
  {
    "title": "Harry Potter and the Chamber of Secrets",
    "type": "movie",
    "tmdbId": 672,
    "poster": "https://image.tmdb.org/t/p/w500/sdEOH0992YZ0QSxgXNIGLq1ToUi.jpg",
    "year": "2002",
    "runtime": "161m",
    "genre": "Adventure / Fantasy",
    "director": "Chris Columbus",
    "cast": "Daniel Radcliffe, Rupert Grint, Emma Watson, Kenneth Branagh, Toby Jones, Robbie Coltrane",
    "synopsis": "Cars fly, trees fight back, and a mysterious house-elf comes to warn Harry Potter at the start of his second year at Hogwarts. Adventure and danger await when bloody writing on a wall announces: The Chamber Of Secrets Has Been Opened. To save Hogwarts will require all of Harry, Ron and Hermione's magical abilities and courage.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG",
    "tmdbTitle": "Harry Potter and the Chamber of Secrets"
  },
  {
    "title": "Harry Potter and the Deathly Hallows: Part 1",
    "type": "movie",
    "tmdbId": 12444,
    "poster": "https://image.tmdb.org/t/p/w500/iGoXIpQb7Pot00EEdwpwPajheZ5.jpg",
    "year": "2010",
    "runtime": "146m",
    "genre": "Adventure / Fantasy",
    "director": "David Yates",
    "cast": "Daniel Radcliffe, Emma Watson, Rupert Grint, Toby Jones, Helena Bonham Carter, Alan Rickman",
    "synopsis": "Harry, Ron and Hermione walk away from their last year at Hogwarts to find and destroy the remaining Horcruxes, putting an end to Voldemort's bid for immortality. But with Harry's beloved Dumbledore dead and Voldemort's unscrupulous Death Eaters on the loose, the world is more dangerous than ever.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Harry Potter and the Deathly Hallows: Part 1"
  },
  {
    "title": "Harry Potter and the Deathly Hallows: Part 2",
    "type": "movie",
    "tmdbId": 12445,
    "poster": "https://image.tmdb.org/t/p/w500/c54HpQmuwXjHq2C9wmoACjxoom3.jpg",
    "year": "2011",
    "runtime": "130m",
    "genre": "Adventure / Fantasy",
    "director": "David Yates",
    "cast": "Daniel Radcliffe, Emma Watson, Rupert Grint, Ralph Fiennes, Alan Rickman, Michael Gambon",
    "synopsis": "Harry, Ron and Hermione continue their quest to vanquish the evil Voldemort once and for all. Just as things begin to look hopeless for the young wizards, Harry discovers a trio of magical objects that endow him with powers to rival Voldemort's formidable skills.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Harry Potter and the Deathly Hallows: Part 2"
  },
  {
    "title": "Harry Potter and the Goblet of Fire",
    "type": "movie",
    "tmdbId": 674,
    "poster": "https://image.tmdb.org/t/p/w500/fECBtHlr0RB3foNHDiCBXeg9Bv9.jpg",
    "year": "2005",
    "runtime": "157m",
    "genre": "Adventure / Fantasy",
    "director": "Mike Newell",
    "cast": "Daniel Radcliffe, Rupert Grint, Emma Watson, Brendan Gleeson, Michael Gambon, Robert Pattinson",
    "synopsis": "When his name emerges from the Goblet of Fire, Harry Potter becomes a competitor in a grueling battle for glory among three wizarding schools. Signs of Voldemort's return emerge as Harry's friends help him prepare for the Triwizard Tournament.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Harry Potter and the Goblet of Fire"
  },
  {
    "title": "Harry Potter and the Half-Blood Prince",
    "type": "movie",
    "tmdbId": 767,
    "poster": "https://image.tmdb.org/t/p/w500/z7uo9zmQdQwU5ZJHFpv2Upl30i1.jpg",
    "year": "2009",
    "runtime": "153m",
    "genre": "Adventure / Fantasy",
    "director": "David Yates",
    "cast": "Daniel Radcliffe, Rupert Grint, Emma Watson, Jim Broadbent, Michael Gambon, Tom Felton",
    "synopsis": "Dumbledore tries to prepare Harry for the final battle with Voldemort while Death Eaters wreak havoc in both Muggle and Wizard worlds.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG",
    "tmdbTitle": "Harry Potter and the Half-Blood Prince"
  },
  {
    "title": "Harry Potter and the Order of the Phoenix",
    "type": "movie",
    "tmdbId": 675,
    "poster": "https://image.tmdb.org/t/p/w500/5aOyriWkPec0zUDxmHFP9qMmBaj.jpg",
    "year": "2007",
    "runtime": "138m",
    "genre": "Adventure / Fantasy",
    "director": "David Yates",
    "cast": "Daniel Radcliffe, Rupert Grint, Emma Watson, Imelda Staunton, Helena Bonham Carter, Robbie Coltrane",
    "synopsis": "When a new professor's methods leave Hogwarts unprepared to fight the rising tide of evil, Harry teaches students how to defend against the dark arts.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Harry Potter and the Order of the Phoenix"
  },
  {
    "title": "Harry Potter and the Philosopher's Stone",
    "type": "movie",
    "tmdbId": 671,
    "poster": "https://image.tmdb.org/t/p/w500/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg",
    "year": "2001",
    "runtime": "152m",
    "genre": "Adventure / Fantasy",
    "director": "Chris Columbus",
    "cast": "Daniel Radcliffe, Rupert Grint, Emma Watson, Richard Harris, Tom Felton, Alan Rickman",
    "synopsis": "Harry Potter has lived under the stairs at his aunt and uncle's house his whole life. But on his 11th birthday, he learns he's a powerful wizard—with a place waiting for him at the Hogwarts School of Witchcraft and Wizardry. As he learns to harness his newfound powers with the help of the school's kindly headmaster, Harry uncovers the truth about his parents' deaths—and about the villain who's to blame.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG",
    "tmdbTitle": "Harry Potter and the Philosopher's Stone"
  },
  {
    "title": "Harry Potter and the Prisoner of Azkaban",
    "type": "movie",
    "tmdbId": 673,
    "poster": "https://image.tmdb.org/t/p/w500/aWxwnYoe8p2d2fcxOqtvAtJ72Rw.jpg",
    "year": "2004",
    "runtime": "141m",
    "genre": "Adventure / Fantasy",
    "director": "Alfonso Cuarón",
    "cast": "Daniel Radcliffe, Rupert Grint, Emma Watson, Robbie Coltrane, Michael Gambon, Gary Oldman",
    "synopsis": "Harry Potter's life is in danger once more as dangerous wizard Sirius Black has escaped from Azkaban Prison and is heading to Hogwarts.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG",
    "tmdbTitle": "Harry Potter and the Prisoner of Azkaban"
  },
  {
    "title": "Haul Out the Holly",
    "tmdbTitle": "Haul Out the Holly",
    "type": "movie",
    "tmdbId": 1028556,
    "poster": "https://image.tmdb.org/t/p/w500/naX9S52wyTpUJPR80FIWhgxzufb.jpg",
    "year": "2022",
    "runtime": "84m",
    "genre": "Rom-Com / TV Movie / Comedy / Drama / Romance",
    "director": "Maclain Nelson",
    "cast": "Lacey Chabert, Wes Brown, Peter Jacobson, Melissa Peterman, Stephen Tobolowsky, Walter Platz",
    "synopsis": "Emily arrives home, hoping to visit her parents, only to discover that they are leaving on a trip of their own. As she stays at their house for the holidays, their HOA is determined to get Emily to participate in the neighborhood’s many Christmas festivities.",
    "physical": [],
    "digital": [
      "Prime"
    ],
    "categories": [
      "christmas"
    ],
    "rated": "G"
  },
  {
    "title": "Haul Out the Holly: Lit Up",
    "tmdbTitle": "Haul Out the Holly: Lit Up",
    "type": "movie",
    "tmdbId": 1154268,
    "poster": "https://image.tmdb.org/t/p/w500/wDkGpq2lSd988vOdbcnfQU74lZS.jpg",
    "year": "2023",
    "runtime": "84m",
    "genre": "Rom-Com / TV Movie / Comedy / Romance",
    "director": "Maclain Nelson",
    "cast": "Lacey Chabert, Wes Brown, Ellen Travolta, Melissa Peterman, Stephen Tobolowsky, Seth Morris",
    "synopsis": "As the holidays approach, Emily and Jared are looking forward to celebrating the holidays together again, this time as a couple. Emily, now embracing Evergreen Lane’s uniquely festive spirit, is ready to work with Jared, Ned, Mary Louise and Pamela to make this year’s Christmas celebrations the best yet – even if being the HOA president’s girlfriend doesn’t stop those dreaded decorating citations. When a house on the block goes up for sale, it causes quite a stir with residents.",
    "physical": [],
    "digital": [
      "Prime"
    ],
    "categories": [
      "christmas"
    ],
    "rated": "G"
  },
  {
    "title": "Heartbreakers",
    "tmdbTitle": "Heartbreakers",
    "type": "movie",
    "tmdbId": 10833,
    "poster": "https://image.tmdb.org/t/p/w500/bwvec0gRMSpLakcPuxe0RWScNv3.jpg",
    "year": "2001",
    "runtime": "123m",
    "genre": "Comedy / Romance / Crime / Rom-Com",
    "director": "David Mirkin",
    "cast": "Sigourney Weaver, Jennifer Love Hewitt, Jason Lee, Gene Hackman, Ray Liotta, Anne Bancroft",
    "synopsis": "Max and Page are a brilliant mother/daughter con team who have their grift down to a fine science. Max targets wealthy, willing men and marries them. Page then seduces them, and Max catches her husband in the act. Then it's off to palimony city and the next easy mark.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Heat, The",
    "tmdbTitle": "The Heat",
    "type": "movie",
    "tmdbId": 136795,
    "poster": "https://image.tmdb.org/t/p/w500/yERBa1y5zNUOTRKQPiDCPIc2fuv.jpg",
    "year": "2013",
    "runtime": "117m",
    "genre": "Action / Comedy / Crime",
    "director": "Paul Feig",
    "cast": "Sandra Bullock, Melissa McCarthy, Demián Bichir, Marlon Wayans, Michael Rapaport, Jane Curtin",
    "synopsis": "Uptight and straight-laced, FBI Special Agent Sarah Ashburn is a methodical investigator with a reputation for excellence--and hyper-arrogance. Shannon Mullins, one of Boston P.D.'s \"finest,\" is foul-mouthed and has a very short fuse, and uses her gut instinct and street smarts to catch the most elusive criminals. Neither has ever had a partner, or a friend for that matter. When these two wildly incompatible law officers join forces to bring down a ruthless drug lord, they become the last thing anyone expected: buddies.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Heist",
    "tmdbTitle": "Heist",
    "type": "movie",
    "tmdbId": 11088,
    "poster": "https://image.tmdb.org/t/p/w500/xrwwSXFeW35wYsnobreXbGxHwUC.jpg",
    "year": "2001",
    "runtime": "107m",
    "genre": "Action / Crime / Drama / Thriller",
    "director": "David Mamet",
    "cast": "Gene Hackman, Danny DeVito, Delroy Lindo, Sam Rockwell, Rebecca Pidgeon, Ricky Jay",
    "synopsis": "Joe Moore has a job he loves. He's a thief. His job goes sour when he gets caught on security camera tape. His fence, Bergman, reneges on the money he's owed, and his wife may be betraying him with the fence's young lieutenant. Moore and his partner, Bobby Blane, and their utility man, Pinky Pincus, find themselves broke, betrayed, and blackmailed. Moore is forced to commit his crew to do one last big job.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Hello Again Everybody: The Harry Caray Story",
    "type": "misc",
    "tmdbId": 391481,
    "poster": "https://image.tmdb.org/t/p/w500/hl9WSmaBKvbaVSUX3sruzgXF2A5.jpg",
    "year": "2006",
    "runtime": "72m",
    "genre": "Documentary",
    "director": "",
    "cast": "Pat Hughes",
    "synopsis": "This film documents the life and career of legendary baseball broadcaster Harry Caray. His broadcasting career, which involved stints on radio and television, featured tenures as the play-by-play man for such respected franchises as the St. Louis Cardinals and the Chicago Cubs.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "baseball"
    ],
    "rated": "NR",
    "tmdbTitle": "Hello Again Everybody: The Harry Caray Story"
  },
  {
    "title": "Hercules",
    "tmdbTitle": "Hercules",
    "type": "movie",
    "tmdbId": 11970,
    "poster": "https://image.tmdb.org/t/p/w500/dK9rNoC97tgX3xXg5zdxFisdfcp.jpg",
    "year": "1997",
    "runtime": "93m",
    "genre": "Animation / Family / Fantasy / Adventure / Comedy / Romance",
    "director": "John Musker, Ron Clements",
    "cast": "Tate Donovan, Josh Keaton, Roger Bart, Danny DeVito, James Woods, Susan Egan",
    "synopsis": "Bestowed with superhuman strength, a young mortal named Hercules sets out to prove himself a hero in the eyes of his father, the great god Zeus. Along with his friends Pegasus, a flying horse, and Phil, a personal trainer, Hercules is tricked by the hilarious, hotheaded villain Hades, who's plotting to take over Mount Olympus!",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Heroes - Season 1",
    "tmdbTitle": "Heroes",
    "type": "tv",
    "tmdbId": 1639,
    "poster": "https://image.tmdb.org/t/p/w500/lf0TcOkheYUZKpeh7c8lqJHNk5O.jpg",
    "year": "2006",
    "runtime": "43m",
    "genre": "Sci-Fi & Fantasy / Drama",
    "director": "Tim Kring",
    "cast": "Zachary Quinto, Hayden Panettiere, Milo Ventimiglia, Masi Oka, Jack Coleman, Adrian Pasdar",
    "synopsis": "Common people discover that they have super powers. Their lives intertwine as a devastating event must be prevented.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "season": 1,
    "rated": "TV-14"
  },
  {
    "title": "Heroes - Season 2",
    "tmdbTitle": "Heroes",
    "type": "tv",
    "tmdbId": 1639,
    "season": 2,
    "poster": "https://image.tmdb.org/t/p/w500/9FPo4k406M1MMZDzCdACIzUR006.jpg",
    "year": "2007",
    "runtime": "43m",
    "genre": "Sci-Fi & Fantasy / Drama",
    "director": "Tim Kring",
    "cast": "Zachary Quinto, Hayden Panettiere, Milo Ventimiglia, Masi Oka, Jack Coleman, Adrian Pasdar",
    "synopsis": "Season 2 introduces new stories — and new heroes — following the apocalyptic showdown in New York City. Claire has moved with her family to Southern California in order to hide her indestructible abilities and there she encounters a young man with a secret of his own. Matt gains new authority in tracking down a murderous force stalking the Heroes, while Suresh uncovers a virus that could eradicate them all. As each sensational chapter unfolds, there is no resisting the extraordinary.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Heroes - Season 3",
    "tmdbTitle": "Heroes",
    "type": "tv",
    "tmdbId": 1639,
    "season": 3,
    "poster": "https://image.tmdb.org/t/p/w500/sGnkqL7S6MfCa3j0zfwQ3yQcBsZ.jpg",
    "year": "2008",
    "runtime": "43m",
    "genre": "Sci-Fi & Fantasy / Drama",
    "director": "Tim Kring",
    "cast": "Zachary Quinto, Hayden Panettiere, Milo Ventimiglia, Masi Oka, Jack Coleman, Adrian Pasdar",
    "synopsis": "In season 3, a shocking revelation suddenly divides our heroes and, as a cadre of villains is unleashed upon the world, its Heroes are called to their greatest quest yet.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "High Fidelity",
    "tmdbTitle": "High Fidelity",
    "type": "movie",
    "tmdbId": 243,
    "poster": "https://image.tmdb.org/t/p/w500/e2LZGB62GMhv3Fo8tDZjY87I81a.jpg",
    "year": "2000",
    "runtime": "113m",
    "genre": "Drama / Comedy / Romance / Music",
    "director": "Stephen Frears",
    "cast": "John Cusack, Iben Hjejle, Todd Louiso, Jack Black, Lisa Bonet, Catherine Zeta-Jones",
    "synopsis": "After his long-time girlfriend dumps him, a thirty-year-old record store owner seeks to understand why he is unlucky in love while recounting his \"top five breakups of all time\".",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "History of the World: Part I",
    "tmdbTitle": "History of the World: Part I",
    "type": "movie",
    "tmdbId": 10156,
    "poster": "https://image.tmdb.org/t/p/w500/1bMaEfI76yrGjCSDquCippAFIDI.jpg",
    "year": "1981",
    "runtime": "92m",
    "genre": "Comedy",
    "director": "Mel Brooks",
    "cast": "Mel Brooks, Dom DeLuise, Madeline Kahn, Harvey Korman, Cloris Leachman, Ron Carey",
    "synopsis": "An uproarious version of history that proves nothing is sacred – not even the Roman Empire, the French Revolution and the Spanish Inquisition.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Hitch",
    "tmdbTitle": "Hitch",
    "type": "movie",
    "tmdbId": 8488,
    "poster": "https://image.tmdb.org/t/p/w500/x3W9H3nhGQbWSlyI8Amp2F6Z6cz.jpg",
    "year": "2005",
    "runtime": "118m",
    "genre": "Comedy / Drama / Romance / Rom-Com",
    "director": "Andy Tennant",
    "cast": "Will Smith, Eva Mendes, Kevin James, Amber Valletta, Julie Ann Emery, Adam Arkin",
    "synopsis": "Dating coach Alex 'Hitch' Hitchens mentors a bumbling client, Albert, who hopes to win the heart of the glamorous Allegra Cole. While Albert makes progress, Hitch faces his own romantic setbacks when proven techniques fail to work on Sara Melas, a tabloid reporter digging for dirt on Allegra Cole's love life. When Sara discovers Hitch's connection to Albert – now Allegra's boyfriend – it threatens to destroy both relationships.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Hitman",
    "type": "movie",
    "tmdbId": 1620,
    "poster": "https://image.tmdb.org/t/p/w500/h69UJOOKlrHcvhl5H2LY74N61DQ.jpg",
    "year": "2007",
    "runtime": "89m",
    "genre": "Action / Thriller / Drama",
    "director": "Xavier Gens",
    "cast": "Timothy Olyphant, Dougray Scott, Olga Kurylenko, Robert Knepper, Ulrich Thomsen, Henry Ian Cusick",
    "synopsis": "A genetically engineered assassin with deadly aim, known only as \"Agent 47\" eliminates strategic targets for a top-secret organization. But when he's double-crossed, the hunter becomes the prey as 47 finds himself in a life-or-death game of international intrigue.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Hitman"
  },
  {
    "title": "Holdovers, The",
    "type": "movie",
    "tmdbId": 840430,
    "poster": "https://image.tmdb.org/t/p/w500/VHSzNBTwxV8vh7wylo7O9CLdac.jpg",
    "year": "2023",
    "runtime": "133m",
    "genre": "Drama / Comedy",
    "director": "Alexander Payne",
    "cast": "Paul Giamatti, Dominic Sessa, Da'Vine Joy Randolph, Carrie Preston, Brady Hepner, Ian Dolley",
    "synopsis": "A curmudgeonly instructor at a New England prep school is forced to remain on campus during Christmas break to babysit the handful of students with nowhere to go. Eventually, he forms an unlikely bond with one of them — a damaged, brainy troublemaker — and with the school’s head cook, who has just lost a son in Vietnam.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "christmas"
    ],
    "rated": "R",
    "tmdbTitle": "The Holdovers"
  },
  {
    "title": "Holiday, The",
    "tmdbTitle": "The Holiday",
    "type": "movie",
    "tmdbId": 1581,
    "poster": "https://image.tmdb.org/t/p/w500/h1ITOpvJN3Tw4Sy60w2QTfYMvdd.jpg",
    "year": "2006",
    "runtime": "136m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Nancy Meyers",
    "cast": "Cameron Diaz, Kate Winslet, Jude Law, Jack Black, Eli Wallach, Edward Burns",
    "synopsis": "Two women, one American and one British, swap homes at Christmastime following bad breakups. Each woman finds romance with a local man but realizes that the imminent return home may end the relationship.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "christmas"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Home Alone",
    "tmdbTitle": "Home Alone",
    "type": "movie",
    "tmdbId": 771,
    "poster": "https://image.tmdb.org/t/p/w500/onTSipZ8R3bliBdKfPtsDuHTdlL.jpg",
    "year": "1990",
    "runtime": "103m",
    "genre": "Comedy / Family",
    "director": "Chris Columbus",
    "cast": "Macaulay Culkin, Joe Pesci, Daniel Stern, John Heard, Roberts Blossom, Catherine O'Hara",
    "synopsis": "Eight-year-old Kevin McCallister makes the most of the situation after his family unwittingly leaves him behind when they go on Christmas vacation. When thieves try to break into his home, he puts up a fight like no other.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "christmas"
    ],
    "rated": "PG"
  },
  {
    "title": "Home Alone 2: Lost in New York",
    "tmdbTitle": "Home Alone 2: Lost in New York",
    "type": "movie",
    "tmdbId": 772,
    "poster": "https://image.tmdb.org/t/p/w500/uuitWHpJwxD1wruFl2nZHIb4UGN.jpg",
    "year": "1992",
    "runtime": "120m",
    "genre": "Comedy / Family / Adventure",
    "director": "Chris Columbus",
    "cast": "Macaulay Culkin, Joe Pesci, Daniel Stern, Catherine O'Hara, John Heard, Brenda Fricker",
    "synopsis": "Instead of flying to Florida with his folks, Kevin ends up alone in New York, where he gets a hotel room with his dad's credit card—despite problems from a clerk and meddling bellboy. But when Kevin runs into his old nemeses, the Wet Bandits, he's determined to foil their plans to rob a toy store on Christmas Eve.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "christmas"
    ],
    "rated": "PG"
  },
  {
    "title": "Home Alone 3",
    "tmdbTitle": "Home Alone 3",
    "type": "movie",
    "tmdbId": 9714,
    "poster": "https://image.tmdb.org/t/p/w500/6uOadrCfle0n2LOOxHbgWEdnrm2.jpg",
    "year": "1997",
    "runtime": "102m",
    "genre": "Comedy / Family",
    "director": "Raja Gosnell",
    "cast": "Alex D. Linz, Olek Krupa, Rya Kihlstedt, Lenny Von Dohlen, David Thornton, Haviland Morris",
    "synopsis": "9-year-old Alex Pruitt is home alone with the chicken pox. Turns out, due to a mix-up among nefarious spies, Alex was given a toy car concealing a top-secret microchip. Now Alex must fend off the spies as they try to break into his house to get it back.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "christmas"
    ],
    "rated": "PG"
  },
  {
    "title": "Home Alone 4",
    "type": "movie",
    "tmdbId": 12536,
    "poster": "https://image.tmdb.org/t/p/w500/qRktvMOO2QaCL7gvNyvZDoxPOZj.jpg",
    "year": "2002",
    "runtime": "84m",
    "genre": "Comedy / Family / TV Movie",
    "director": "Rod Daniel",
    "cast": "Mike Weinberg, French Stewart, Missi Pyle, Erick Avari, Barbara Babcock, Jason Beghe",
    "synopsis": "Kevin McCallister's parents have split up. Now living with his mom, he decides to spend Christmas with his dad at the mansion of his father's rich girlfriend, Natalie. Meanwhile robber Marv Merchants, one of the villains from the first two movies, partners up with a new criminal named Vera to hit Natalie's mansion.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "christmas"
    ],
    "rated": "PG",
    "tmdbTitle": "Home Alone 4"
  },
  {
    "title": "Home for the Holidays",
    "tmdbTitle": "Home for the Holidays",
    "type": "movie",
    "tmdbId": 9089,
    "poster": "https://image.tmdb.org/t/p/w500/3zqlKdOttWyExzopVxglz50Vjxq.jpg",
    "year": "1995",
    "runtime": "103m",
    "genre": "Comedy / Drama / Romance",
    "director": "Jodie Foster",
    "cast": "Holly Hunter, Robert Downey Jr., Anne Bancroft, Charles Durning, Dylan McDermott, Geraldine Chaplin",
    "synopsis": "After losing her job, making out with her soon-to-be former boss, and finding out that her daughter plans to spend Thanksgiving with her boyfriend, Claudia Larson faces spending the holiday with her unhinged family.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "categories": [
      "christmas"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Home Improvement - Season 1",
    "tmdbTitle": "Home Improvement",
    "type": "tv",
    "tmdbId": 1558,
    "poster": "https://image.tmdb.org/t/p/w500/aBBXL6YIYbUPBRAVYdEUW46oqsA.jpg",
    "year": "1991",
    "runtime": "22m",
    "genre": "Comedy",
    "director": "Carmen Finestra, Matt Williams",
    "cast": "Tim Allen, Patricia Richardson, Earl Hindman, Richard Karn, Debbe Dunning, Zachery Ty Bryan",
    "synopsis": "The daily trials and tribulations of handyman Tim Taylor, a TV show host raising three boys with help from his loyal co-host, domineering wife, and unseen neighbor.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "season": 1,
    "rated": "TV-PG"
  },
  {
    "title": "Home Improvement - Season 2",
    "tmdbTitle": "Home Improvement",
    "type": "tv",
    "tmdbId": 1558,
    "season": 2,
    "poster": "https://image.tmdb.org/t/p/w500/wKaAPn2XYKHBZSUzYvyN0KTtBXQ.jpg",
    "year": "1992",
    "runtime": "22m",
    "genre": "Comedy",
    "director": "Carmen Finestra",
    "cast": "Tim Allen, Patricia Richardson, Earl Hindman, Richard Karn, Debbe Dunning, Zachery Ty Bryan",
    "synopsis": "Tim's ego and love for tools grow, clashing hilariously with family life, neighbors, and the elusive wisdom of Wilson.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-PG"
  },
  {
    "title": "Hook",
    "tmdbTitle": "Hook",
    "type": "movie",
    "tmdbId": 879,
    "poster": "https://image.tmdb.org/t/p/w500/a6rB1lGXoGms7gWxRfJneQmAjNV.jpg",
    "year": "1991",
    "runtime": "142m",
    "genre": "Adventure / Fantasy / Comedy / Family",
    "director": "Steven Spielberg",
    "cast": "Dustin Hoffman, Robin Williams, Julia Roberts, Bob Hoskins, Maggie Smith, Caroline Goodall",
    "synopsis": "The boy who wasn't supposed to grow up—Peter Pan—does just that, becoming a soulless corporate lawyer whose workaholism could cost him his wife and kids. During his trip to see Granny Wendy in London, the vengeful Capt. Hook kidnaps Peter's kids and forces Peter to return to Neverland.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG"
  },
  {
    "title": "Hop",
    "type": "movie",
    "tmdbId": 50359,
    "poster": "https://image.tmdb.org/t/p/w500/2FrDmwXWjRE1zpNP288YncRt5RF.jpg",
    "year": "2011",
    "runtime": "95m",
    "genre": "Animation / Comedy / Family",
    "director": "Tim Hill",
    "cast": "Russell Brand, James Marsden, Kaley Cuoco, Hank Azaria, Elizabeth Perkins, Gary Cole",
    "synopsis": "E.B., the Easter Bunny's teenage son, heads to Hollywood, determined to become a drummer in a rock 'n' roll band. In L.A., he's taken in by Fred after the out-of-work slacker hits E.B. with his car.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "PG",
    "tmdbTitle": "Hop"
  },
  {
    "title": "Horrible Bosses",
    "type": "movie",
    "tmdbId": 51540,
    "poster": "https://image.tmdb.org/t/p/w500/uQkUwgyFHAm0jGQERPG6Z9o9Zbj.jpg",
    "year": "2011",
    "runtime": "98m",
    "genre": "Comedy / Crime",
    "director": "Seth Gordon",
    "cast": "Jason Bateman, Charlie Day, Jason Sudeikis, Kevin Spacey, Jennifer Aniston, Colin Farrell",
    "synopsis": "For Nick, Kurt and Dale, the only thing that would make the daily grind more tolerable would be to grind their intolerable bosses into dust. Quitting is not an option, so, with the benefit of a few-too-many drinks and some dubious advice from a hustling ex-con, the three friends devise a convoluted and seemingly foolproof plan to rid themselves of their respective employers... permanently.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R",
    "tmdbTitle": "Horrible Bosses"
  },
  {
    "title": "Horton Hears a Who!",
    "tmdbTitle": "Horton Hears a Who!",
    "type": "movie",
    "tmdbId": 12222,
    "poster": "https://image.tmdb.org/t/p/w500/6k47Z3A5zI2rxubTMwiLyIqQLLr.jpg",
    "year": "2008",
    "runtime": "86m",
    "genre": "Animation / Comedy / Family / Adventure / Fantasy",
    "director": "Jimmy Hayward, Steve Martino",
    "cast": "Jim Carrey, Steve Carell, Carol Burnett, Will Arnett, Seth Rogen, Dan Fogler",
    "synopsis": "An imaginative elephant named Horton hears a faint cry for help coming from a tiny speck of dust floating through the air. Horton suspects there may be life on that speck and despite a surrounding community, who thinks he has lost his mind, he is determined to save the tiny particle.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Hot Rod",
    "tmdbTitle": "Hot Rod",
    "type": "movie",
    "tmdbId": 10074,
    "poster": "https://image.tmdb.org/t/p/w500/jRkt03dXCVKnbvcQm3ygU1cjg9Y.jpg",
    "year": "2007",
    "runtime": "88m",
    "genre": "Comedy / Action",
    "director": "Akiva Schaffer",
    "cast": "Andy Samberg, Isla Fisher, Jorma Taccone, Bill Hader, Danny McBride, Chris Parnell",
    "synopsis": "For Rod Kimble, performing stunts is a way of life, even though he is rather accident-prone. Poor Rod cannot even get any respect from his stepfather, Frank, who beats him up in weekly sparring matches. When Frank falls ill, Rod devises his most outrageous stunt yet to raise money for Frank's operation -- and then Rod will kick Frank's butt.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Hot Shots!",
    "tmdbTitle": "Hot Shots!",
    "type": "movie",
    "tmdbId": 9595,
    "poster": "https://image.tmdb.org/t/p/w500/koLIB5263emHxewmwgBBK26vjeS.jpg",
    "year": "1991",
    "runtime": "85m",
    "genre": "Action / Comedy / War",
    "director": "Jim Abrahams",
    "cast": "Charlie Sheen, Cary Elwes, Valeria Golino, Lloyd Bridges, Kevin Dunn, Jon Cryer",
    "synopsis": "The gang that created Airplane! and The Naked Gun sets its sights on Top Gun in this spoof. Topper Harley is a talented but unstable fighter pilot with an axe to grind: clearing the family name. His mission is to avenge his father and save a mission sabotaged by greedy weapons manufacturers. He also gets involved in a relationship with Ramada Thompson, a woman with an unusually talented stomach. Hot Shots! makes fun of a variety of other films, from Dances with Wolves to The Fabulous Baker Boys.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Hot Shots! Part Deux",
    "tmdbTitle": "Hot Shots! Part Deux",
    "type": "movie",
    "tmdbId": 9255,
    "poster": "https://image.tmdb.org/t/p/w500/zh9EGK970GHo10ETclWBOjZVUOK.jpg",
    "year": "1993",
    "runtime": "88m",
    "genre": "Action / Comedy / War",
    "director": "Jim Abrahams",
    "cast": "Charlie Sheen, Lloyd Bridges, Valeria Golino, Richard Crenna, Rowan Atkinson, Miguel Ferrer",
    "synopsis": "Topper Harley is found to be working as an odd-job-man in a monastery. The CIA want him to lead a rescue mission into Iraq, to rescue the last rescue team, who went in to rescue the last rescue team—who went in to rescue hostages left behind after Desert Storm.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "House - Complete Eighth Season",
    "tmdbTitle": "House",
    "type": "tv",
    "tmdbId": 1408,
    "poster": "https://image.tmdb.org/t/p/w500/tYDeOATjEGDIpyoEaYTrVHH3aj9.jpg",
    "year": "2011",
    "runtime": "44m",
    "genre": "Drama",
    "director": "",
    "cast": "Hugh Laurie, Robert Sean Leonard, Omar Epps, Jesse Spencer, Odette Annable, Peter Jacobson",
    "synopsis": "Dr. Gregory House, a drug-addicted, unconventional, misanthropic medical genius, leads a team of diagnosticians at the fictional Princeton–Plainsboro Teaching Hospital in New Jersey.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "House - Complete Fifth Season",
    "tmdbTitle": "House",
    "type": "tv",
    "tmdbId": 1408,
    "poster": "https://image.tmdb.org/t/p/w500/kb5AW0CzjvxqcGQD66jLYlqIPXW.jpg",
    "year": "2008",
    "runtime": "44m",
    "genre": "Drama",
    "director": "",
    "cast": "Hugh Laurie, Robert Sean Leonard, Omar Epps, Jesse Spencer, Odette Annable, Peter Jacobson",
    "synopsis": "Dr. Gregory House, a drug-addicted, unconventional, misanthropic medical genius, leads a team of diagnosticians at the fictional Princeton–Plainsboro Teaching Hospital in New Jersey.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "House - Complete Fourth Season",
    "tmdbTitle": "House",
    "type": "tv",
    "tmdbId": 1408,
    "poster": "https://image.tmdb.org/t/p/w500/CryJFbwif5U1VViZ5EkmeomD3q.jpg",
    "year": "2007",
    "runtime": "44m",
    "genre": "Drama",
    "director": "",
    "cast": "Hugh Laurie, Robert Sean Leonard, Omar Epps, Jesse Spencer, Odette Annable, Peter Jacobson",
    "synopsis": "Dr. Gregory House, a drug-addicted, unconventional, misanthropic medical genius, leads a team of diagnosticians at the fictional Princeton–Plainsboro Teaching Hospital in New Jersey.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "House - Complete Second Season",
    "tmdbTitle": "House",
    "type": "tv",
    "tmdbId": 1408,
    "poster": "https://image.tmdb.org/t/p/w500/j2LxTsMhXYqfi4k9Vome8kQc26U.jpg",
    "year": "2005",
    "runtime": "44m",
    "genre": "Drama",
    "director": "",
    "cast": "Hugh Laurie, Robert Sean Leonard, Omar Epps, Jesse Spencer, Odette Annable, Peter Jacobson",
    "synopsis": "Dr. Gregory House, a drug-addicted, unconventional, misanthropic medical genius, leads a team of diagnosticians at the fictional Princeton–Plainsboro Teaching Hospital in New Jersey.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "House - Complete Seventh Season",
    "tmdbTitle": "House",
    "type": "tv",
    "tmdbId": 1408,
    "poster": "https://image.tmdb.org/t/p/w500/x62Ii2v8fZer0jhpT4w9ngdUE4j.jpg",
    "year": "2010",
    "runtime": "44m",
    "genre": "Drama",
    "director": "",
    "cast": "Hugh Laurie, Robert Sean Leonard, Omar Epps, Jesse Spencer, Odette Annable, Peter Jacobson",
    "synopsis": "Dr. Gregory House, a drug-addicted, unconventional, misanthropic medical genius, leads a team of diagnosticians at the fictional Princeton–Plainsboro Teaching Hospital in New Jersey.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "House - Complete Sixth Season",
    "tmdbTitle": "House",
    "type": "tv",
    "tmdbId": 1408,
    "poster": "https://image.tmdb.org/t/p/w500/hhcJGHhq2xMUCp2sGRrw523M7Zx.jpg",
    "year": "2009",
    "runtime": "44m",
    "genre": "Drama",
    "director": "",
    "cast": "Hugh Laurie, Robert Sean Leonard, Omar Epps, Jesse Spencer, Odette Annable, Peter Jacobson",
    "synopsis": "Dr. Gregory House, a drug-addicted, unconventional, misanthropic medical genius, leads a team of diagnosticians at the fictional Princeton–Plainsboro Teaching Hospital in New Jersey.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "House - Complete Third Season",
    "tmdbTitle": "House",
    "type": "tv",
    "tmdbId": 1408,
    "poster": "https://image.tmdb.org/t/p/w500/muuLevUfVbpq87lWljfZ8HLga6b.jpg",
    "year": "2006",
    "runtime": "44m",
    "genre": "Drama",
    "director": "",
    "cast": "Hugh Laurie, Robert Sean Leonard, Omar Epps, Jesse Spencer, Odette Annable, Peter Jacobson",
    "synopsis": "Dr. Gregory House, a drug-addicted, unconventional, misanthropic medical genius, leads a team of diagnosticians at the fictional Princeton–Plainsboro Teaching Hospital in New Jersey.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "House - Season 1",
    "tmdbTitle": "House",
    "type": "tv",
    "tmdbId": 1408,
    "poster": "https://image.tmdb.org/t/p/w500/3Cz7ySOQJmqiuTdrc6CY0r65yDI.jpg",
    "year": "2004",
    "runtime": "44m",
    "genre": "Drama",
    "director": "David Shore",
    "cast": "Hugh Laurie, Robert Sean Leonard, Omar Epps, Jesse Spencer, Odette Annable, Peter Jacobson",
    "synopsis": "Dr. Gregory House, a drug-addicted, unconventional, misanthropic medical genius, leads a team of diagnosticians at the fictional Princeton–Plainsboro Teaching Hospital in New Jersey.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "season": 1,
    "rated": "TV-14"
  },
  {
    "title": "Houseboat",
    "tmdbTitle": "Houseboat",
    "type": "movie",
    "tmdbId": 1377,
    "poster": "https://image.tmdb.org/t/p/w500/nfaOBiZktPHOV0f3DTqTftgTo3B.jpg",
    "year": "1958",
    "runtime": "110m",
    "genre": "Rom-Com / Comedy / Romance",
    "director": "Melville Shavelson",
    "cast": "Cary Grant, Sophia Loren, Martha Hyer, Harry Guardino, Eduardo Ciannelli, Murray Hamilton",
    "synopsis": "An Italian socialite on the run signs on as housekeeper for a widower with three children.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "rated": "NR"
  },
  {
    "title": "Housemaid, The",
    "tmdbTitle": "The Housemaid",
    "type": "movie",
    "tmdbId": 1368166,
    "poster": "https://image.tmdb.org/t/p/w500/cWsBscZzwu5brg9YjNkGewRUvJX.jpg",
    "year": "2025",
    "runtime": "131m",
    "genre": "Mystery / Thriller",
    "director": "Paul Feig",
    "cast": "Sydney Sweeney, Amanda Seyfried, Brandon Sklenar, Michele Morrone, Indiana Elle, Sarah Cooper",
    "synopsis": "Trying to escape her past, Millie Calloway accepts a job as a live-in housemaid for the wealthy Nina and Andrew Winchester. But what begins as a dream job quickly unravels into something far more dangerous—a sexy, seductive game of secrets, scandal, and power.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "How I Met Your Mother - Season 1",
    "tmdbTitle": "How I Met Your Mother",
    "type": "tv",
    "tmdbId": 1100,
    "season": 1,
    "poster": "https://image.tmdb.org/t/p/w500/7n8OEMRgIVkyPfswdBaftEBqQnI.jpg",
    "year": "2005",
    "runtime": "",
    "genre": "Comedy",
    "director": "Craig Thomas",
    "cast": "Josh Radnor, Neil Patrick Harris, Jason Segel, Alyson Hannigan, Cobie Smulders, Cristin Milioti",
    "synopsis": "A love story in reverse: How I Met Your Mother is a fresh new comedy about Ted (Josh Radnor) and how he fell in love. When Ted's best friends Marshall (Jason Segel) and Lily (Alyson Hannigan) decide to tie the knot, it sparks the search for his own Miss Right. Helping him in his quest is his bar-hopping \"wing-man\" Barney (Neil Patrick Harris), a confirmed bachelor with plenty of wild schemes for picking up women. Ted's sights are set on the charming and independent Robin (Cobie Smulders), but destiny may have something different in mind. Told through a series of flashbacks, Ted recalls his single days, the highs and lows of dating and the search for true love.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "How I Met Your Mother - Season 2",
    "tmdbTitle": "How I Met Your Mother",
    "type": "tv",
    "tmdbId": 1100,
    "season": 2,
    "poster": "https://image.tmdb.org/t/p/w500/8OEKsU865P88LrAO6dZ157VNvHV.jpg",
    "year": "2006",
    "runtime": "",
    "genre": "Comedy",
    "director": "Craig Thomas",
    "cast": "Josh Radnor, Neil Patrick Harris, Jason Segel, Alyson Hannigan, Cobie Smulders, Cristin Milioti",
    "synopsis": "The woman of his dreams is out there — the question is, who is she? — Told in a series of flash backs, How I Met Your Mother is the hilariously unpredictable story of how twenty-something Ted meets his soul mate and says goodbye to the singles world of pick-up lines, one night stands, and relationship \"deal-breakers.\" With friends Marshall and Lily's wedding fast approaching, the outrageously inappropriate Barney remains a consummate bachelor, while Ted's romance with Robin heats up, but is she really the one for him? Things have a funny way of working out in this delightfully fresh and fast-paced comedy.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "How I Met Your Mother - Season 3",
    "tmdbTitle": "How I Met Your Mother",
    "type": "tv",
    "tmdbId": 1100,
    "season": 3,
    "poster": "https://image.tmdb.org/t/p/w500/4QwuGNHzByZxXftS01EMbks7Cn7.jpg",
    "year": "2007",
    "runtime": "",
    "genre": "Comedy",
    "director": "Craig Thomas",
    "cast": "Josh Radnor, Neil Patrick Harris, Jason Segel, Alyson Hannigan, Cobie Smulders, Cristin Milioti",
    "synopsis": "It's Season Three and the search for a soul mate has never been so wildly inappropriate! Thirty-year-old Ted is still looking for Miss Right, but his road to domestic bliss is improbably paved with punk rock girls, tattoos, adult video expos and an epic St. Patrick's Day bender. Meanwhile, as Marshall and Lily adjust to the quirks of married life, the outrageously incorrigible Barney commits a major violation of \"The Bro Code.\" Plus, Season Three features a host of hilarious guest stars, including BRITNEY SPEARS, SARAH CHALKE (TV's Scrubs), ENRIQUE IGLESIAS, MANDY MOORE and supermodel HEIDI KLUM.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "How I Met Your Mother - Season 4",
    "tmdbTitle": "How I Met Your Mother",
    "type": "tv",
    "tmdbId": 1100,
    "season": 4,
    "poster": "https://image.tmdb.org/t/p/w500/8Ly76CWFpQ6voKvUZmOKsBwF6qH.jpg",
    "year": "2008",
    "runtime": "",
    "genre": "Comedy",
    "director": "Craig Thomas",
    "cast": "Josh Radnor, Neil Patrick Harris, Jason Segel, Alyson Hannigan, Cobie Smulders, Cristin Milioti",
    "synopsis": "Loaded with irresistible laughter and filled with outrageous fun, there's just one word for the hit comedy How I Met Your Mother: Awesomeness!\n\nFrom dating dilemmas to career conundrums, the recently engaged Ted and his feisty friends find themselves at the crossroads of young adult life. While newlyweds Marshall and Lily contemplate parenthood, single gal Robin explores the advantages of having \"friends with benefits.\" Meanwhile, the irrepressible, opinionated Barney continues his hilariously dogged pursuit of the fairer sex. As for Ted, his Miss Right is out there, but amid bar brawls and blizzards, how will he ever find her?",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "How I Met Your Mother - Season 5",
    "tmdbTitle": "How I Met Your Mother",
    "type": "tv",
    "tmdbId": 1100,
    "season": 5,
    "poster": "https://image.tmdb.org/t/p/w500/hNwfnZpuiTfSRCEJz77IO3Kvib6.jpg",
    "year": "2009",
    "runtime": "",
    "genre": "Comedy",
    "director": "Craig Thomas",
    "cast": "Josh Radnor, Neil Patrick Harris, Jason Segel, Alyson Hannigan, Cobie Smulders, Cristin Milioti",
    "synopsis": "Suit up for the hilarious Season Five of How I Met Your Mother, the outrageous, Emmy®-nominated hit starring Neil Patrick Harris, Jason Segel and Alyson Hannigan! The show's funniest season to date is loaded with hook-ups, break-ups and the return of Slapsgiving — not to mention the hottest guest stars imaginable, including Jennifer Lopez, Carrie Underwood, Amanda Peet and Rachel Bilson. On the dating front, Barney and Robin take their relationship to the next level — before calling it off — and Ted meets the roommate of his future wife in this uproarious, modern-day love story told in reverse.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "How I Met Your Mother - Season 6",
    "tmdbTitle": "How I Met Your Mother",
    "type": "tv",
    "tmdbId": 1100,
    "season": 6,
    "poster": "https://image.tmdb.org/t/p/w500/fKKZ5Zns5ISPoF4lwH0a14TgBxp.jpg",
    "year": "2010",
    "runtime": "",
    "genre": "Comedy",
    "director": "Craig Thomas",
    "cast": "Josh Radnor, Neil Patrick Harris, Jason Segel, Alyson Hannigan, Cobie Smulders, Cristin Milioti",
    "synopsis": "The more things change, the more things get interesting in this all-new hilarious season of How I Met Your Mother. Ted's (Josh Radnor) search for \"the one\" continues while Marshall and Lily (Jason Segel and Alyson Hannigan) hope to become parents, Barney (Neil Patrick Harris) makes an uproariously awkward attempt to find his real father, and Robin (Cobie Smulders) finally feels like a true New Yorker. Featuring epic guest stars like Katy Perry and Jorge Garcia as \"The Blitz,\" Season Six is filled with just plain awesomeness.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "How the Grinch Stole Christmas",
    "tmdbTitle": "How the Grinch Stole Christmas",
    "type": "movie",
    "tmdbId": 8871,
    "poster": "https://image.tmdb.org/t/p/w500/1WZbbPApEivA421gCOluuzMMKCk.jpg",
    "year": "2000",
    "runtime": "105m",
    "genre": "Family / Comedy / Fantasy",
    "director": "Ron Howard",
    "cast": "Jim Carrey, Taylor Momsen, Jeffrey Tambor, Christine Baranski, Bill Irwin, Molly Shannon",
    "synopsis": "The Grinch decides to rob Whoville of Christmas - but a dash of kindness from little Cindy Lou Who and her family may be enough to melt his heart...",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "christmas"
    ],
    "rated": "PG"
  },
  {
    "title": "How the Grinch Stole Christmas!",
    "type": "movie",
    "tmdbId": 13377,
    "poster": "https://image.tmdb.org/t/p/w500/7ir0iRuPK9OEuH569cp0nF5CJce.jpg",
    "year": "1966",
    "runtime": "25m",
    "genre": "Animation / Family / Comedy",
    "director": "Chuck Jones",
    "cast": "Boris Karloff, June Foray, Dal McKennon, Thurl Ravenscroft",
    "synopsis": "Bitter and hateful, the Grinch is irritated at the thought of a nearby village having a happy time celebrating Christmas. Disguised as Santa Claus, with his dog made to look like a reindeer, he decides to raid the village to steal all the Christmas things.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere",
      "Prime"
    ],
    "categories": [
      "christmas",
      "animated"
    ],
    "rated": "G",
    "tmdbTitle": "How the Grinch Stole Christmas!"
  },
  {
    "title": "How to Lose a Guy in 10 Days",
    "tmdbTitle": "How to Lose a Guy in 10 Days",
    "type": "movie",
    "tmdbId": 9919,
    "poster": "https://image.tmdb.org/t/p/w500/2dlftyPz7mTYbrsPvTogyFmYd7d.jpg",
    "year": "2003",
    "runtime": "116m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Donald Petrie",
    "cast": "Kate Hudson, Matthew McConaughey, Adam Goldberg, Bebe Neuwirth, Michael Michele, Shalom Harlow",
    "synopsis": "It's the battle of wills, as Andie needs to prove she can dump a guy in 10 days, whereas Ben needs to prove he can win a girl in 10 days. Now, the clock is ticking—and the wildly entertaining comedy smash is off and running in this irresistible tale of sex, lies and outrageous romantic fireworks!",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "How to Train Your Dragon",
    "tmdbTitle": "How to Train Your Dragon",
    "type": "movie",
    "tmdbId": 10191,
    "poster": "https://image.tmdb.org/t/p/w500/ygGmAO60t8GyqUo9xYeYxSZAR3b.jpg",
    "year": "2010",
    "runtime": "98m",
    "genre": "Fantasy / Adventure / Animation / Family",
    "director": "Chris Sanders",
    "cast": "Jay Baruchel, Gerard Butler, Craig Ferguson, America Ferrera, Jonah Hill, Christopher Mintz-Plasse",
    "synopsis": "As the son of a Viking leader on the cusp of manhood, shy Hiccup Horrendous Haddock III faces a rite of passage: he must kill a dragon to prove his warrior mettle. But after downing a feared dragon, he realizes that he no longer wants to destroy it, and instead befriends the beast – which he names Toothless – much to the chagrin of his warrior father.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG"
  },
  {
    "title": "How to Train Your Dragon 2",
    "tmdbTitle": "How to Train Your Dragon 2",
    "type": "movie",
    "tmdbId": 82702,
    "poster": "https://image.tmdb.org/t/p/w500/d13Uj86LdbDLrfDoHR5aDOFYyJC.jpg",
    "year": "2014",
    "runtime": "102m",
    "genre": "Fantasy / Action / Adventure / Animation / Family",
    "director": "Dean DeBlois",
    "cast": "Jay Baruchel, Cate Blanchett, Gerard Butler, Craig Ferguson, America Ferrera, Jonah Hill",
    "synopsis": "Five years after uniting the dragons and Vikings of Berk, Hiccup and Toothless soar beyond their homeland, charting the vast unknown. During one of their adventures, the pair discover a secret cave that houses hundreds of wild dragons -- and a mysterious dragon rider with a startling connection to Hiccup. And as the ruthless dragon conqueror Drago Bludvist rises to seize control of both dragons and people alike, Hiccup must step into his role as a true leader and, alongside his friends and Toothless, protect Berk from a devastating war.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [],
    "rated": "PG"
  },
  {
    "title": "Hudson Hawk",
    "tmdbTitle": "Hudson Hawk",
    "type": "movie",
    "tmdbId": 9292,
    "poster": "https://image.tmdb.org/t/p/w500/2AiR7HZuIOUdJp6LYOEOA8z7pF3.jpg",
    "year": "1991",
    "runtime": "100m",
    "genre": "Action / Adventure / Comedy",
    "director": "Michael Lehmann",
    "cast": "Bruce Willis, Danny Aiello, Andie MacDowell, James Coburn, Richard E. Grant, Sandra Bernhard",
    "synopsis": "Eddie Hawkins, called Hudson Hawk has just been released from ten years of prison and is planning to spend the rest of his life honestly. But then the crazy Mayflower couple blackmail him to steal some of the works of Leonardo da Vinci. If he refuses, they threaten to kill his friend Tommy.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Hugo",
    "tmdbTitle": "Hugo",
    "type": "movie",
    "tmdbId": 44826,
    "poster": "https://image.tmdb.org/t/p/w500/1dxRq3o3l3bVWNRvvSb7rRf68qp.jpg",
    "year": "2011",
    "runtime": "126m",
    "genre": "Adventure / Drama / Family",
    "director": "Martin Scorsese",
    "cast": "Asa Butterfield, Ben Kingsley, Chloë Grace Moretz, Sacha Baron Cohen, Ray Winstone, Emily Mortimer",
    "synopsis": "Orphaned and alone except for an uncle, Hugo Cabret lives in the walls of a train station in 1930s Paris. Hugo's job is to oil and maintain the station's clocks, but to him, his more important task is to protect a broken automaton and notebook left to him by his late father. Accompanied by the goddaughter of an embittered toy merchant, Hugo embarks on a quest to solve the mystery of the automaton and find a place he can call home.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG"
  },
  {
    "title": "Hunchback of Notre Dame, The",
    "tmdbTitle": "The Hunchback of Notre Dame",
    "type": "movie",
    "tmdbId": 10545,
    "poster": "https://image.tmdb.org/t/p/w500/dmMBtXuFzZzLYgeQXkOkg98w2Ak.jpg",
    "year": "1996",
    "runtime": "91m",
    "genre": "Drama / Animation / Family",
    "director": "Gary Trousdale, Kirk Wise",
    "cast": "Tom Hulce, Demi Moore, Kevin Kline, Tony Jay, Charles Kimbrough, Mary Wickes",
    "synopsis": "Isolated bell-ringer Quasimodo wishes to leave Notre Dame tower against the wishes of Judge Claude Frollo, his stern guardian and Paris' strait-laced Minister of Justice. His first venture to the outside world finds him Esmeralda, a kind-hearted and fearless Romani woman who openly stands up to Frollo's tyranny.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Hunger Games, The",
    "tmdbTitle": "The Hunger Games",
    "type": "movie",
    "tmdbId": 70160,
    "poster": "https://image.tmdb.org/t/p/w500/apa5G43Hha7kH7wJG0gkkHT7FA9.jpg",
    "year": "2012",
    "runtime": "142m",
    "genre": "Science Fiction / Adventure / Action / Thriller",
    "director": "Gary Ross",
    "cast": "Jennifer Lawrence, Josh Hutcherson, Liam Hemsworth, Woody Harrelson, Elizabeth Banks, Lenny Kravitz",
    "synopsis": "In a dystopian society where the Capitol forces each district to send two young tributes to fight to the death in a televised spectacle, a girl volunteers to take her sister’s place, setting the stage for a struggle of survival and defiance.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Hunger Games: Catching Fire, The",
    "tmdbTitle": "The Hunger Games: Catching Fire",
    "type": "movie",
    "tmdbId": 101299,
    "poster": "https://image.tmdb.org/t/p/w500/vrQHDXjVmbYzadOXQ0UaObunoy2.jpg",
    "year": "2013",
    "runtime": "146m",
    "genre": "Adventure / Action / Science Fiction",
    "director": "Francis Lawrence",
    "cast": "Jennifer Lawrence, Josh Hutcherson, Liam Hemsworth, Woody Harrelson, Elizabeth Banks, Donald Sutherland",
    "synopsis": "After surviving the Hunger Games, Katniss and Peeta struggle with the consequences of their victory as unrest spreads across Panem. Forced back into the spotlight, they become symbols of hope and resistance while the Capitol prepares a new and deadly challenge that will change the future of the nation forever.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Hunger Games: Mockingjay - Part 1, The",
    "tmdbTitle": "The Hunger Games: Mockingjay - Part 1",
    "type": "movie",
    "tmdbId": 131631,
    "poster": "https://image.tmdb.org/t/p/w500/4FAA18ZIja70d1Tu5hr5cj2q1sB.jpg",
    "year": "2014",
    "runtime": "123m",
    "genre": "Science Fiction / Adventure / Thriller",
    "director": "Francis Lawrence",
    "cast": "Jennifer Lawrence, Josh Hutcherson, Liam Hemsworth, Woody Harrelson, Elizabeth Banks, Julianne Moore",
    "synopsis": "After surviving the Quarter Quell, Katniss finds herself in the hidden stronghold of District 13, where the rebellion against the Capitol is gaining momentum. Struggling with the weight of becoming the symbol of resistance, she must navigate fragile alliances while trying to protect those she loves. As propaganda battles rage and Panem moves closer to full-scale war, Katniss is forced to confront the true cost of revolution.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Hunger Games: Mockingjay - Part 2, The",
    "tmdbTitle": "The Hunger Games: Mockingjay - Part 2",
    "type": "movie",
    "tmdbId": 131634,
    "poster": "https://image.tmdb.org/t/p/w500/lImKHDfExAulp16grYm8zD5eONE.jpg",
    "year": "2015",
    "runtime": "137m",
    "genre": "Action / Adventure / Science Fiction",
    "director": "Francis Lawrence",
    "cast": "Jennifer Lawrence, Josh Hutcherson, Liam Hemsworth, Woody Harrelson, Elizabeth Banks, Julianne Moore",
    "synopsis": "As the war between the Capitol and the districts reaches its peak, Katniss Everdeen embarks on a perilous mission to liberate Panem and confront President Snow. Joined by a team of trusted allies, she navigates deadly traps, shifting loyalties, and the heavy cost of rebellion, determined to bring freedom to her people and end the Hunger Games once and for all.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Hunger Games: The Ballad of Songbirds & Snakes, The",
    "tmdbTitle": "The Hunger Games: The Ballad of Songbirds & Snakes",
    "type": "movie",
    "tmdbId": 695721,
    "poster": "https://image.tmdb.org/t/p/w500/mBaXZ95R2OxueZhvQbcEWy2DqyO.jpg",
    "year": "2023",
    "runtime": "157m",
    "genre": "Science Fiction / Action",
    "director": "Francis Lawrence",
    "cast": "Tom Blyth, Rachel Zegler, Peter Dinklage, Jason Schwartzman, Hunter Schafer, Josh Rivera",
    "synopsis": "64 years before he becomes the tyrannical president of Panem, Coriolanus Snow sees a chance for a change in fortunes when he mentors Lucy Gray Baird, the female tribute from District 12.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Hush",
    "type": "movie",
    "tmdbId": 17941,
    "poster": "https://image.tmdb.org/t/p/w500/muUx7SqlYE9kb1W4xzK7AaJueeN.jpg",
    "year": "1998",
    "runtime": "95m",
    "genre": "Drama / Thriller",
    "director": "Jonathan Darby",
    "cast": "Jessica Lange, Gwyneth Paltrow, Johnathon Schaech, Nina Foch, Debi Mazar, Kaiulani Lee",
    "synopsis": "Jackson and Helen are in love and about to have their first child when they move in with Jackson's mother, Martha, in order to take care of the family estate. But all is not well in this household. Martha is jealous of her son's affection for Helen, and, despite her Southern smile, she's starting to act strangely. As Helen tries to create a happy home life, Martha attempts to divide the family so that Jackson will become hers alone.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "Hush",
    "rated": "PG-13"
  },
  {
    "title": "I Know What You Did Last Summer",
    "tmdbTitle": "I Know What You Did Last Summer",
    "type": "movie",
    "tmdbId": 3597,
    "poster": "https://image.tmdb.org/t/p/w500/dQyaJx0SptDqvQcAewAr8FAtLB2.jpg",
    "year": "1997",
    "runtime": "102m",
    "genre": "Horror / Thriller / Mystery",
    "rated": "R",
    "director": "Jim Gillespie",
    "cast": "Jennifer Love Hewitt, Freddie Prinze Jr., Sarah Michelle Gellar, Ryan Phillippe, Bridgette Wilson, Johnny Galecki",
    "synopsis": "After an accident on a winding road, four teens make the fatal mistake of dumping their victim's body into the sea. Exactly one year later, the deadly secret resurfaces as they're stalked by a hook-handed figure.",
    "physical": [
      "DVD"
    ],
    "digital": []
  },
  {
    "title": "I Love You, Man",
    "tmdbTitle": "I Love You, Man",
    "type": "movie",
    "tmdbId": 16538,
    "poster": "https://image.tmdb.org/t/p/w500/xr4zAYsvgTzvMMiWu6qCAP9WBer.jpg",
    "year": "2009",
    "runtime": "105m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "John Hamburg",
    "cast": "Paul Rudd, Jason Segel, Rashida Jones, Andy Samberg, J.K. Simmons, Jane Curtin",
    "synopsis": "Peter Klaven is a successful real estate agent who, upon getting engaged to the woman of his dreams, Zooey, discovers, to his dismay and chagrin, that he has no male friend close enough to serve as his Best Man. Peter immediately sets out to rectify the situation, embarking on a series of bizarre and awkward \"man-dates.\"",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "I Now Pronounce You Chuck & Larry",
    "type": "movie",
    "tmdbId": 3563,
    "poster": "https://image.tmdb.org/t/p/w500/vF0yEaGyXYsHWRTMmeJaJKp43bj.jpg",
    "year": "2007",
    "runtime": "115m",
    "genre": "Comedy / Romance",
    "director": "Dennis Dugan",
    "cast": "Adam Sandler, Kevin James, Jessica Biel, Dan Aykroyd, Ving Rhames, Steve Buscemi",
    "synopsis": "Firefighters Chuck Ford and Larry Valentine are guy's guys, loyal to the core—which is why when widower Larry asks Chuck to pose as his lover so that he can get domestic partner benefits for his kids, his buddy agrees. However, things get dicey when a bureaucrat comes calling, and the boys are forced to present a picture of domestic bliss.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "I Now Pronounce You Chuck & Larry"
  },
  {
    "title": "I, Robot",
    "type": "movie",
    "tmdbId": 2048,
    "poster": "https://image.tmdb.org/t/p/w500/efwv6F2lGaghjPpBRSINHtoEiZB.jpg",
    "year": "2004",
    "runtime": "115m",
    "genre": "Action / Science Fiction",
    "director": "Alex Proyas",
    "cast": "Will Smith, Bridget Moynahan, Alan Tudyk, James Cromwell, Bruce Greenwood, Adrian Ricard",
    "synopsis": "In 2035, where robots are commonplace and abide by the three laws of robotics, a technophobic cop investigates an apparent suicide. Suspecting that a robot may be responsible for the death, his investigation leads him to believe that humanity may be in danger.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "I, Robot"
  },
  {
    "title": "Ice Age",
    "tmdbTitle": "Ice Age",
    "type": "movie",
    "tmdbId": 425,
    "poster": "https://image.tmdb.org/t/p/w500/gLhHHZUzeseRXShoDyC4VqLgsNv.jpg",
    "year": "2002",
    "runtime": "81m",
    "genre": "Animation / Comedy / Family / Adventure",
    "director": "Chris Wedge",
    "cast": "Ray Romano, John Leguizamo, Denis Leary, Goran Višnjić, Jack Black, Cedric the Entertainer",
    "synopsis": "Manny the mammoth, Sid the loquacious sloth, and Diego the sabre-toothed tiger go on a comical quest to return a human baby back to his father, across a world on the brink of an ice age.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "animated"
    ],
    "rated": "PG"
  },
  {
    "title": "Ice Age: Dawn of the Dinosaurs",
    "tmdbTitle": "Ice Age: Dawn of the Dinosaurs",
    "type": "movie",
    "tmdbId": 8355,
    "poster": "https://image.tmdb.org/t/p/w500/cXOLaxcNjNAYmEx1trZxOTKhK3Q.jpg",
    "year": "2009",
    "runtime": "94m",
    "genre": "Animation / Comedy / Family / Adventure",
    "director": "Carlos Saldanha",
    "cast": "Ray Romano, John Leguizamo, Denis Leary, Simon Pegg, Seann William Scott, Josh Peck",
    "synopsis": "Times are changing for Manny the moody mammoth, Sid the motor mouthed sloth and Diego the crafty saber-toothed tiger. Life heats up for our heroes when they meet some new and none-too-friendly neighbors – the mighty dinosaurs.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "PG"
  },
  {
    "title": "Ice Age: The Meltdown",
    "tmdbTitle": "Ice Age: The Meltdown",
    "type": "movie",
    "tmdbId": 950,
    "poster": "https://image.tmdb.org/t/p/w500/zDduhCHasKQ9YOTvlOreHem7Wbi.jpg",
    "year": "2006",
    "runtime": "91m",
    "genre": "Animation / Family / Comedy / Adventure",
    "director": "Carlos Saldanha",
    "cast": "Ray Romano, John Leguizamo, Denis Leary, Queen Latifah, Seann William Scott, Josh Peck",
    "synopsis": "Diego, Manny and Sid return in this sequel to the hit animated movie Ice Age. This time around, the deep freeze is over, and the ice-covered earth is starting to melt, which will destroy the trio's cherished valley. The impending disaster prompts them to reunite and warn all the other beasts about the desperate situation.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "PG"
  },
  {
    "title": "Identity",
    "tmdbTitle": "Identity",
    "type": "movie",
    "tmdbId": 2832,
    "poster": "https://image.tmdb.org/t/p/w500/sYgimsiBywqVwJI8H4sETke8m7v.jpg",
    "year": "2003",
    "runtime": "90m",
    "genre": "Mystery / Thriller",
    "director": "James Mangold",
    "cast": "John Cusack, Ray Liotta, Amanda Peet, John Hawkes, Alfred Molina, Clea DuVall",
    "synopsis": "Complete strangers stranded at a remote desert motel during a raging storm soon find themselves the target of a deranged murderer. As their numbers thin out, the travelers begin to turn on each other, as each tries to figure out who the killer is.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [],
    "rated": "R"
  },
  {
    "title": "Idiocracy",
    "tmdbTitle": "Idiocracy",
    "type": "movie",
    "tmdbId": 7512,
    "poster": "https://image.tmdb.org/t/p/w500/6cTHBq49ApwsJaRr3ojlY1cmiXk.jpg",
    "year": "2006",
    "runtime": "85m",
    "genre": "Comedy / Science Fiction / Adventure / Thriller",
    "director": "Mike Judge",
    "cast": "Luke Wilson, Maya Rudolph, Dax Shepard, Terry Crews, Anthony 'Citric' Campos, David Herman",
    "synopsis": "To test its top-secret Human Hibernation Project, the Pentagon picks the most average European-Americans it can find - an Army private and a prostitute - and sends them to the year 2505 after a series of freak events. But when they arrive, they find a civilization so dumbed-down that they're the smartest people around.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Illusionist, The",
    "tmdbTitle": "The Illusionist",
    "type": "movie",
    "tmdbId": 1491,
    "poster": "https://image.tmdb.org/t/p/w500/1O9jUvqkHaGBMVRyOJz1AlkmALW.jpg",
    "year": "2006",
    "runtime": "110m",
    "genre": "Fantasy / Drama / Thriller / Romance",
    "director": "Neil Burger",
    "cast": "Edward Norton, Paul Giamatti, Jessica Biel, Rufus Sewell, Eddie Marsan, Aaron Taylor-Johnson",
    "synopsis": "With his eye on a lovely aristocrat, a gifted illusionist named Eisenheim uses his powers to win her away from her betrothed, a crown prince. But Eisenheim's scheme creates tumult within the monarchy and ignites the suspicion of a dogged inspector.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "In Bruges",
    "tmdbTitle": "In Bruges",
    "type": "movie",
    "tmdbId": 8321,
    "poster": "https://image.tmdb.org/t/p/w500/vz3Vd6nfq9YZrVvyYx5RHFaYKV3.jpg",
    "year": "2008",
    "runtime": "108m",
    "genre": "Comedy / Drama / Crime",
    "director": "Martin McDonagh",
    "cast": "Colin Farrell, Brendan Gleeson, Ralph Fiennes, Clémence Poésy, Thekla Reuten, Jordan Prentice",
    "synopsis": "Ray and Ken, two hit men, are in Bruges, Belgium, waiting for their next mission. While they are there they have time to think and discuss their previous assignment. When the mission is revealed to Ken, it is not what he expected.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "In Her Shoes",
    "type": "movie",
    "tmdbId": 11931,
    "poster": "https://image.tmdb.org/t/p/w500/gmd2n3TuXewrbINp8Jfhwd5Jw6S.jpg",
    "year": "2005",
    "runtime": "130m",
    "genre": "Comedy / Drama / Romance / Rom-Com",
    "director": "Curtis Hanson",
    "cast": "Cameron Diaz, Toni Collette, Shirley MacLaine, Mark Feuerstein, Ken Howard, Richard Burgi",
    "synopsis": "Irresponsible party girl Maggie is kicked out of her father's and stepmother's home—where she lives for free—and is taken in by her hard-working sister, Philadelphia lawyer Rose. After Maggie's disruptive ways ruin her sister's love life, Rose turns her out as well. But when their grandmother, who they never knew existed, comes into their lives, the sisters face some complicated truths about themselves and their family.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "In Her Shoes",
    "rated": "PG-13"
  },
  {
    "title": "In the Grey",
    "tmdbTitle": "In the Grey",
    "type": "movie",
    "tmdbId": 1122573,
    "poster": "https://image.tmdb.org/t/p/w500/dQgIcW6Th08kMRf2HBoYWoFE6OD.jpg",
    "year": "2026",
    "runtime": "97m",
    "genre": "Action / Thriller",
    "director": "Guy Ritchie",
    "cast": "Henry Cavill, Jake Gyllenhaal, Eiza González, Carlos Bardem, Michael Vu, Fisher Stevens",
    "synopsis": "A covert team of elite operatives are living in the shadows. When a ruthless despot steals a billion-dollar fortune, they're sent to take it back—an impossible heist that erupts into a deadly game of strategy, deception and survival.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Inception",
    "tmdbTitle": "Inception",
    "type": "movie",
    "tmdbId": 27205,
    "poster": "https://image.tmdb.org/t/p/w500/xlaY2zyzMfkhk0HSC5VUwzoZPU1.jpg",
    "year": "2010",
    "runtime": "148m",
    "genre": "Action / Science Fiction / Adventure",
    "director": "Christopher Nolan",
    "cast": "Leonardo DiCaprio, Joseph Gordon-Levitt, Ken Watanabe, Tom Hardy, Elliot Page, Dileep Rao",
    "synopsis": "Cobb, a skilled thief who commits corporate espionage by infiltrating the subconscious of his targets is offered a chance to regain his old life as payment for a task considered to be impossible: \"inception\", the implantation of another person's idea into a target's subconscious.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Incredible Burt Wonderstone, The",
    "type": "movie",
    "tmdbId": 124459,
    "poster": "https://image.tmdb.org/t/p/w500/Bl95sg5Ljo3Hu9SSL0JOvLerLh.jpg",
    "year": "2013",
    "runtime": "100m",
    "genre": "Comedy",
    "director": "Don Scardino",
    "cast": "Steve Carell, Steve Buscemi, Olivia Wilde, Jim Carrey, James Gandolfini, Alan Arkin",
    "synopsis": "After breaking up with his longtime stage partner, a famous but jaded Vegas magician fights for relevance when a new, \"hip\" street magician appears on the scene.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere",
      "Prime"
    ],
    "rated": "PG-13",
    "tmdbTitle": "The Incredible Burt Wonderstone"
  },
  {
    "title": "Incredible Hulk, The",
    "tmdbTitle": "The Incredible Hulk",
    "type": "movie",
    "tmdbId": 1724,
    "poster": "https://image.tmdb.org/t/p/w500/gKzYx79y0AQTL4UAk1cBQJ3nvrm.jpg",
    "year": "2008",
    "runtime": "114m",
    "genre": "Science Fiction / Action / Adventure",
    "director": "Louis Leterrier",
    "cast": "Edward Norton, Liv Tyler, Tim Roth, William Hurt, Tim Blake Nelson, Ty Burrell",
    "synopsis": "Scientist Bruce Banner scours the planet for an antidote to the unbridled force of rage within him: the Hulk. But when the military masterminds who dream of exploiting his powers force him back to civilization, he finds himself coming face to face with a new, deadly foe.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Incredibles, The",
    "tmdbTitle": "The Incredibles",
    "type": "movie",
    "tmdbId": 9806,
    "poster": "https://image.tmdb.org/t/p/w500/2LqaLgk4Z226KkgPJuiOQ58wvrm.jpg",
    "year": "2004",
    "runtime": "115m",
    "genre": "Action / Adventure / Animation / Family",
    "director": "Brad Bird",
    "cast": "Craig T. Nelson, Holly Hunter, Sarah Vowell, Spencer Fox, Jason Lee, Samuel L. Jackson",
    "synopsis": "Bob Parr has given up his superhero days to log in time as an insurance adjuster and raise his three children with his formerly heroic wife in suburbia. But when he receives a mysterious assignment, it's time to get back into costume.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "PG"
  },
  {
    "title": "Independence Day",
    "tmdbTitle": "Independence Day",
    "type": "movie",
    "tmdbId": 602,
    "poster": "https://image.tmdb.org/t/p/w500/p0BPQGSPoSa8Ml0DAf2mB2kCU0R.jpg",
    "year": "1996",
    "runtime": "145m",
    "genre": "Action / Adventure / Science Fiction",
    "director": "Roland Emmerich",
    "cast": "Will Smith, Bill Pullman, Jeff Goldblum, Mary McDonnell, Judd Hirsch, Robert Loggia",
    "synopsis": "Strange phenomena surface around the globe. The skies ignite. Terror races through the world's major cities. As these extraordinary events unfold, it becomes increasingly clear that a force of incredible magnitude has arrived. Its mission: total annihilation over the Fourth of July weekend. The last hope to stop the destruction is an unlikely group of people united by fate and unimaginable circumstances.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Indian Summer",
    "tmdbTitle": "Indian Summer",
    "type": "movie",
    "tmdbId": 33506,
    "poster": "https://image.tmdb.org/t/p/w500/A1gUvZbQ25wsnj7HD8bDwTxOSWy.jpg",
    "year": "1993",
    "runtime": "97m",
    "genre": "Comedy / Drama",
    "director": "Mike Binder",
    "cast": "Alan Arkin, Bill Paxton, Diane Lane, Matt Craven, Julie Warner, Elizabeth Perkins",
    "synopsis": "A group of childhood friends, now in their thirties, reunite at Camp Tamakwa. Only a few of the original campers show up, but they still have a good time reminiscing. The people share experiences and grow while at the camp. They are dismayed to discover that the camp's owner, Unca Lou, is going to close the camp down.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Indiana Jones and the Kingdom of the Crystal Skull",
    "tmdbTitle": "Indiana Jones and the Kingdom of the Crystal Skull",
    "type": "movie",
    "tmdbId": 217,
    "poster": "https://image.tmdb.org/t/p/w500/56As6XEM1flWvprX4LgkPl8ii4K.jpg",
    "year": "2008",
    "runtime": "122m",
    "genre": "Adventure / Action",
    "director": "Steven Spielberg",
    "cast": "Harrison Ford, Cate Blanchett, Karen Allen, Shia LaBeouf, Ray Winstone, John Hurt",
    "synopsis": "Set during the Cold War, the Soviets—led by sword-wielding Irina Spalko—are in search of a crystal skull which has supernatural powers related to a mystical Lost City of Gold. Indy is coerced to head to Peru at the behest of a young man whose friend—and Indy's colleague—Professor Oxley has been captured for his knowledge of the skull's whereabouts.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Indiana Jones and the Last Crusade",
    "tmdbTitle": "Indiana Jones and the Last Crusade",
    "type": "movie",
    "tmdbId": 89,
    "poster": "https://image.tmdb.org/t/p/w500/sizg1AU8f8JDZX4QIgE4pjUMBvx.jpg",
    "year": "1989",
    "runtime": "127m",
    "genre": "Adventure / Action",
    "director": "Steven Spielberg",
    "cast": "Harrison Ford, Sean Connery, Denholm Elliott, Alison Doody, John Rhys-Davies, Julian Glover",
    "synopsis": "In 1938, an art collector appeals to eminent archaeologist Dr. Indiana Jones to embark on a search for the Holy Grail. Indy learns that a medieval historian has vanished while searching for it, and the missing man is his own father, Dr. Henry Jones Sr.. He sets out to rescue his father by following clues in the old man's notebook, which his father had mailed to him before he went missing. Indy arrives in Venice, where he enlists the help of a beautiful academic, Dr. Elsa Schneider, along with Marcus Brody and Sallah. Together they must stop the Nazis from recovering the power of eternal life and taking over the world!",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Indiana Jones and the Raiders of the Lost Ark",
    "tmdbTitle": "Raiders of the Lost Ark",
    "type": "movie",
    "tmdbId": 85,
    "poster": "https://image.tmdb.org/t/p/w500/ceG9VzoRAVGwivFU403Wc3AHRys.jpg",
    "year": "1981",
    "runtime": "115m",
    "genre": "Adventure / Action",
    "director": "Steven Spielberg",
    "cast": "Harrison Ford, Karen Allen, Paul Freeman, John Rhys-Davies, Ronald Lacey, Wolf Kahler",
    "synopsis": "When Dr. Indiana Jones – the tweed-suited professor who just happens to be a celebrated archaeologist – is hired by the government to locate the legendary Ark of the Covenant, he finds himself up against the entire Nazi regime.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG"
  },
  {
    "title": "Indiana Jones and the Temple of Doom",
    "tmdbTitle": "Indiana Jones and the Temple of Doom",
    "type": "movie",
    "tmdbId": 87,
    "poster": "https://image.tmdb.org/t/p/w500/gpdVNUaa4LhRMLfJOPj1AZdhAZ3.jpg",
    "year": "1984",
    "runtime": "118m",
    "genre": "Adventure / Action",
    "director": "Steven Spielberg",
    "cast": "Harrison Ford, Kate Capshaw, Ke Huy Quan, Amrish Puri, Roshan Seth, Philip Stone",
    "synopsis": "After arriving in India, Indiana Jones is asked by a desperate village to find a mystical stone. He agrees – and stumbles upon a secret cult plotting a terrible plan in the catacombs of an ancient palace.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG"
  },
  {
    "title": "Indiscreet",
    "tmdbTitle": "Indiscreet",
    "type": "movie",
    "tmdbId": 22874,
    "poster": "https://image.tmdb.org/t/p/w500/sv4ao2ceHx2Ii1I2SsAmCqr7k6K.jpg",
    "year": "1958",
    "runtime": "100m",
    "genre": "Rom-Com / Comedy / Romance",
    "director": "Stanley Donen",
    "cast": "Cary Grant, Ingrid Bergman, Cecil Parker, Phyllis Calvert, David Kossoff, Megs Jenkins",
    "synopsis": "Anna Kalman is an accomplished actress who has given up hope of finding the man of her dreams. While talking about this subject with her sister, in walks Philip Adams and she realizes that this is the charming, smart, and handsome man she has been waiting for.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "rated": "NR"
  },
  {
    "title": "Inside Man",
    "type": "movie",
    "tmdbId": 388,
    "poster": "https://image.tmdb.org/t/p/w500/ffMUgkDZICNiyaws1Jkv8qG8uFW.jpg",
    "year": "2006",
    "runtime": "129m",
    "genre": "Crime / Drama / Thriller",
    "director": "Spike Lee",
    "cast": "Denzel Washington, Clive Owen, Jodie Foster, Christopher Plummer, Willem Dafoe, Chiwetel Ejiofor",
    "synopsis": "When an armed, masked gang enter a Manhattan bank, lock the doors and take hostages, the detective assigned to effect their release enters negotiations preoccupied with corruption charges he is facing.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Inside Man"
  },
  {
    "title": "Inside Out",
    "tmdbTitle": "Inside Out",
    "type": "movie",
    "tmdbId": 150540,
    "poster": "https://image.tmdb.org/t/p/w500/2H1TmgdfNtsKlU9jKdeNyYL5y8T.jpg",
    "year": "2015",
    "runtime": "95m",
    "genre": "Animation / Family / Adventure / Drama / Comedy",
    "director": "Pete Docter",
    "cast": "Amy Poehler, Phyllis Smith, Richard Kind, Bill Hader, Lewis Black, Mindy Kaling",
    "synopsis": "When 11-year-old Riley moves to a new city, her Emotions team up to help her through the transition. Joy, Fear, Anger, Disgust and Sadness work together, but when Joy and Sadness get lost, they must journey through unfamiliar places to get back home.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "animated"
    ],
    "rated": "PG"
  },
  {
    "title": "Intern, The",
    "tmdbTitle": "The Intern",
    "type": "movie",
    "tmdbId": 257211,
    "poster": "https://image.tmdb.org/t/p/w500/bTQ46fupPbjBfFBHuzfD3hxxL0Q.jpg",
    "year": "2015",
    "runtime": "121m",
    "genre": "Comedy",
    "rated": "PG-13",
    "director": "Nancy Meyers",
    "cast": "Robert De Niro, Anne Hathaway, Rene Russo, Anders Holm, JoJo Kushner, Andrew Rannells",
    "synopsis": "70-year-old widower Ben Whittaker has discovered that retirement isn't all it's cracked up to be. Seizing an opportunity to get back in the game, he becomes a senior intern at an online fashion site, founded and run by Jules Ostin.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Interstellar",
    "tmdbTitle": "Interstellar",
    "type": "movie",
    "tmdbId": 157336,
    "poster": "https://image.tmdb.org/t/p/w500/yQvGrMoipbRoddT0ZR8tPoR7NfX.jpg",
    "year": "2014",
    "runtime": "169m",
    "genre": "Adventure / Drama / Science Fiction",
    "rated": "PG-13",
    "director": "Christopher Nolan",
    "cast": "Matthew McConaughey, Anne Hathaway, Michael Caine, Jessica Chastain, Casey Affleck, Wes Bentley",
    "synopsis": "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Invention of Lying, The",
    "type": "movie",
    "tmdbId": 23082,
    "poster": "https://image.tmdb.org/t/p/w500/clP8tDZeM9jgnqmu4VBClBDpLtS.jpg",
    "year": "2009",
    "runtime": "100m",
    "genre": "Comedy / Fantasy / Romance",
    "director": "Ricky Gervais, Matthew Robinson",
    "cast": "Ricky Gervais, Jennifer Garner, Louis C.K., Rob Lowe, Jonah Hill, Jeffrey Tambor",
    "synopsis": "Set in a world where the concept of lying doesn't exist, a loser changes his lot when he invents lying and uses it to get ahead.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "The Invention of Lying",
    "rated": "PG-13"
  },
  {
    "title": "Iron Man",
    "tmdbTitle": "Iron Man",
    "type": "movie",
    "tmdbId": 1726,
    "poster": "https://image.tmdb.org/t/p/w500/78lPtwv72eTNqFW9COBYI0dWDJa.jpg",
    "year": "2008",
    "runtime": "126m",
    "genre": "Action / Science Fiction / Adventure",
    "director": "Jon Favreau",
    "cast": "Robert Downey Jr., Terrence Howard, Jeff Bridges, Gwyneth Paltrow, Leslie Bibb, Shaun Toub",
    "synopsis": "After being held captive in an Afghan cave, billionaire engineer Tony Stark creates a unique weaponized suit of armor to fight evil.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Iron Man 2",
    "tmdbTitle": "Iron Man 2",
    "type": "movie",
    "tmdbId": 10138,
    "poster": "https://image.tmdb.org/t/p/w500/6WBeq4fCfn7AN0o21W9qNcRF2l9.jpg",
    "year": "2010",
    "runtime": "124m",
    "genre": "Adventure / Action / Science Fiction",
    "director": "Jon Favreau",
    "cast": "Robert Downey Jr., Gwyneth Paltrow, Don Cheadle, Scarlett Johansson, Sam Rockwell, Mickey Rourke",
    "synopsis": "With the world now aware of his dual life as the armored superhero Iron Man, billionaire inventor Tony Stark faces pressure from the government, the press and the public to share his technology with the military. Unwilling to let go of his invention, Stark, with Pepper Potts and James 'Rhodey' Rhodes at his side, must forge new alliances – and confront powerful enemies.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Iron Man 3",
    "tmdbTitle": "Iron Man 3",
    "type": "movie",
    "tmdbId": 68721,
    "poster": "https://image.tmdb.org/t/p/w500/qhPtAc1TKbMPqNvcdXSOn9Bn7hZ.jpg",
    "year": "2013",
    "runtime": "130m",
    "genre": "Action / Adventure / Science Fiction",
    "director": "Shane Black",
    "cast": "Robert Downey Jr., Gwyneth Paltrow, Don Cheadle, Guy Pearce, Rebecca Hall, Jon Favreau",
    "synopsis": "When Tony Stark's world is torn apart by a formidable terrorist called the Mandarin, he starts an odyssey of rebuilding and retribution.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Is This Thing On?",
    "tmdbTitle": "Is This Thing On?",
    "type": "movie",
    "tmdbId": 1140498,
    "poster": "https://image.tmdb.org/t/p/w500/YD6QzcokTMe3EViM0hLbNCxf4y.jpg",
    "year": "2025",
    "runtime": "121m",
    "genre": "Comedy / Drama / Romance",
    "director": "Bradley Cooper",
    "cast": "Will Arnett, Laura Dern, Andra Day, Bradley Cooper, Christine Ebersole, Ciarán Hinds",
    "synopsis": "As their marriage quietly unravels, Alex faces middle age and an impending divorce, seeking new purpose in the New York comedy scene while Tess confronts the sacrifices she made for their family—forcing them to navigate co-parenting, identity, and whether love can take a new form.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "It Happens Every Spring",
    "tmdbTitle": "It Happens Every Spring",
    "type": "movie",
    "tmdbId": 88288,
    "poster": "https://image.tmdb.org/t/p/w500/18mVDAvnpVmKYgsfFe15mALF0iI.jpg",
    "year": "1949",
    "runtime": "87m",
    "genre": "Comedy",
    "director": "Lloyd Bacon",
    "cast": "Ray Milland, Jean Peters, Paul Douglas, Ed Begley, Ted de Corsia, Ray Collins",
    "synopsis": "A scientist discovers a formula that makes a baseball which is repelled by wood. He promptly sets out to exploit his discovery.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "baseball"
    ],
    "rated": "NR"
  },
  {
    "title": "It's a Wonderful Life",
    "type": "movie",
    "tmdbId": 1585,
    "poster": "https://image.tmdb.org/t/p/w500/bSqt9rhDZx1Q7UZ86dBPKdNomp2.jpg",
    "year": "1946",
    "runtime": "131m",
    "genre": "Drama / Family / Fantasy",
    "director": "Frank Capra",
    "cast": "James Stewart, Donna Reed, Lionel Barrymore, Thomas Mitchell, Henry Travers, Beulah Bondi",
    "synopsis": "George Bailey has spent his entire life giving to the people of Bedford Falls.  All that prevents rich skinflint Mr. Potter from taking over the entire town is George's modest building and loan company.  But on Christmas Eve the business's $8,000 is lost and George's troubles begin.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "christmas"
    ],
    "rated": "PG",
    "tmdbTitle": "It's a Wonderful Life"
  },
  {
    "title": "Italian Job, The",
    "tmdbTitle": "The Italian Job",
    "type": "movie",
    "tmdbId": 9654,
    "poster": "https://image.tmdb.org/t/p/w500/eSkjK4kctyrWpFhxl35GPvSs6tI.jpg",
    "year": "2003",
    "runtime": "110m",
    "genre": "Action / Crime",
    "director": "F. Gary Gray",
    "cast": "Mark Wahlberg, Charlize Theron, Edward Norton, Seth Green, Jason Statham, Yasiin Bey",
    "synopsis": "Charlie Croker pulled off the crime of a lifetime. The one thing that he didn't plan on was being double-crossed. Along with a drop-dead gorgeous safecracker, Croker and his team take off to re-steal the loot and end up in a pulse-pounding, pedal-to-the-metal chase that careens up, down, above and below the streets of Los Angeles.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Jackal, The",
    "tmdbTitle": "The Jackal",
    "type": "movie",
    "tmdbId": 4824,
    "poster": "https://image.tmdb.org/t/p/w500/oXF26QmDEaRaH9Fbhs3NXtcnryx.jpg",
    "year": "1997",
    "runtime": "124m",
    "genre": "Action / Crime / Thriller",
    "director": "Michael Caton-Jones",
    "cast": "Bruce Willis, Richard Gere, Sidney Poitier, Diane Venora, J.K. Simmons, Mathilda May",
    "synopsis": "Hired by a powerful member of the Russian mafia to avenge an FBI sting that left his brother dead, a psychopathic hitman known only as The Jackal proves an elusive target for the people charged with the task of bringing him down: a deputy FBI director, a Russian MVK Major,  and a jailed IRA terrorist who can recognize him.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Jason Bourne",
    "tmdbTitle": "Jason Bourne",
    "type": "movie",
    "tmdbId": 324668,
    "poster": "https://image.tmdb.org/t/p/w500/xA7N41glw17MBQtcWSm2eBlBRuG.jpg",
    "year": "2016",
    "runtime": "123m",
    "genre": "Action / Adventure / Thriller",
    "director": "Paul Greengrass",
    "cast": "Matt Damon, Tommy Lee Jones, Alicia Vikander, Vincent Cassel, Julia Stiles, Riz Ahmed",
    "synopsis": "The most dangerous former operative of the CIA is drawn out of hiding to uncover hidden truths about his past.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Jaws",
    "tmdbTitle": "Jaws",
    "type": "movie",
    "tmdbId": 578,
    "poster": "https://image.tmdb.org/t/p/w500/lxM6kqilAdpdhqUl2biYp5frUxE.jpg",
    "year": "1975",
    "runtime": "124m",
    "genre": "Horror / Thriller / Adventure",
    "rated": "PG",
    "director": "Steven Spielberg",
    "cast": "Roy Scheider, Robert Shaw, Richard Dreyfuss, Lorraine Gary, Murray Hamilton, Carl Gottlieb",
    "synopsis": "When the seaside community of Amity finds itself under attack by a dangerous great white shark, the town's chief of police, a young marine biologist, and a grizzled shark hunter embark on a desperate quest to kill the beast before it strikes again.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Jay and Silent Bob Strike Back",
    "tmdbTitle": "Jay and Silent Bob Strike Back",
    "type": "movie",
    "tmdbId": 2294,
    "poster": "https://image.tmdb.org/t/p/w500/aEsAdMAhwKYFgnHHxMOknktQYKK.jpg",
    "year": "2001",
    "runtime": "104m",
    "genre": "Comedy / Adventure / Action",
    "director": "Kevin Smith",
    "cast": "Jason Mewes, Kevin Smith, Ben Affleck, Shannon Elizabeth, Eliza Dushku, Ali Larter",
    "synopsis": "When Jay and Silent Bob learn that their comic-book alter egos, Bluntman and Chronic, have been sold to Hollywood as part of a big-screen movie that leaves them out of any royalties, the pair travel to Tinseltown to sabotage the production.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Jerry Maguire",
    "tmdbTitle": "Jerry Maguire",
    "type": "movie",
    "tmdbId": 9390,
    "poster": "https://image.tmdb.org/t/p/w500/lABvGN7fDk5ifnwZoxij6G96t2w.jpg",
    "year": "1996",
    "runtime": "139m",
    "genre": "Comedy / Drama / Romance / Rom-Com",
    "director": "Cameron Crowe",
    "cast": "Tom Cruise, Renée Zellweger, Cuba Gooding Jr., Kelly Preston, Jerry O'Connell, Jay Mohr",
    "synopsis": "Jerry Maguire used to be a typical sports agent: willing to do just about anything he could to get the biggest possible contracts for his clients, plus a nice commission for himself. Then, one day, he suddenly has second thoughts about what he's really doing. When he voices these doubts, he ends up losing his job and all of his clients, save Rod Tidwell, an egomaniacal football player.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Jersey Girl",
    "tmdbTitle": "Jersey Girl",
    "type": "movie",
    "tmdbId": 9541,
    "poster": "https://image.tmdb.org/t/p/w500/nMmMWoSooR6QmCjdT0AvZardof1.jpg",
    "year": "2004",
    "runtime": "102m",
    "genre": "Comedy / Romance / Drama / Rom-Com",
    "director": "Kevin Smith",
    "cast": "Ben Affleck, Raquel Castro, Liv Tyler, George Carlin, Jason Biggs, Jennifer Lopez",
    "synopsis": "Ollie Trinke is a young, suave music publicist who seems to have it all, with a new wife and a baby on the way. But life deals him a bum hand when he's suddenly faced with single fatherhood, a defunct career and having to move in with his father. To bounce back, it takes a new love and the courage instilled in him by his daughter.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Jingle All the Way",
    "type": "movie",
    "tmdbId": 9279,
    "poster": "https://image.tmdb.org/t/p/w500/lHLOUt0ZIQLC5asHdIQBoTUvaEp.jpg",
    "year": "1996",
    "runtime": "89m",
    "genre": "Family / Adventure / Comedy",
    "director": "Brian Levant",
    "cast": "Arnold Schwarzenegger, Sinbad, Phil Hartman, Jake Lloyd, Rita Wilson, Robert Conrad",
    "synopsis": "Howard Langston, a salesman for a mattress company, is constantly kept busy at his job, disappointing his son. After he misses his son's karate exposition, Howard vows to make it up to him by buying an action figure of his son's favorite television hero for Christmas. Unfortunately for Howard, it is Christmas Eve, and every store is sold out of Turbo Man. Now, Howard must travel all over town and compete with everybody else to find a Turbo Man action figure.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "christmas"
    ],
    "rated": "PG",
    "tmdbTitle": "Jingle All the Way"
  },
  {
    "title": "John Wick",
    "tmdbTitle": "John Wick",
    "type": "movie",
    "tmdbId": 245891,
    "poster": "https://image.tmdb.org/t/p/w500/wXqWR7dHncNRbxoEGybEy7QTe9h.jpg",
    "year": "2014",
    "runtime": "101m",
    "genre": "Action / Thriller",
    "director": "Chad Stahelski",
    "cast": "Keanu Reeves, Michael Nyqvist, Alfie Allen, Willem Dafoe, Dean Winters, Adrianne Palicki",
    "synopsis": "Ex-hitman John Wick comes out of retirement to track down the gangsters that took everything from him.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "John Wick: Chapter 2",
    "tmdbTitle": "John Wick: Chapter 2",
    "type": "movie",
    "tmdbId": 324552,
    "poster": "https://image.tmdb.org/t/p/w500/hXWBc0ioZP3cN4zCu6SN3YHXZVO.jpg",
    "year": "2017",
    "runtime": "122m",
    "genre": "Action / Thriller / Crime",
    "director": "Chad Stahelski",
    "cast": "Keanu Reeves, Common, Laurence Fishburne, Riccardo Scamarcio, Ruby Rose, Lance Reddick",
    "synopsis": "John Wick is forced out of retirement by a former associate looking to seize control of a shadowy international assassins’ guild. Bound by a blood oath to aid him, Wick travels to Rome and does battle against some of the world’s most dangerous killers.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere",
      "Prime"
    ],
    "rated": "R"
  },
  {
    "title": "John Wick: Chapter 3 - Parabellum",
    "tmdbTitle": "John Wick: Chapter 3 - Parabellum",
    "type": "movie",
    "tmdbId": 458156,
    "poster": "https://image.tmdb.org/t/p/w500/ziEuG1essDuWuC5lpWUaw1uXY2O.jpg",
    "year": "2019",
    "runtime": "131m",
    "genre": "Action / Thriller / Crime",
    "director": "Chad Stahelski",
    "cast": "Keanu Reeves, Halle Berry, Ian McShane, Laurence Fishburne, Mark Dacascos, Asia Kate Dillon",
    "synopsis": "Super-assassin John Wick returns with a $14 million price tag on his head and an army of bounty-hunting killers on his trail. After killing a member of the shadowy international assassin’s guild, the High Table, John Wick is excommunicado, but the world’s most ruthless hit men and women await his every turn.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "R"
  },
  {
    "title": "John Wick: Chapter 4",
    "type": "movie",
    "tmdbId": 603692,
    "poster": "https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg",
    "year": "2023",
    "runtime": "170m",
    "genre": "Action / Thriller / Crime",
    "director": "Chad Stahelski",
    "cast": "Keanu Reeves, Donnie Yen, Bill Skarsgård, Ian McShane, Laurence Fishburne, Lance Reddick",
    "synopsis": "With the price on his head ever increasing, John Wick uncovers a path to defeating The High Table. But before he can earn his freedom, Wick must face off against a new enemy with powerful alliances across the globe and forces that turn old friends into foes.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "R",
    "tmdbTitle": "John Wick: Chapter 4"
  },
  {
    "title": "Johnny Dangerously",
    "type": "movie",
    "tmdbId": 16806,
    "poster": "https://image.tmdb.org/t/p/w500/1cvCWlLDt9cIWN3ZUI6UKgV210x.jpg",
    "year": "1984",
    "runtime": "90m",
    "genre": "Comedy / Crime",
    "director": "Amy Heckerling",
    "cast": "Michael Keaton, Joe Piscopo, Marilu Henner, Maureen Stapleton, Peter Boyle, Griffin Dunne",
    "synopsis": "An honest, goodhearted man is forced to turn to a life of crime to finance his neurotic mother's skyrocketing medical bills.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "Johnny Dangerously",
    "rated": "PG-13"
  },
  {
    "title": "Judge Dredd",
    "type": "movie",
    "tmdbId": 9482,
    "poster": "https://image.tmdb.org/t/p/w500/cfSnKn8NDU3m8UxihjVcYprA0Aq.jpg",
    "year": "1995",
    "runtime": "96m",
    "genre": "Science Fiction / Action",
    "director": "Danny Cannon",
    "cast": "Sylvester Stallone, Diane Lane, Armand Assante, Rob Schneider, Jürgen Prochnow, Max von Sydow",
    "synopsis": "In a dystopian future where Judges maintain law and order by acting as judge, jury, and executioner, Dredd fights to prove his innocence after being falsely accused of murder.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Judge Dredd"
  },
  {
    "title": "Jumanji: The Next Level",
    "type": "movie",
    "tmdbId": 512200,
    "poster": "https://image.tmdb.org/t/p/w500/jyw8VKYEiM1UDzPB7NsisUgBeJ8.jpg",
    "year": "2019",
    "runtime": "123m",
    "genre": "Adventure / Comedy / Fantasy",
    "director": "Jake Kasdan",
    "cast": "Dwayne Johnson, Kevin Hart, Jack Black, Karen Gillan, Awkwafina, Nick Jonas",
    "synopsis": "As the gang return to Jumanji to rescue one of their own, they discover that nothing is as they expect. The players will have to brave parts unknown and unexplored in order to escape the world’s most dangerous game.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Jumanji: The Next Level"
  },
  {
    "title": "Jumanji: Welcome to the Jungle",
    "type": "movie",
    "tmdbId": 353486,
    "poster": "https://image.tmdb.org/t/p/w500/pSgXKPU5h6U89ipF7HBYajvYt7j.jpg",
    "year": "2017",
    "runtime": "119m",
    "genre": "Adventure / Comedy / Fantasy",
    "director": "Jake Kasdan",
    "cast": "Dwayne Johnson, Kevin Hart, Jack Black, Karen Gillan, Rhys Darby, Bobby Cannavale",
    "synopsis": "Four teenagers in detention discover an old video game console with a game they’ve never heard of. When they decide to play, they are immediately sucked into the jungle world of Jumanji in the bodies of their avatars. They’ll have to complete the adventure of their lives filled with fun, thrills and danger or be stuck in the game forever!",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Jumanji: Welcome to the Jungle"
  },
  {
    "title": "Jungle Book, The",
    "tmdbTitle": "The Jungle Book",
    "type": "movie",
    "tmdbId": 9325,
    "poster": "https://image.tmdb.org/t/p/w500/yN1kuupnPTLUprgfvC5WapgrxG4.jpg",
    "year": "1967",
    "runtime": "78m",
    "genre": "Family / Animation / Adventure",
    "director": "Wolfgang Reitherman",
    "cast": "Bruce Reitherman, Phil Harris, Sebastian Cabot, George Sanders, Sterling Holloway, Louis Prima",
    "synopsis": "The boy Mowgli makes his way to the man-village with Bagheera, the wise panther. Along the way he meets jazzy King Louie, the hypnotic snake Kaa and the lovable, happy-go-lucky bear Baloo, who teaches Mowgli \"The Bare Necessities\" of life and the true meaning of friendship.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Juno",
    "tmdbTitle": "Juno",
    "type": "movie",
    "tmdbId": 7326,
    "poster": "https://image.tmdb.org/t/p/w500/jNIn2tVhpvFD6P9IojldI3mNYcn.jpg",
    "year": "2007",
    "runtime": "96m",
    "genre": "Comedy / Drama / Romance / Rom-Com",
    "director": "Jason Reitman",
    "cast": "Elliot Page, Michael Cera, Jennifer Garner, Jason Bateman, J.K. Simmons, Allison Janney",
    "synopsis": "Faced with an unplanned pregnancy, sixteen year old high-schooler, Juno MacGuff, makes an unusual decision regarding her unborn child.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Jurassic Park",
    "tmdbTitle": "Jurassic Park",
    "type": "movie",
    "tmdbId": 329,
    "poster": "https://image.tmdb.org/t/p/w500/63viWuPfYQjRYLSZSZNq7dglJP5.jpg",
    "year": "1993",
    "runtime": "127m",
    "genre": "Adventure / Science Fiction",
    "director": "Steven Spielberg",
    "cast": "Sam Neill, Laura Dern, Jeff Goldblum, Richard Attenborough, Bob Peck, Martin Ferrero",
    "synopsis": "A wealthy entrepreneur secretly creates a theme park featuring living dinosaurs drawn from prehistoric DNA. Before opening day, he invites a team of experts and his two eager grandchildren to experience the park and help calm anxious investors. However, the park is anything but amusing as the security systems go off-line and the dinosaurs escape.",
    "physical": [
      "Blu-ray",
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Jurassic Park III",
    "type": "movie",
    "tmdbId": 331,
    "poster": "https://image.tmdb.org/t/p/w500/oQXj4NUfS3r3gHXtDOzcJgj1lLc.jpg",
    "year": "2001",
    "runtime": "92m",
    "genre": "Adventure / Thriller / Science Fiction / Action",
    "director": "Joe Johnston",
    "cast": "Sam Neill, William H. Macy, Téa Leoni, Alessandro Nivola, Trevor Morgan, Michael Jeter",
    "synopsis": "In need of funds for research, Dr. Alan Grant accepts a large sum of money to accompany Paul and Amanda Kirby on an aerial tour of the infamous Isla Sorna. It isn't long before all hell breaks loose and the stranded wayfarers must fight for survival as a host of new -- and even more deadly -- dinosaurs try to make snacks of them.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Jurassic Park III"
  },
  {
    "title": "Jurassic Park: The Lost World",
    "type": "movie",
    "tmdbId": 330,
    "poster": "https://image.tmdb.org/t/p/w500/7st3JW0xpMAkwB3dYfv3iqAwD8Y.jpg",
    "year": "1997",
    "runtime": "129m",
    "genre": "Adventure / Action / Science Fiction",
    "director": "Steven Spielberg",
    "cast": "Jeff Goldblum, Julianne Moore, Pete Postlethwaite, Arliss Howard, Richard Attenborough, Vince Vaughn",
    "synopsis": "Four years after Jurassic Park's genetically bred dinosaurs ran amok, multimillionaire John Hammond shocks chaos theorist Ian Malcolm by revealing that he has been breeding more beasties at a secret location. Malcolm, his paleontologist ladylove and a wildlife videographer join an expedition to document the lethal lizards' natural behavior in this action-packed thriller.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "The Lost World: Jurassic Park"
  },
  {
    "title": "Jurassic World",
    "tmdbTitle": "Jurassic World",
    "type": "movie",
    "tmdbId": 135397,
    "poster": "https://image.tmdb.org/t/p/w500/rhr4y79GpxQF9IsfJItRXVaoGs4.jpg",
    "year": "2015",
    "runtime": "124m",
    "genre": "Adventure / Science Fiction / Thriller / Action",
    "director": "Colin Trevorrow",
    "cast": "Chris Pratt, Bryce Dallas Howard, Irrfan Khan, Vincent D'Onofrio, Ty Simpkins, Nick Robinson",
    "synopsis": "Twenty-two years after the events of Jurassic Park, Isla Nublar now features a fully functioning dinosaur theme park, Jurassic World, as originally envisioned by John Hammond.",
    "physical": [
      "Blu-ray + DVD",
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Jurassic World Dominion",
    "type": "movie",
    "tmdbId": 507086,
    "poster": "https://image.tmdb.org/t/p/w500/jbAvCACjLf1ZG0unB2tdmx5HAf1.jpg",
    "year": "2022",
    "runtime": "147m",
    "genre": "Adventure / Science Fiction / Thriller / Action",
    "director": "Colin Trevorrow",
    "cast": "Chris Pratt, Bryce Dallas Howard, Laura Dern, Sam Neill, Jeff Goldblum, DeWanda Wise",
    "synopsis": "Four years after Isla Nublar was destroyed, dinosaurs now live—and hunt—alongside humans all over the world. This fragile balance will reshape the future and determine, once and for all, whether human beings are to remain the apex predators on a planet they now share with history's most fearsome creatures.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Jurassic World Dominion"
  },
  {
    "title": "Jurassic World: Fallen Kingdom",
    "tmdbTitle": "Jurassic World: Fallen Kingdom",
    "type": "movie",
    "tmdbId": 351286,
    "poster": "https://image.tmdb.org/t/p/w500/x2Us3jR6ToMJjbcPbLimYoxf6xr.jpg",
    "year": "2018",
    "runtime": "129m",
    "genre": "Adventure / Science Fiction / Thriller / Action",
    "director": "J. A. Bayona",
    "cast": "Chris Pratt, Bryce Dallas Howard, Rafe Spall, Justice Smith, Daniella Pineda, James Cromwell",
    "synopsis": "Three years after Jurassic World was destroyed, Isla Nublar now sits abandoned. When the island's dormant volcano begins roaring to life, Owen and Claire mount a campaign to rescue the remaining dinosaurs from this extinction-level event.",
    "physical": [
      "Blu-ray + DVD",
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Just Friends",
    "tmdbTitle": "Just Friends",
    "type": "movie",
    "tmdbId": 10033,
    "poster": "https://image.tmdb.org/t/p/w500/lh2EUTVOcESkdEOcsjYEW6qS1U0.jpg",
    "year": "2005",
    "runtime": "94m",
    "genre": "Comedy / Romance",
    "rated": "PG-13",
    "director": "Roger Kumble",
    "cast": "Ryan Reynolds, Amy Smart, Anna Faris, Chris Klein, Christopher Rodriguez Marquette, Julie Hagerty",
    "synopsis": "While visiting his hometown during Christmas, a man comes face-to-face with his old high school crush whom he was best friends with – a woman whose rejection of him turned him into a ferocious womanizer.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Just Go with It",
    "tmdbTitle": "Just Go with It",
    "type": "movie",
    "tmdbId": 50546,
    "poster": "https://image.tmdb.org/t/p/w500/3rz7bfGsPGcI6cfY002n9VrUgao.jpg",
    "year": "2011",
    "runtime": "117m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Dennis Dugan",
    "cast": "Adam Sandler, Jennifer Aniston, Brooklyn Decker, Nicole Kidman, Nick Swardson, Bailee Madison",
    "synopsis": "While romancing Palmer, a much younger schoolteacher, plastic surgeon Danny Maccabee enlists his loyal assistant Katherine to pretend to be his soon to be ex-wife, in order to cover up a careless lie. When more lies backfire, Katherine's kids become involved, and everyone heads off for a weekend in Hawaii that will change all their lives.",
    "physical": [
      "Blu-ray + DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Just One of the Guys",
    "tmdbTitle": "Just One of the Guys",
    "type": "movie",
    "tmdbId": 24548,
    "poster": "https://image.tmdb.org/t/p/w500/7ffvsRv8ueYYK0H3zocmNRPd8yN.jpg",
    "year": "1985",
    "runtime": "100m",
    "genre": "Comedy / Romance",
    "director": "Lisa Gottlieb",
    "cast": "Joyce Hyser, Clayton Rohner, Billy Jayne, William Zabka, Toni Hudson, Leigh McCloskey",
    "synopsis": "When Terry Griffith loses her high school's writing competition, she's convinced that it's because she's a girl. So Terry decides to change high schools and pose as a boy to prove her point. Her brother, Buddy, helps her pass as a guy so well that she is soon making friends with the boys at school, including the attractive Rick, who becomes her new best friend. But her gender-swapping makes things difficult when she falls in love with him.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Justice League",
    "tmdbTitle": "Justice League",
    "type": "movie",
    "tmdbId": 141052,
    "poster": "https://image.tmdb.org/t/p/w500/eifGNCSDuxJeS1loAXil5bIGgvC.jpg",
    "year": "2017",
    "runtime": "120m",
    "genre": "Action / Adventure / Science Fiction",
    "director": "Zack Snyder, Joss Whedon",
    "cast": "Ben Affleck, Henry Cavill, Amy Adams, Gal Gadot, Ezra Miller, Jason Momoa",
    "synopsis": "Fuelled by his restored faith in humanity and inspired by Superman's selfless act, Bruce Wayne and Diana Prince assemble a team of metahumans consisting of Barry Allen, Arthur Curry and Victor Stone to face the catastrophic threat of Steppenwolf and the Parademons who are on the hunt for three Mother Boxes on Earth.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Justified - Complete Fifth Season",
    "tmdbTitle": "Justified",
    "type": "tv",
    "tmdbId": 1436,
    "poster": "https://image.tmdb.org/t/p/w500/hRsSxqSvllVWHhNbJj3HvLAWWEL.jpg",
    "year": "2014",
    "runtime": "",
    "genre": "Crime / Drama",
    "rated": "TV-MA",
    "director": "",
    "cast": "Timothy Olyphant, Walton Goggins, Nick Searcy, Jere Burns, Joelle Carter, Jacob Pitts",
    "synopsis": "A character drama based on the 2001 Elmore Leonard short story \"Fire in the Hole.\" Leonard's tale centers around U.S. Marshal Raylan Givens of Kentucky, a quiet but strong-willed official of the law. The tale covers his high-stakes job, as well as his strained relationships with his ex-wife and father.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "season": 5
  },
  {
    "title": "Justified - Complete First Season",
    "tmdbTitle": "Justified",
    "type": "tv",
    "tmdbId": 1436,
    "poster": "https://image.tmdb.org/t/p/w500/ie1quhMk09lDtvtAyQAHTu09R9Z.jpg",
    "year": "2010",
    "runtime": "",
    "genre": "Crime / Drama",
    "director": "Graham Yost",
    "cast": "Timothy Olyphant, Walton Goggins, Nick Searcy, Jere Burns, Joelle Carter, Jacob Pitts",
    "synopsis": "A character drama based on the 2001 Elmore Leonard short story \"Fire in the Hole.\" Leonard's tale centers around U.S. Marshal Raylan Givens of Kentucky, a quiet but strong-willed official of the law. The tale covers his high-stakes job, as well as his strained relationships with his ex-wife and father.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-MA"
  },
  {
    "title": "Justified - Complete First Season",
    "tmdbTitle": "Justified",
    "type": "tv",
    "tmdbId": 1436,
    "poster": "https://image.tmdb.org/t/p/w500/qhyfWSsp3Y9Xkp5Bs41DRlDqOUR.jpg",
    "year": "2010",
    "runtime": "",
    "genre": "Crime / Drama",
    "rated": "TV-MA",
    "director": "",
    "cast": "Timothy Olyphant, Walton Goggins, Nick Searcy, Jere Burns, Joelle Carter, Jacob Pitts",
    "synopsis": "A character drama based on the 2001 Elmore Leonard short story \"Fire in the Hole.\" Leonard's tale centers around U.S. Marshal Raylan Givens of Kentucky, a quiet but strong-willed official of the law. The tale covers his high-stakes job, as well as his strained relationships with his ex-wife and father.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "season": 1
  },
  {
    "title": "Justified - Complete Fourth Season",
    "tmdbTitle": "Justified",
    "type": "tv",
    "tmdbId": 1436,
    "poster": "https://image.tmdb.org/t/p/w500/fNg659kFpX261TXkjOIpu1fqQyE.jpg",
    "year": "2013",
    "runtime": "",
    "genre": "Crime / Drama",
    "rated": "TV-MA",
    "director": "",
    "cast": "Timothy Olyphant, Walton Goggins, Nick Searcy, Jere Burns, Joelle Carter, Jacob Pitts",
    "synopsis": "A character drama based on the 2001 Elmore Leonard short story \"Fire in the Hole.\" Leonard's tale centers around U.S. Marshal Raylan Givens of Kentucky, a quiet but strong-willed official of the law. The tale covers his high-stakes job, as well as his strained relationships with his ex-wife and father.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "season": 4
  },
  {
    "title": "Justified - Complete Second Season",
    "tmdbTitle": "Justified",
    "type": "tv",
    "tmdbId": 1436,
    "poster": "https://image.tmdb.org/t/p/w500/AihP5yCMHyQsdmueDzzgtsXBQuo.jpg",
    "year": "2011",
    "runtime": "",
    "genre": "Crime / Drama",
    "director": "",
    "cast": "Timothy Olyphant, Walton Goggins, Nick Searcy, Jere Burns, Joelle Carter, Jacob Pitts",
    "synopsis": "A character drama based on the 2001 Elmore Leonard short story \"Fire in the Hole.\" Leonard's tale centers around U.S. Marshal Raylan Givens of Kentucky, a quiet but strong-willed official of the law. The tale covers his high-stakes job, as well as his strained relationships with his ex-wife and father.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-MA"
  },
  {
    "title": "Justified - Complete Second Season",
    "tmdbTitle": "Justified",
    "type": "tv",
    "tmdbId": 1436,
    "poster": "https://image.tmdb.org/t/p/w500/AihP5yCMHyQsdmueDzzgtsXBQuo.jpg",
    "year": "2011",
    "runtime": "",
    "genre": "Crime / Drama",
    "rated": "TV-MA",
    "director": "",
    "cast": "Timothy Olyphant, Walton Goggins, Nick Searcy, Jere Burns, Joelle Carter, Jacob Pitts",
    "synopsis": "A character drama based on the 2001 Elmore Leonard short story \"Fire in the Hole.\" Leonard's tale centers around U.S. Marshal Raylan Givens of Kentucky, a quiet but strong-willed official of the law. The tale covers his high-stakes job, as well as his strained relationships with his ex-wife and father.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "season": 2
  },
  {
    "title": "Justified - Complete Sixth Season",
    "tmdbTitle": "Justified",
    "type": "tv",
    "tmdbId": 1436,
    "poster": "https://image.tmdb.org/t/p/w500/fHXFewDkwJuiaqbxKEPd2zzkkoO.jpg",
    "year": "2015",
    "runtime": "",
    "genre": "Crime / Drama",
    "rated": "TV-MA",
    "director": "",
    "cast": "Timothy Olyphant, Walton Goggins, Nick Searcy, Jere Burns, Joelle Carter, Jacob Pitts",
    "synopsis": "A character drama based on the 2001 Elmore Leonard short story \"Fire in the Hole.\" Leonard's tale centers around U.S. Marshal Raylan Givens of Kentucky, a quiet but strong-willed official of the law. The tale covers his high-stakes job, as well as his strained relationships with his ex-wife and father.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "season": 6
  },
  {
    "title": "Justified - Complete Third Season",
    "tmdbTitle": "Justified",
    "type": "tv",
    "tmdbId": 1436,
    "poster": "https://image.tmdb.org/t/p/w500/nBI2GK6wRat59yUYlnTRLOPVkVB.jpg",
    "year": "2012",
    "runtime": "",
    "genre": "Crime / Drama",
    "rated": "TV-MA",
    "director": "",
    "cast": "Timothy Olyphant, Walton Goggins, Nick Searcy, Jere Burns, Joelle Carter, Jacob Pitts",
    "synopsis": "A character drama based on the 2001 Elmore Leonard short story \"Fire in the Hole.\" Leonard's tale centers around U.S. Marshal Raylan Givens of Kentucky, a quiet but strong-willed official of the law. The tale covers his high-stakes job, as well as his strained relationships with his ex-wife and father.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "season": 3
  },
  {
    "title": "Karate Kid Part II, The",
    "tmdbTitle": "The Karate Kid Part II",
    "type": "movie",
    "tmdbId": 8856,
    "poster": "https://image.tmdb.org/t/p/w500/k0OwgRR6PNu7h3SiqpCbRdZWNaG.jpg",
    "year": "1986",
    "runtime": "113m",
    "genre": "Adventure / Drama / Action / Romance / Family",
    "director": "John G. Avildsen",
    "cast": "Ralph Macchio, Pat Morita, Danny Kamekona, Nobu McCarthy, Yuji Okumoto, Tamlyn Tomita",
    "synopsis": "Summoned by his dying father, Miyagi returns to his homeland of Okinawa, with Daniel, after a 40-year exile. There he must confront Yukie, the love of his youth, and Sato, his former best friend turned vengeful rival. Sato is bent on a fight to the death, even if it means the destruction of their village. Daniel finds his own love in Yukia's niece, Kumiko, and his own enemy in Sato's nephew, the vicious Chozen. Now, far away from the tournaments, cheering crowds and safety of home, Daniel will face his greatest challenge ever when the cost of honor is life itself.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG"
  },
  {
    "title": "Karate Kid Part III, The",
    "tmdbTitle": "The Karate Kid Part III",
    "type": "movie",
    "tmdbId": 10495,
    "poster": "https://image.tmdb.org/t/p/w500/lVZ3r0iDwGejlCvFEvXGzhQB9ds.jpg",
    "year": "1989",
    "runtime": "112m",
    "genre": "Action / Family / Drama / Adventure",
    "director": "John G. Avildsen",
    "cast": "Ralph Macchio, Pat Morita, Robyn Lively, Thomas Ian Griffith, Martin Kove, Sean Kanan",
    "synopsis": "Despondent over the closing of his karate school, Cobra Kai teacher John Kreese joins a ruthless businessman and martial artist to get revenge on Daniel and Mr. Miyagi.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG"
  },
  {
    "title": "Karate Kid, The",
    "tmdbTitle": "The Karate Kid",
    "type": "movie",
    "tmdbId": 1885,
    "poster": "https://image.tmdb.org/t/p/w500/1mp4ViklKvA0WXXsNvNx0RBuiit.jpg",
    "year": "1984",
    "runtime": "127m",
    "genre": "Action / Drama / Family",
    "director": "John G. Avildsen",
    "cast": "Ralph Macchio, Pat Morita, Elisabeth Shue, William Zabka, Martin Kove, Randee Heller",
    "synopsis": "New Jersey teen Daniel LaRusso moves to Los Angeles with his mother, and soon strikes up a relationship with Ali. He quickly finds himself the target of bullying by a group of thugs, led by Ali's ex-boyfriend Johnny, who study karate at the Cobra Kai dojo under ruthless sensei John Kreese. Fortunately, Daniel befriends Mr. Miyagi, an unassuming repairman who just happens to be a martial arts master himself. Miyagi takes Daniel under his wing, training him in a more compassionate form of karate for self-defense and, later, preparing him to compete against the brutal Cobra Kai.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG"
  },
  {
    "title": "Keeping the Faith",
    "tmdbTitle": "Keeping the Faith",
    "type": "movie",
    "tmdbId": 4967,
    "poster": "https://image.tmdb.org/t/p/w500/9NF199FTvHr9ggqdBTVbPhF1MGk.jpg",
    "year": "2000",
    "runtime": "127m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Edward Norton",
    "cast": "Ben Stiller, Edward Norton, Jenna Elfman, Anne Bancroft, Eli Wallach, Ron Rifkin",
    "synopsis": "Best friends since they were kids, Rabbi Jacob Schram and Father Brian Finn are dynamic and popular young men living and working on New York's Upper West Side. When Anna Reilly, once their childhood friend and now grown into a beautiful corporate executive, suddenly returns to the city, she reenters Jake and Brian's lives and hearts with a vengeance. Sparks fly and an unusual and complicated love triangle ensues.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Kick-Ass",
    "tmdbTitle": "Kick-Ass",
    "type": "movie",
    "tmdbId": 23483,
    "poster": "https://image.tmdb.org/t/p/w500/iHMbrTHJwocsNvo5murCBw0CwTo.jpg",
    "year": "2010",
    "runtime": "118m",
    "genre": "Action / Crime",
    "director": "Matthew Vaughn",
    "cast": "Aaron Taylor-Johnson, Chloë Grace Moretz, Nicolas Cage, Lyndsy Fonseca, Mark Strong, Deborah Twiss",
    "synopsis": "Dave Lizewski is an unnoticed high school student and comic book fan who one day decides to become a super-hero, even though he has no powers, training or meaningful reason to do so.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Kick-Ass 2",
    "tmdbTitle": "Kick-Ass 2",
    "type": "movie",
    "tmdbId": 59859,
    "poster": "https://image.tmdb.org/t/p/w500/1go2A3gdQjaMuHWquybgoJlQRcX.jpg",
    "year": "2013",
    "runtime": "103m",
    "genre": "Action / Adventure / Crime",
    "director": "Jeff Wadlow",
    "cast": "Aaron Taylor-Johnson, Chloë Grace Moretz, Christopher Mintz-Plasse, Lyndsy Fonseca, Jim Carrey, Iain Glen",
    "synopsis": "After Kick-Ass' insane bravery inspires a new wave of self-made masked crusaders, he joins a patrol led by the Colonel Stars and Stripes. When these amateur superheroes are hunted down by Red Mist — reborn as The Mother Fucker — only the blade-wielding Hit-Girl can prevent their annihilation.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Kickboxer",
    "type": "movie",
    "tmdbId": 10222,
    "poster": "https://image.tmdb.org/t/p/w500/tXSD8U5aVdGscQNcyY6C2ANVEuh.jpg",
    "year": "1989",
    "runtime": "98m",
    "genre": "Action / Thriller / Drama",
    "director": "Mark DiSalle, David Worth",
    "cast": "Jean-Claude Van Damme, Dennis Alexio, Dennis Chan Kwok-San, Haskell V. Anderson III, Rochelle Ashana, Michel Qissi",
    "synopsis": "If your enemy refuses to be humbled... Destroy him. Accompanied by his brother Kurt, American kickboxing champion Eric Sloane, arrives in Thailand to defeat the Eastern warriors at their own sport. His opponent: ruthless fighter and Thai champion, Tong Po. Tong not only defeats Eric, he paralyzes him for life. Crazed with anger, Kurt vows revenge.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "Kickboxer",
    "rated": "R"
  },
  {
    "title": "Kill Bill: The Whole Bloody Affair",
    "tmdbTitle": "Kill Bill: The Whole Bloody Affair",
    "type": "movie",
    "tmdbId": 414419,
    "poster": "https://image.tmdb.org/t/p/w500/nSOJfWJCdVFZQwXQA7RXn7FIIiY.jpg",
    "year": "2011",
    "runtime": "254m",
    "genre": "Action / Crime / Drama / Thriller",
    "director": "Quentin Tarantino",
    "cast": "Uma Thurman, Lucy Liu, Vivica A. Fox, Michael Madsen, Daryl Hannah, David Carradine",
    "synopsis": "A former assassin, known simply as The Bride, wakes from a coma four years after her jealous ex-lover Bill attempts to murder her on her wedding day. Fueled by an insatiable desire for revenge, she vows to get even with every person who contributed to the loss of her unborn child, her entire wedding party, and four years of her life.  After devising a hit list, The Bride sets off on her quest, enduring unspeakable injury and unscrupulous enemies.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "rated": "NR"
  },
  {
    "title": "Kill Bill: Volume 1",
    "tmdbTitle": "Kill Bill: Vol. 1",
    "type": "movie",
    "tmdbId": 24,
    "poster": "https://image.tmdb.org/t/p/w500/v7TaX8kXMXs5yFFGR41guUDNcnB.jpg",
    "year": "2003",
    "runtime": "111m",
    "genre": "Action / Crime",
    "director": "Quentin Tarantino",
    "cast": "Uma Thurman, Lucy Liu, Vivica A. Fox, Daryl Hannah, David Carradine, Michael Madsen",
    "synopsis": "An assassin is shot by her ruthless employer, Bill, and other members of their assassination circle – but she lives to plot her vengeance.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Kill Bill: Volume 2",
    "tmdbTitle": "Kill Bill: Vol. 2",
    "type": "movie",
    "tmdbId": 393,
    "poster": "https://image.tmdb.org/t/p/w500/2yhg0mZQMhDyvUQ4rG1IZ4oIA8L.jpg",
    "year": "2004",
    "runtime": "136m",
    "genre": "Action / Crime / Thriller",
    "director": "Quentin Tarantino",
    "cast": "Uma Thurman, David Carradine, Daryl Hannah, Michael Madsen, Gordon Liu, Michael Parks",
    "synopsis": "The Bride unwaveringly continues on her roaring rampage of revenge against the band of assassins who had tried to kill her and her unborn child. She visits each of her former associates one-by-one, checking off the victims on her Death List Five until there's nothing left to do … but kill Bill.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Killers",
    "tmdbTitle": "Killers",
    "type": "movie",
    "tmdbId": 37821,
    "poster": "https://image.tmdb.org/t/p/w500/9VB8vGV4Aznf6GUc9C7a1EzGHLz.jpg",
    "year": "2010",
    "runtime": "100m",
    "genre": "Action / Comedy / Thriller / Romance",
    "rated": "PG-13",
    "director": "Robert Luketic",
    "cast": "Ashton Kutcher, Katherine Heigl, Tom Selleck, Catherine O'Hara, Katheryn Winnick, Kevin Sussman",
    "synopsis": "When an elite assassin marries a beautiful computer whiz after a whirlwind romance, he gives up the gun and settles down with his new bride. That is, until he learns that someone from his past has put a contract out on his life.",
    "physical": [],
    "digital": [
      "Prime"
    ]
  },
  {
    "title": "Kingpin",
    "tmdbTitle": "Kingpin",
    "type": "movie",
    "tmdbId": 11543,
    "poster": "https://image.tmdb.org/t/p/w500/lVpejjxzBujSjLpxQ7hGe1s0wP2.jpg",
    "year": "1996",
    "runtime": "114m",
    "genre": "Comedy",
    "director": "Bobby Farrelly, Peter Farrelly",
    "cast": "Woody Harrelson, Randy Quaid, Vanessa Angel, Bill Murray, Chris Elliott, William Jordan",
    "synopsis": "After bowler Roy Munson swindles the wrong crowd and is left with a hook for a hand, he settles into impoverished obscurity. That is, until he uncovers the next big thing: an Amish kid named Ishmael. So, the corrupt and the hopelessly naive hit the circuit intent on settling an old score with Big Ern.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Kingsman: The Secret Service",
    "type": "movie",
    "tmdbId": 207703,
    "poster": "https://image.tmdb.org/t/p/w500/17i5YPTfHOjXoieArpATWGRhLj1.jpg",
    "year": "2015",
    "runtime": "129m",
    "genre": "Crime / Comedy / Action / Adventure",
    "director": "Matthew Vaughn",
    "cast": "Taron Egerton, Colin Firth, Samuel L. Jackson, Mark Strong, Sophie Cookson, Sofia Boutella",
    "synopsis": "The story of a super-secret spy organization that recruits an unrefined but promising street kid into the agency's ultra-competitive training program just as a global threat emerges from a twisted tech genius.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R",
    "tmdbTitle": "Kingsman: The Secret Service"
  },
  {
    "title": "Kiss Kiss Bang Bang",
    "type": "movie",
    "tmdbId": 5236,
    "poster": "https://image.tmdb.org/t/p/w500/aWfjIkpENFX6Uw82pET7EQ6jnrd.jpg",
    "year": "2005",
    "runtime": "103m",
    "genre": "Comedy / Crime / Mystery / Thriller",
    "director": "Shane Black",
    "cast": "Robert Downey Jr., Val Kilmer, Michelle Monaghan, Corbin Bernsen, Dash Mihok, Larry Miller",
    "synopsis": "A petty thief posing as an actor is brought to Los Angeles for an unlikely audition and finds himself in the middle of a murder investigation along with his high school dream girl and a detective who's been training him for his upcoming role...",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Kiss Kiss Bang Bang"
  },
  {
    "title": "Kiss the Girls",
    "type": "movie",
    "tmdbId": 9437,
    "poster": "https://image.tmdb.org/t/p/w500/25h5I3E3ydhazsPDnscWHivq5pn.jpg",
    "year": "1997",
    "runtime": "115m",
    "genre": "Thriller / Crime / Mystery",
    "director": "Gary Fleder",
    "cast": "Morgan Freeman, Ashley Judd, Cary Elwes, Alex McArthur, Tony Goldwyn, Jay O. Sanders",
    "synopsis": "Forensic psychologist and detective Alex Cross travels to North Carolina and teams with escaped kidnap victim Kate McTiernan to hunt down \"Casanova,\" a serial killer who abducts strong-willed women and forces them to submit to his demands. The trail leads to Los Angeles, where the duo discovers that the psychopath may not be working alone.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Kiss the Girls"
  },
  {
    "title": "Knight and Day",
    "type": "movie",
    "tmdbId": 37834,
    "poster": "https://image.tmdb.org/t/p/w500/phhp52CZZJiGYmiOTp9ZBDkGHB3.jpg",
    "year": "2010",
    "runtime": "109m",
    "genre": "Action / Comedy",
    "director": "James Mangold",
    "cast": "Tom Cruise, Cameron Diaz, Peter Sarsgaard, Viola Davis, Jordi Mollà, Paul Dano",
    "synopsis": "A fugitive couple goes on a glamorous and sometimes deadly adventure where nothing and no one – even themselves – are what they seem. Amid shifting alliances and unexpected betrayals, they race across the globe, with their survival ultimately hinging on the battle of truth vs. trust.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Knight and Day"
  },
  {
    "title": "Knives Out",
    "tmdbTitle": "Knives Out",
    "type": "movie",
    "tmdbId": 546554,
    "poster": "https://image.tmdb.org/t/p/w500/pThyQovXQrw2m0s9x82twj48Jq4.jpg",
    "year": "2019",
    "runtime": "131m",
    "genre": "Comedy / Crime / Mystery",
    "director": "Rian Johnson",
    "cast": "Daniel Craig, Chris Evans, Ana de Armas, Jamie Lee Curtis, Michael Shannon, Don Johnson",
    "synopsis": "When renowned crime novelist Harlan Thrombey is found dead at his estate just after his 85th birthday, the inquisitive and debonair Detective Benoit Blanc is mysteriously enlisted to investigate. From Harlan's dysfunctional family to his devoted staff, Blanc sifts through a web of red herrings and self-serving lies to uncover the truth behind Harlan's untimely death.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Knocked Up",
    "tmdbTitle": "Knocked Up",
    "type": "movie",
    "tmdbId": 4964,
    "poster": "https://image.tmdb.org/t/p/w500/b4OaXw2MW97VvIiZE0Sbn1NfxSh.jpg",
    "year": "2007",
    "runtime": "129m",
    "genre": "Comedy / Romance / Drama / Rom-Com",
    "director": "Judd Apatow",
    "cast": "Seth Rogen, Katherine Heigl, Paul Rudd, Leslie Mann, Jason Segel, Jay Baruchel",
    "synopsis": "A slacker and a career-driven woman accidentally conceive a child after a one-night stand. As they try to make the relationship work, they must navigate the challenges of parenthood and their differences in lifestyle and maturity.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Kuffs",
    "tmdbTitle": "Kuffs",
    "type": "movie",
    "tmdbId": 14603,
    "poster": "https://image.tmdb.org/t/p/w500/mF0eKbtnPxMVTPiLeKquUziMW06.jpg",
    "year": "1992",
    "runtime": "102m",
    "genre": "Action / Comedy / Crime",
    "director": "Bruce A. Evans",
    "cast": "Christian Slater, Milla Jovovich, Tony Goldwyn, Bruce Boxleitner, Troy Evans, George De La Pena",
    "synopsis": "George Kuffs didn't finish high-school, just lost his job, and his college-age girlfriend is pregnant. To top it off, George's brother Brad is killed and George inherits Brad's \"patrol special\" privatized police district and all the problems that come with it.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Kung Fu Panda",
    "tmdbTitle": "Kung Fu Panda",
    "type": "movie",
    "tmdbId": 9502,
    "poster": "https://image.tmdb.org/t/p/w500/wWt4JYXTg5Wr3xBW2phBrMKgp3x.jpg",
    "year": "2008",
    "runtime": "90m",
    "genre": "Action / Animation / Comedy / Family",
    "director": "Mark Osborne, John Stevenson",
    "cast": "Jack Black, Dustin Hoffman, Angelina Jolie, Ian McShane, Seth Rogen, Lucy Liu",
    "synopsis": "Chosen by prophecy but doubted by all, Po is an unlikely choice for the mystical title of the Dragon Warrior—a clumsy panda thrust into the world of kung fu as a deadly enemy threatens the Valley of Peace. Under reluctant guidance by Master Shifu and the Furious Five, Po must embrace who he is to unlock the power that no scroll can teach.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "animated"
    ],
    "rated": "PG"
  },
  {
    "title": "La Femme Nikita - Complete First Season",
    "tmdbTitle": "La Femme Nikita",
    "type": "tv",
    "tmdbId": 167,
    "poster": "https://image.tmdb.org/t/p/w500/pFao5i4giBsGl7QQBXi7oMUPzCn.jpg",
    "year": "1997",
    "runtime": "44m",
    "genre": "Action & Adventure / Drama",
    "director": "Joel Surnow, Robert Cochran",
    "cast": "Peta Wilson, Roy Dupuis, Matthew Ferguson, Eugene Robert Glazer, Don Francks",
    "synopsis": "Nikita is a drug-addicted juvenile delinquent who was accused of killing a police officer in cold blood during an attempted robbery of a pharmacy. She is later arrested and sentenced to death by lethal injection, upon which she was secretly drugged by the government, faking her death. Nikita is then \"recruited\" by a secret government organization and transformed into a highly skilled assassin who cannot be traced.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "NR"
  },
  {
    "title": "La Femme Nikita - Season 2",
    "tmdbTitle": "La Femme Nikita",
    "type": "tv",
    "tmdbId": 167,
    "season": 2,
    "poster": "https://image.tmdb.org/t/p/w500/4XMumYxKTa1QuBii1bwcRAG98dO.jpg",
    "year": "1998",
    "runtime": "44m",
    "genre": "Action & Adventure / Drama",
    "director": "Joel Surnow",
    "cast": "Peta Wilson, Roy Dupuis, Matthew Ferguson, Eugene Robert Glazer, Don Francks",
    "synopsis": "Nikita is a drug-addicted juvenile delinquent who was accused of killing a police officer in cold blood during an attempted robbery of a pharmacy. She is later arrested and sentenced to death by lethal injection, upon which she was secretly drugged by the government, faking her death. Nikita is then \"recruited\" by a secret government organization and transformed into a highly skilled assassin who cannot be traced.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "NR"
  },
  {
    "title": "La Femme Nikita - Season 3",
    "tmdbTitle": "La Femme Nikita",
    "type": "tv",
    "tmdbId": 167,
    "season": 3,
    "poster": "https://image.tmdb.org/t/p/w500/vb87fbVoqnZvXBSl729i0ZwzoKC.jpg",
    "year": "1999",
    "runtime": "44m",
    "genre": "Action & Adventure / Drama",
    "director": "Joel Surnow",
    "cast": "Peta Wilson, Roy Dupuis, Matthew Ferguson, Eugene Robert Glazer, Don Francks",
    "synopsis": "Nikita is a drug-addicted juvenile delinquent who was accused of killing a police officer in cold blood during an attempted robbery of a pharmacy. She is later arrested and sentenced to death by lethal injection, upon which she was secretly drugged by the government, faking her death. Nikita is then \"recruited\" by a secret government organization and transformed into a highly skilled assassin who cannot be traced.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "NR"
  },
  {
    "title": "La La Land",
    "tmdbTitle": "La La Land",
    "type": "movie",
    "tmdbId": 313369,
    "poster": "https://image.tmdb.org/t/p/w500/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg",
    "year": "2016",
    "runtime": "129m",
    "genre": "Rom-Com / Comedy / Drama / Romance",
    "director": "Damien Chazelle",
    "cast": "Ryan Gosling, Emma Stone, John Legend, Rosemarie DeWitt, Finn Wittrock, Callie Hernandez",
    "synopsis": "Mia, an aspiring actress, serves lattes to movie stars in between auditions and Sebastian, a jazz musician, scrapes by playing cocktail party gigs in dingy bars, but as success mounts they are faced with decisions that begin to fray the fragile fabric of their love affair, and the dreams they worked so hard to maintain in each other threaten to rip them apart.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Lady and the Tramp",
    "tmdbTitle": "Lady and the Tramp",
    "type": "movie",
    "tmdbId": 10340,
    "poster": "https://image.tmdb.org/t/p/w500/340NcWz9SQXWQyf4oicMxjbrLOb.jpg",
    "year": "1955",
    "runtime": "76m",
    "genre": "Animation / Family / Romance / Adventure / Comedy",
    "director": "Clyde Geronimi, Wilfred Jackson",
    "cast": "Barbara Luddy, Larry Roberts, Peggy Lee, Bill Thompson, Bill Baucom, Stan Freberg",
    "synopsis": "Lady, a golden cocker spaniel, meets up with a mongrel dog who calls himself the Tramp. He is obviously from the wrong side of town, but happenings at Lady's home make her decide to travel with him for a while.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Lake House, The",
    "tmdbTitle": "The Lake House",
    "type": "movie",
    "tmdbId": 2044,
    "poster": "https://image.tmdb.org/t/p/w500/tHpc1118dYWLnHZleGhwZxRbpae.jpg",
    "year": "2006",
    "runtime": "99m",
    "genre": "Romance / Drama / Fantasy",
    "director": "Alejandro Agresti",
    "cast": "Keanu Reeves, Sandra Bullock, Christopher Plummer, Ebon Moss-Bachrach, Willeke van Ammelrooy, Dylan Walsh",
    "synopsis": "When architect Alex Wyler moves into an unusual glass house on stilts over a lake, he discovers a note from the previous tenant in the mailbox--but no one's lived in the house for years. He replies and soon discovers that he's corresponding with a doctor named Kate Forster. Their correspondence, only through the 'magical' mailbox, turns romantic and their paths cross in unexpected ways, but when they try to truly connect, danger looms. They must try to unravel the mystery behind their extraordinary romance before it's too late.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG"
  },
  {
    "title": "Last Holiday",
    "tmdbTitle": "Last Holiday",
    "type": "movie",
    "tmdbId": 17379,
    "poster": "https://image.tmdb.org/t/p/w500/2SkM1AHIgCQgdOboER6euPKTxGF.jpg",
    "year": "2006",
    "runtime": "112m",
    "genre": "Adventure / Comedy / Drama",
    "director": "Wayne Wang",
    "cast": "Queen Latifah, LL Cool J, Timothy Hutton, Giancarlo Esposito, Alicia Witt, Gérard Depardieu",
    "synopsis": "The discovery that she has a terminal illness prompts introverted department store saleswoman Georgia Byrd to reflect on what she realizes has been an overly cautious life. With weeks to live, she withdraws her life savings, sells all her possessions and jets off to Europe where she lives it up at a posh hotel. Upbeat and passionate, Georgia charms everybody she meets, including renowned Chef Didier. The only one missing from her new life is her longtime crush Sean Williams.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "categories": [
      "christmas"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Last Samurai, The",
    "tmdbTitle": "The Last Samurai",
    "type": "movie",
    "tmdbId": 616,
    "poster": "https://image.tmdb.org/t/p/w500/a8jmJPs5eZBARmnuEEvZwbjwyz4.jpg",
    "year": "2003",
    "runtime": "154m",
    "genre": "Drama / Action / War",
    "director": "Edward Zwick",
    "cast": "Tom Cruise, Ken Watanabe, Timothy Spall, Tony Goldwyn, Hiroyuki Sanada, Koyuki",
    "synopsis": "Nathan Algren is an American hired to instruct the Japanese army in the ways of modern warfare, which finds him learning to respect the samurai and the honorable principles that rule them. Pressed to destroy the samurai's way of life in the name of modernization and open trade, Algren decides to become an ultimate warrior himself and to fight for their right to exist.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Last Stand, The",
    "tmdbTitle": "The Last Stand",
    "type": "movie",
    "tmdbId": 76640,
    "poster": "https://image.tmdb.org/t/p/w500/3tP4r47v8v6mEj5X5RuG9y8Frbh.jpg",
    "year": "2013",
    "runtime": "107m",
    "genre": "Action / Crime / Thriller",
    "director": "Kim Jee-woon",
    "cast": "Arnold Schwarzenegger, Johnny Knoxville, Jaimie Alexander, Zach Gilford, Kristen DeVore Rakes, Christiana Leucas",
    "synopsis": "Ray Owens is sheriff of the quiet US border town of Sommerton Junction after leaving the LAPD following a bungled operation. Following his escape from the FBI, a notorious drug baron, his gang, and a hostage are heading toward Sommerton Junction where the police are preparing to make a last stand to intercept them before they cross the border. Owens is reluctant to become involved but ultimately joins in with the law enforcement efforts.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Law Abiding Citizen",
    "type": "movie",
    "tmdbId": 22803,
    "poster": "https://image.tmdb.org/t/p/w500/fcEXcip7v0O1ndV4VUdFqJSqbOg.jpg",
    "year": "2009",
    "runtime": "109m",
    "genre": "Drama / Crime / Thriller",
    "director": "F. Gary Gray",
    "cast": "Jamie Foxx, Gerard Butler, Colm Meaney, Bruce McGill, Leslie Bibb, Michael Irby",
    "synopsis": "A frustrated man decides to take justice into his own hands after a plea bargain sets one of his family's killers free. He targets not only the killer but also the district attorney and others involved in the deal.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Law Abiding Citizen"
  },
  {
    "title": "Laws of Attraction",
    "tmdbTitle": "Laws of Attraction",
    "type": "movie",
    "tmdbId": 11141,
    "poster": "https://image.tmdb.org/t/p/w500/6aqR0xwmK0mPOIVShDlT88Vo5W0.jpg",
    "year": "2004",
    "runtime": "90m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Peter Howitt",
    "cast": "Pierce Brosnan, Julianne Moore, Michael Sheen, Parker Posey, Frances Fisher, Nora Dunn",
    "synopsis": "Amidst a sea of litigation, two New York City divorce lawyers find love.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Lean On Me",
    "tmdbTitle": "Lean On Me",
    "type": "movie",
    "tmdbId": 14621,
    "poster": "https://image.tmdb.org/t/p/w500/7xOyz2NlaoqZ6xIjJh0Goptm0tP.jpg",
    "year": "1989",
    "runtime": "108m",
    "genre": "Drama",
    "director": "John G. Avildsen",
    "cast": "Morgan Freeman, Beverly Todd, Robert Guillaume, Ethan Phillips, Lynne Thigpen, Michael Beach",
    "synopsis": "When principal Joe Clark takes over decaying Eastside High School, he's faced with students wearing gang colors and graffiti-covered walls. Determined to do anything he must to turn the school around, he expels suspected drug dealers, padlocks doors and demands effort and results from students, staff and parents. Autocratic to a fault, this real-life educator put it all on the line.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Leaves of Grass",
    "tmdbTitle": "Leaves of Grass",
    "type": "movie",
    "tmdbId": 12834,
    "poster": "https://image.tmdb.org/t/p/w500/dkIfBUewNDrJYL0UlNsKRUKZJYp.jpg",
    "year": "2009",
    "runtime": "104m",
    "genre": "Comedy / Crime / Thriller",
    "director": "Tim Blake Nelson",
    "cast": "Edward Norton, Susan Sarandon, Richard Dreyfuss, Keri Russell, Melanie Lynskey, Lucy DeVito",
    "synopsis": "An Ivy League professor returns home, where his pot-growing twin brother has concocted a plan to take down a local drug lord.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Legends of the Fall",
    "type": "movie",
    "tmdbId": 4476,
    "poster": "https://image.tmdb.org/t/p/w500/89DRDb6mmNkIekqSeAzz13faQDt.jpg",
    "year": "1994",
    "runtime": "133m",
    "genre": "Drama / Western / Romance / War",
    "director": "Edward Zwick",
    "cast": "Brad Pitt, Anthony Hopkins, Aidan Quinn, Julia Ormond, Henry Thomas, Karina Lombard",
    "synopsis": "In early 20th-century Montana, Col. William Ludlow lives on a ranch in the wilderness with his sons, Alfred, Tristan, and Samuel. Eventually, the unconventional but close-knit family are bound by loyalty, tested by war, and torn apart by love, as told over the course of several decades in this epic saga.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R",
    "tmdbTitle": "Legends of the Fall"
  },
  {
    "title": "Lego Batman Movie, The",
    "type": "movie",
    "tmdbId": 324849,
    "poster": "https://image.tmdb.org/t/p/w500/e1TliRWOdXQ73pRunbpFiGst6Kd.jpg",
    "year": "2017",
    "runtime": "104m",
    "genre": "Animation / Action / Comedy / Family",
    "director": "Chris McKay",
    "cast": "Will Arnett, Michael Cera, Rosario Dawson, Ralph Fiennes, Zach Galifianakis, Jenny Slate",
    "synopsis": "A cooler-than-ever Bruce Wayne must deal with the usual suspects as they plan to rule Gotham City, while discovering that he has accidentally adopted a teenage orphan who wishes to become his sidekick.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "animated"
    ],
    "rated": "PG",
    "tmdbTitle": "The Lego Batman Movie"
  },
  {
    "title": "Lego Movie 2: The Second Part, The",
    "type": "movie",
    "tmdbId": 280217,
    "poster": "https://image.tmdb.org/t/p/w500/QTESAsBVZwjtGJNDP7utiGV37z.jpg",
    "year": "2019",
    "runtime": "107m",
    "genre": "Action / Adventure / Animation / Comedy / Family",
    "director": "Mike Mitchell",
    "cast": "Chris Pratt, Elizabeth Banks, Will Arnett, Tiffany Haddish, Stephanie Beatriz, Alison Brie",
    "synopsis": "It's been five years since everything was awesome and the citizens are facing a huge new threat: LEGO DUPLO® invaders from outer space, wrecking everything faster than they can rebuild.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "animated"
    ],
    "rated": "PG",
    "tmdbTitle": "The Lego Movie 2: The Second Part"
  },
  {
    "title": "Lego Movie, The",
    "type": "movie",
    "tmdbId": 137106,
    "poster": "https://image.tmdb.org/t/p/w500/lbctonEnewCYZ4FYoTZhs8cidAl.jpg",
    "year": "2014",
    "runtime": "100m",
    "genre": "Animation / Family / Adventure / Comedy / Fantasy",
    "director": "Phil Lord, Christopher Miller",
    "cast": "Chris Pratt, Elizabeth Banks, Will Ferrell, Morgan Freeman, Will Arnett, Liam Neeson",
    "synopsis": "An ordinary Lego mini-figure, mistakenly thought to be the extraordinary MasterBuilder, is recruited to join a quest to stop an evil Lego tyrant from conquering the universe.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "animated"
    ],
    "rated": "PG",
    "tmdbTitle": "The Lego Movie"
  },
  {
    "title": "Lego Ninjago Movie, The",
    "tmdbTitle": "The Lego Ninjago Movie",
    "type": "movie",
    "tmdbId": 274862,
    "poster": "https://image.tmdb.org/t/p/w500/vUo0pNXGhp2ffTJxiStWt6fHL7F.jpg",
    "year": "2017",
    "runtime": "101m",
    "genre": "Action / Adventure / Animation / Comedy / Family",
    "director": "Charlie Bean, Bob Logan, Paul Fisher",
    "cast": "Dave Franco, Justin Theroux, Fred Armisen, Abbi Jacobson, Olivia Munn, Kumail Nanjiani",
    "synopsis": "Six young ninjas are tasked with defending their island home of Ninjago. By night, they’re gifted warriors using their skill and awesome fleet of vehicles to fight villains and monsters. By day, they’re ordinary teens struggling against their greatest enemy....high school.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "animated"
    ],
    "rated": "PG"
  },
  {
    "title": "Les Misérables",
    "tmdbTitle": "Les Misérables",
    "type": "movie",
    "tmdbId": 82695,
    "poster": "https://image.tmdb.org/t/p/w500/6CuzBs2Lb8At7qQr64mLXg2RYRb.jpg",
    "year": "2012",
    "runtime": "158m",
    "genre": "History / Drama",
    "rated": "PG-13",
    "director": "Tom Hooper",
    "cast": "Hugh Jackman, Russell Crowe, Amanda Seyfried, Anne Hathaway, Eddie Redmayne, Sacha Baron Cohen",
    "synopsis": "An adaptation of the successful stage musical based on Victor Hugo's classic novel set in 19th-century France. Jean Valjean, a man imprisoned for stealing bread, must flee a relentless policeman named Javert. The pursuit consumes both men's lives, and soon Valjean finds himself in the midst of the student revolutions in France.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Lethal Weapon",
    "type": "movie",
    "tmdbId": 941,
    "poster": "https://image.tmdb.org/t/p/w500/6gt44oqb4nE8vflPElffeGwsHVl.jpg",
    "year": "1987",
    "runtime": "110m",
    "genre": "Action / Thriller / Crime",
    "director": "Richard Donner",
    "cast": "Mel Gibson, Danny Glover, Gary Busey, Mitchell Ryan, Tom Atkins, Darlene Love",
    "synopsis": "A veteran cop and an unstable detective become partners who must put their differences aside in order to bring down a heroin-smuggling ring run by ex-Special Forces.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Lethal Weapon"
  },
  {
    "title": "Lethal Weapon 2",
    "type": "movie",
    "tmdbId": 942,
    "poster": "https://image.tmdb.org/t/p/w500/1EEIUw0tkX7AJZ1ikZrtKZZKlC6.jpg",
    "year": "1989",
    "runtime": "114m",
    "genre": "Action / Thriller / Crime",
    "director": "Richard Donner",
    "cast": "Mel Gibson, Danny Glover, Joe Pesci, Joss Ackland, Derrick O'Connor, Patsy Kensit",
    "synopsis": "Riggs and Murtaugh are on the trail of South African diplomats using their immunity to engage in criminal activities.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Lethal Weapon 2"
  },
  {
    "title": "Lethal Weapon 3",
    "type": "movie",
    "tmdbId": 943,
    "poster": "https://image.tmdb.org/t/p/w500/8FnOudDHPOY7MFJnvQMR1qpuyek.jpg",
    "year": "1992",
    "runtime": "118m",
    "genre": "Action / Thriller / Crime",
    "director": "Richard Donner",
    "cast": "Mel Gibson, Danny Glover, Joe Pesci, Rene Russo, Stuart Wilson, Steve Kahan",
    "synopsis": "Riggs and Murtaugh pursue a former officer who uses his knowledge of police procedure and policies to steal and sell confiscated guns and ammunition to local street gangs.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Lethal Weapon 3"
  },
  {
    "title": "Lethal Weapon 4",
    "tmdbTitle": "Lethal Weapon 4",
    "type": "movie",
    "tmdbId": 944,
    "poster": "https://image.tmdb.org/t/p/w500/pTLliHRoG0Qwp6qycmrMB4bD3mr.jpg",
    "year": "1998",
    "runtime": "127m",
    "genre": "Action / Crime / Thriller",
    "director": "Richard Donner",
    "cast": "Mel Gibson, Danny Glover, Joe Pesci, Rene Russo, Chris Rock, Jet Li",
    "synopsis": "With personal crises and age weighing in on them, LAPD officers Riggs and Murtaugh must contend with a deadly Chinese crime lord trying to get his brother out of prison.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Leverage - Complete Fifth Season",
    "tmdbTitle": "Leverage",
    "type": "tv",
    "tmdbId": 7482,
    "poster": "https://image.tmdb.org/t/p/w500/wgLwiAjv7IdmUAPddG6hSFVO2D1.jpg",
    "year": "2012",
    "runtime": "42m",
    "genre": "Drama / Comedy / Action & Adventure / Crime",
    "rated": "TV-14",
    "director": "",
    "cast": "Timothy Hutton, Gina Bellman, Christian Kane, Beth Riesgraf, Aldis Hodge",
    "synopsis": "A five-person team comprised of a thief, a grifter, a hacker, and a retrieval specialist, led by former insurance investigator Nathan Ford, use their skills to fight corporate and governmental injustices inflicted on ordinary citizens.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "season": 5
  },
  {
    "title": "Leverage - Complete First Season",
    "tmdbTitle": "Leverage",
    "type": "tv",
    "tmdbId": 7482,
    "poster": "https://image.tmdb.org/t/p/w500/s3458Os7x2Ux2DoZ6pwkWWNIgjs.jpg",
    "year": "2008",
    "runtime": "42m",
    "genre": "Drama / Comedy / Action & Adventure / Crime",
    "rated": "TV-14",
    "director": "",
    "cast": "Timothy Hutton, Gina Bellman, Christian Kane, Beth Riesgraf, Aldis Hodge",
    "synopsis": "A five-person team comprised of a thief, a grifter, a hacker, and a retrieval specialist, led by former insurance investigator Nathan Ford, use their skills to fight corporate and governmental injustices inflicted on ordinary citizens.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "season": 1
  },
  {
    "title": "Leverage - Complete Fourth Season",
    "tmdbTitle": "Leverage",
    "type": "tv",
    "tmdbId": 7482,
    "poster": "https://image.tmdb.org/t/p/w500/fLDBK2R974mUAibM0SwZDnQaqFZ.jpg",
    "year": "2011",
    "runtime": "42m",
    "genre": "Drama / Comedy / Action & Adventure / Crime",
    "rated": "TV-14",
    "director": "",
    "cast": "Timothy Hutton, Gina Bellman, Christian Kane, Beth Riesgraf, Aldis Hodge",
    "synopsis": "A five-person team comprised of a thief, a grifter, a hacker, and a retrieval specialist, led by former insurance investigator Nathan Ford, use their skills to fight corporate and governmental injustices inflicted on ordinary citizens.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "season": 4
  },
  {
    "title": "Leverage - Complete Second Season",
    "tmdbTitle": "Leverage",
    "type": "tv",
    "tmdbId": 7482,
    "poster": "https://image.tmdb.org/t/p/w500/es3U92JQvFZsCfyAne3hGaX6jmk.jpg",
    "year": "2009",
    "runtime": "42m",
    "genre": "Drama / Comedy / Action & Adventure / Crime",
    "rated": "TV-14",
    "director": "",
    "cast": "Timothy Hutton, Gina Bellman, Christian Kane, Beth Riesgraf, Aldis Hodge",
    "synopsis": "A five-person team comprised of a thief, a grifter, a hacker, and a retrieval specialist, led by former insurance investigator Nathan Ford, use their skills to fight corporate and governmental injustices inflicted on ordinary citizens.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "season": 2
  },
  {
    "title": "Leverage - Complete Third Season",
    "tmdbTitle": "Leverage",
    "type": "tv",
    "tmdbId": 7482,
    "poster": "https://image.tmdb.org/t/p/w500/uLryUh30GId8f96xRaRFId84PUO.jpg",
    "year": "2010",
    "runtime": "42m",
    "genre": "Drama / Comedy / Action & Adventure / Crime",
    "rated": "TV-14",
    "director": "",
    "cast": "Timothy Hutton, Gina Bellman, Christian Kane, Beth Riesgraf, Aldis Hodge",
    "synopsis": "A five-person team comprised of a thief, a grifter, a hacker, and a retrieval specialist, led by former insurance investigator Nathan Ford, use their skills to fight corporate and governmental injustices inflicted on ordinary citizens.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "season": 3
  },
  {
    "title": "Liar Liar",
    "tmdbTitle": "Liar Liar",
    "type": "movie",
    "tmdbId": 1624,
    "poster": "https://image.tmdb.org/t/p/w500/p1habYSdC7oD3WygQ5lynU5G5rV.jpg",
    "year": "1997",
    "runtime": "86m",
    "genre": "Comedy / Fantasy",
    "director": "Tom Shadyac",
    "cast": "Jim Carrey, Maura Tierney, Justin Cooper, Cary Elwes, Anne Haney, Amanda Donohoe",
    "synopsis": "Forced by his son's birthday wish, fast-talking attorney and habitual liar Fletcher Reede must tell the truth for the next 24 hours.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "License to Wed",
    "tmdbTitle": "License to Wed",
    "type": "movie",
    "tmdbId": 2959,
    "poster": "https://image.tmdb.org/t/p/w500/lJbT99nN3jEe23EfQvmlSh6EQ2b.jpg",
    "year": "2007",
    "runtime": "91m",
    "genre": "Comedy",
    "director": "Ken Kwapis",
    "cast": "Mandy Moore, John Krasinski, Robin Williams, Eric Christian Olsen, Christine Taylor, Josh Flitter",
    "synopsis": "Newly engaged, Ben and Sadie can't wait to start their life together and live happily ever after. However Sadie's family church's Reverend Frank won't bless their union until they pass his patented, \"foolproof\" marriage prep course consisting of outrageous classes, outlandish homework assignments and some outright invasion of privacy.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Life as We Know It",
    "tmdbTitle": "Life As We Know It",
    "type": "movie",
    "tmdbId": 38408,
    "poster": "https://image.tmdb.org/t/p/w500/zLzS2aOqKsS0QvEaY6SfBw4VBqh.jpg",
    "year": "2010",
    "runtime": "114m",
    "genre": "Comedy / Romance / Drama / Rom-Com",
    "director": "Greg Berlanti",
    "cast": "Katherine Heigl, Josh Duhamel, Josh Lucas, Alexis Clagett, Brynn Clagett, Brooke Clagett",
    "synopsis": "After a disastrous first date for caterer Holly and network sports director Messer, all they have in common is a dislike for each other and their love for their goddaughter Sophie. But when they suddenly become all Sophie has in this world, Holly and Messer must set their differences aside. Juggling careers and social calendars, they'll have to find common ground while living under the same roof.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [],
    "rated": "PG-13"
  },
  {
    "title": "Lilo & Stitch",
    "tmdbTitle": "Lilo & Stitch",
    "type": "movie",
    "tmdbId": 11544,
    "poster": "https://image.tmdb.org/t/p/w500/cFuLvQJPoZpuruAtN3rVnMmLIH8.jpg",
    "year": "2002",
    "runtime": "85m",
    "genre": "Animation / Family / Comedy / Science Fiction",
    "director": "Dean DeBlois",
    "cast": "Daveigh Chase, Chris Sanders, Tia Carrere, David Ogden Stiers, Kevin McDonald, Ving Rhames",
    "synopsis": "As Stitch, a runaway genetic experiment from a faraway planet, wreaks havoc on the Hawaiian Islands, he becomes the mischievous adopted alien \"puppy\" of an independent little girl named Lilo and learns about loyalty, friendship, and ʻohana, the Hawaiian tradition of family.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "PG"
  },
  {
    "title": "Limitless",
    "tmdbTitle": "Limitless",
    "type": "movie",
    "tmdbId": 51876,
    "poster": "https://image.tmdb.org/t/p/w500/kCokPP4WCQRrrAuZ7FcpIyHr8b2.jpg",
    "year": "2011",
    "runtime": "106m",
    "genre": "Thriller / Mystery / Science Fiction",
    "director": "Neil Burger",
    "cast": "Bradley Cooper, Robert De Niro, Abbie Cornish, Andrew Howard, Anna Friel, Johnny Whitworth",
    "synopsis": "The life of an unsuccessful writer is transformed by a top-secret 'smart drug' that allows him to use 100% of his brain and become a perfect version of himself. His enhanced abilities soon attract shadowy forces that threaten his new life.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Lion King, The",
    "tmdbTitle": "The Lion King",
    "type": "movie",
    "tmdbId": 8587,
    "poster": "https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg",
    "year": "1994",
    "runtime": "89m",
    "genre": "Animation / Family / Drama",
    "director": "Roger Allers, Rob Minkoff",
    "cast": "Matthew Broderick, Moira Kelly, Jeremy Irons, Nathan Lane, Ernie Sabella, James Earl Jones",
    "synopsis": "Young lion prince Simba, eager to one day become king of the Pride Lands, grows up under the watchful eye of his father Mufasa; all the while his villainous uncle Scar conspires to take the throne for himself. Amid betrayal and tragedy, Simba must confront his past and find his rightful place in the Circle of Life.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Little Big League",
    "tmdbTitle": "Little Big League",
    "type": "movie",
    "tmdbId": 31504,
    "poster": "https://image.tmdb.org/t/p/w500/ps0GapKs4vuV38XX6VUbTZm8QS6.jpg",
    "year": "1994",
    "runtime": "119m",
    "genre": "Comedy / Family",
    "director": "Andrew Scheinman",
    "cast": "Luke Edwards, Timothy Busfield, John Ashton, Ashley Crow, Kevin Dunn, Billy L. Sullivan",
    "synopsis": "When the owner of the Minnesota Twins passes away, he bequeaths the team to his preteen grandson. The newly minted head honcho quickly appoints himself manager, causing unrest in an organization that struggles to take orders from a 12-year-old.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "baseball"
    ],
    "rated": "PG"
  },
  {
    "title": "Little Mermaid II: Return to the Sea, The",
    "tmdbTitle": "The Little Mermaid II: Return to the Sea",
    "type": "movie",
    "tmdbId": 10898,
    "poster": "https://image.tmdb.org/t/p/w500/k3UHxvYv8ZgWLL0lM45f979OSo7.jpg",
    "year": "2000",
    "runtime": "75m",
    "genre": "Animation / Adventure / Family / Comedy",
    "director": "Jim Kammerud",
    "cast": "Jodi Benson, Samuel E. Wright, Tara Strong, Pat Carroll, Buddy Hackett, Kenneth Mars",
    "synopsis": "Set several years after the first film, Ariel and Prince Eric are happily married with a daughter, Melody. In order to protect Melody from the Sea Witch, Morgana, they have not told her about her mermaid heritage. Melody is curious and ventures into the sea, where she meets new friends. But will she become a pawn in Morgana's quest to take control of the ocean from King Triton?",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Little Mermaid, The",
    "tmdbTitle": "The Little Mermaid",
    "type": "movie",
    "tmdbId": 10144,
    "poster": "https://image.tmdb.org/t/p/w500/plcZXvI310FkbwIptvd6rqk63LP.jpg",
    "year": "1989",
    "runtime": "83m",
    "genre": "Animation / Family / Fantasy",
    "director": "Ron Clements, John Musker",
    "cast": "Jodi Benson, Samuel E. Wright, Pat Carroll, Christopher Daniel Barnes, Kenneth Mars, Buddy Hackett",
    "synopsis": "This colorful adventure tells the story of an impetuous mermaid princess named Ariel who falls in love with the very human Prince Eric and puts everything on the line for the chance to be with him. Memorable songs and characters -- including the villainous sea witch Ursula.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Little Mermaid: Ariel's Beginning",
    "tmdbTitle": "The Little Mermaid: Ariel's Beginning",
    "type": "movie",
    "tmdbId": 13676,
    "poster": "https://image.tmdb.org/t/p/w500/6EwcdQH134T4HGr0W3m2FnLjTnc.jpg",
    "year": "2008",
    "runtime": "77m",
    "genre": "Family / Animation",
    "director": "Peggy Holmes",
    "cast": "Jodi Benson, Samuel E. Wright, Jim Cummings, Sally Field, Tara Strong, Jennifer Hale",
    "synopsis": "Follow Ariel's adventures before she gave up her fins for true love. When Ariel wasn't singing with her sisters, she spent time with her mother, Queen Athena. Ariel is devastated when Athena is killed by pirates, and after King Triton outlaws all singing. Along with pals Flounder and Sebastian, Ariel sets off in hopes of changing her father's decision to ban music from the kingdom.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "Animated"
    ],
    "rated": "PG"
  },
  {
    "title": "Little Shop of Horrors",
    "tmdbTitle": "Little Shop of Horrors",
    "type": "movie",
    "tmdbId": 10776,
    "poster": "https://image.tmdb.org/t/p/w500/iKkbN17OmFosaW6asCNZTTsyvpu.jpg",
    "year": "1986",
    "runtime": "94m",
    "genre": "Horror / Comedy",
    "director": "Frank Oz",
    "cast": "Rick Moranis, Ellen Greene, Vincent Gardenia, Levi Stubbs, Steve Martin, Tichina Arnold",
    "synopsis": "Seymour Krelborn is a nerdy orphan working at Mushnik's; a flower shop in urban Skid Row. He harbors a crush on fellow co-worker, Audrey Fulquard, and is berated by Mr. Mushnik daily. One day, Seymour finds a very mysterious unidentified plant which he calls Audrey II. The plant seems to have a craving for blood and soon begins to sing for it’s supper.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Little Women",
    "tmdbTitle": "Little Women",
    "type": "movie",
    "tmdbId": 331482,
    "poster": "https://image.tmdb.org/t/p/w500/yn5ihODtZ7ofn8pDYfxCmxh8AXI.jpg",
    "year": "2019",
    "runtime": "135m",
    "genre": "Drama / Romance",
    "director": "Greta Gerwig",
    "cast": "Saoirse Ronan, Emma Watson, Florence Pugh, Eliza Scanlen, Laura Dern, Timothée Chalamet",
    "synopsis": "Four sisters come of age in America in the aftermath of the Civil War.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG"
  },
  {
    "title": "Lock Up",
    "tmdbTitle": "Lock Up",
    "type": "movie",
    "tmdbId": 9972,
    "poster": "https://image.tmdb.org/t/p/w500/WihoHaU9yvhhdoSqDAhiIlNN8g.jpg",
    "year": "1989",
    "runtime": "109m",
    "genre": "Action / Crime / Drama / Thriller",
    "rated": "R",
    "director": "John Flynn",
    "cast": "Sylvester Stallone, Donald Sutherland, John Amos, Sonny Landham, Tom Sizemore, Frank McRae",
    "synopsis": "Frank Leone is nearing the end of his prison term for a relatively minor crime. Just before he is paroled, however, Warden Drumgoole takes charge. Drumgoole was assigned to a hell-hole prison after his administration was publicly humiliated by Leone, and has now arrived on the scene to ensure that Leone never sees the light of day.",
    "physical": [],
    "digital": [
      "Fandango"
    ]
  },
  {
    "title": "Lock, Stock and Two Smoking Barrels",
    "tmdbTitle": "Lock, Stock and Two Smoking Barrels",
    "type": "movie",
    "tmdbId": 100,
    "poster": "https://image.tmdb.org/t/p/w500/6pJB2t3MbQUy9m5pFIBHXLqnqNd.jpg",
    "year": "1998",
    "runtime": "105m",
    "genre": "Comedy / Crime",
    "director": "Guy Ritchie",
    "cast": "Vinnie Jones, Jason Flemyng, Dexter Fletcher, Nick Moran, Jason Statham, Steven Mackintosh",
    "synopsis": "A card shark and his unwillingly-enlisted friends need to make a lot of cash quick after losing a sketchy poker match. To do this they decide to pull a heist on a small-time gang who happen to be operating out of the flat next door.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Lolita",
    "tmdbTitle": "Lolita",
    "type": "movie",
    "tmdbId": 802,
    "poster": "https://image.tmdb.org/t/p/w500/8Puqbeh0D95DpXFWep1rmH78btu.jpg",
    "year": "1962",
    "runtime": "154m",
    "genre": "Drama",
    "rated": "NR",
    "director": "Stanley Kubrick",
    "cast": "James Mason, Shelley Winters, Sue Lyon, Gary Cockrell, Jerry Stovin, Diana Decker",
    "synopsis": "Humbert Humbert is a middle-aged British novelist who is both appalled by and attracted to the vulgarity of American culture. When he comes to stay at the boarding house run by Charlotte Haze, he soon becomes obsessed with Lolita, the woman's teenaged daughter.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "London Has Fallen",
    "tmdbTitle": "London Has Fallen",
    "type": "movie",
    "tmdbId": 267860,
    "poster": "https://image.tmdb.org/t/p/w500/iEbLkYzyiUdOKNK4WNBFyGH7r2Y.jpg",
    "year": "2016",
    "runtime": "99m",
    "genre": "Action / Adventure / Thriller",
    "director": "Babak Najafi",
    "cast": "Gerard Butler, Aaron Eckhart, Angela Bassett, Morgan Freeman, Melissa Leo, Robert Forster",
    "synopsis": "In London for the Prime Minister's funeral, Mike Banning discovers a plot to assassinate all the attending world leaders.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Long Kiss Goodnight, The",
    "tmdbTitle": "The Long Kiss Goodnight",
    "type": "movie",
    "tmdbId": 11412,
    "poster": "https://image.tmdb.org/t/p/w500/yREdXX5lMFUKhTvb0ofI7mzUHlR.jpg",
    "year": "1996",
    "runtime": "121m",
    "genre": "Crime / Action / Mystery / Thriller",
    "director": "Renny Harlin",
    "cast": "Geena Davis, Samuel L. Jackson, Patrick Malahide, Craig Bierko, Brian Cox, Sharon Washington",
    "synopsis": "Samantha Caine is a small-town schoolteacher and mom with no memory of her life before washing up on a beach eight years ago. After a car accident and a violent home invasion trigger flashes of her past, she discovers she used to be a deadly CIA assassin. Teaming up with a wisecracking private investigator, Samantha must return to her old ways to take down the people who tried to erase her.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Long Shot",
    "tmdbTitle": "Long Shot",
    "type": "movie",
    "tmdbId": 459992,
    "poster": "https://image.tmdb.org/t/p/w500/1F9AItQ6fhrfhBVQlmC8ReOQAFG.jpg",
    "year": "2019",
    "runtime": "125m",
    "genre": "Comedy / Romance / Rom-Com",
    "rated": "R",
    "director": "Jonathan Levine",
    "cast": "Charlize Theron, Seth Rogen, O'Shea Jackson Jr., June Diane Raphael, Ravi Patel, Andy Serkis",
    "synopsis": "Journalist Fred Flarsky reunites with his childhood crush, Charlotte Field, now one of the most influential women in the world. As she prepares to make a run for the Presidency, Charlotte hires Fred as her speechwriter — much to the dismay of her trusted advisers.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Longest Yard, The",
    "tmdbTitle": "The Longest Yard",
    "type": "movie",
    "tmdbId": 9291,
    "poster": "https://image.tmdb.org/t/p/w500/nbKcVBcxF96ARW2oKHqDYAcLdu.jpg",
    "year": "2005",
    "runtime": "113m",
    "genre": "Drama / Comedy / Crime",
    "director": "Peter Segal",
    "cast": "Adam Sandler, Chris Rock, James Cromwell, Nelly, Michael Irvin, Bob Sapp",
    "synopsis": "Disgraced pro football quarterback Paul Crewe lands in a Texas federal penitentiary, where manipulative Warden Hazen recruits him to advise the institution's football team of prison guards. Crewe suggests a tune-up game which lands him quarterbacking a crew of inmates in a game against the guards. Aided by incarcerated ex-NFL coach and player Nate Scarborough, Crewe and his team must overcome not only the bloodthirstiness of the opposition, but also the corrupt warden trying to fix the game against them.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Lorax, The",
    "tmdbTitle": "The Lorax",
    "type": "movie",
    "tmdbId": 73723,
    "poster": "https://image.tmdb.org/t/p/w500/tePFnZFw5JvjwjQjaKkqDPNMLPU.jpg",
    "year": "2012",
    "runtime": "86m",
    "genre": "Animation / Family",
    "director": "Chris Renaud",
    "cast": "Danny DeVito, Ed Helms, Zac Efron, Rob Riggle, Taylor Swift, Jenny Slate",
    "synopsis": "A 12-year-old boy searches for the one thing that will enable him to win the affection of the girl of his dreams. To find it he must discover the story of the Lorax, the grumpy yet charming creature who fights to protect his world.",
    "physical": [
      "Blu-ray + DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "animated"
    ],
    "rated": "PG"
  },
  {
    "title": "Love & Basketball",
    "tmdbTitle": "Love & Basketball",
    "type": "movie",
    "tmdbId": 14736,
    "poster": "https://image.tmdb.org/t/p/w500/zNZWNX19FZ5QyedprVM0ldsXFiP.jpg",
    "year": "2000",
    "runtime": "125m",
    "genre": "Comedy / Drama / Romance / Rom-Com",
    "director": "Gina Prince-Bythewood",
    "cast": "Sanaa Lathan, Omar Epps, Chris Warren, Kyla Pratt, Alfre Woodard, Regina Hall",
    "synopsis": "Monica Wright and Quincy McCall grew up in the same neighborhood and have known each other since childhood. As they grow into adulthood, they fall in love, but they also share another all-consuming passion: basketball.  As Quincy and Monica struggle to make their relationship work, they follow separate career paths though high school and college basketball and, they hope, into stardom in big-league professional ball.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Love Actually",
    "tmdbTitle": "Love Actually",
    "type": "movie",
    "tmdbId": 508,
    "poster": "https://image.tmdb.org/t/p/w500/7QPeVsr9rcFU9Gl90yg0gTOTpVv.jpg",
    "year": "2003",
    "runtime": "135m",
    "genre": "Comedy / Romance / Drama / Rom-Com",
    "director": "Richard Curtis",
    "cast": "Hugh Grant, Alan Rickman, Emma Thompson, Liam Neeson, Martine McCutcheon, Colin Firth",
    "synopsis": "Eight very different couples deal with their love lives in various loosely interrelated tales all set during a frantic month before Christmas in London.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "christmas"
    ],
    "rated": "R"
  },
  {
    "title": "Love Potion No. 9",
    "type": "movie",
    "tmdbId": 26255,
    "poster": "https://image.tmdb.org/t/p/w500/n0DYahGGueR96mhajPGGgZpFL4k.jpg",
    "year": "1992",
    "runtime": "97m",
    "genre": "Comedy / Romance / Fantasy / Rom-Com",
    "director": "Dale Launer",
    "cast": "Sandra Bullock, Tate Donovan, Anne Bancroft, Blake Clark, Rebecca Staab, Mary Mara",
    "synopsis": "Unlucky in love, chemist Paul Matthews visits gypsy Madame Rosa for help. Quickly realizing he is a hopeless nerd, she gifts him with Love Potion No. 8, which makes anyone who wears it irresistible to the opposite sex for four hours. Paul and animal psychologist coworker Diane Farrow decide to test it on themselves. The awkward pair suddenly find themselves alluring to anyone they approach, but soon realize they are most attracted to each other.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "Love Potion No. 9"
  },
  {
    "title": "Love the Coopers",
    "type": "movie",
    "tmdbId": 333348,
    "poster": "https://image.tmdb.org/t/p/w500/fPW1BHZhUEViOmDAHFfyLezoQdI.jpg",
    "year": "2015",
    "runtime": "107m",
    "genre": "Comedy / Family / Drama",
    "director": "Jessie Nelson",
    "cast": "Diane Keaton, John Goodman, Ed Helms, Amanda Seyfried, Alan Arkin, Steve Martin",
    "synopsis": "When four generations of the Cooper clan come together for their annual Christmas Eve celebration, a series of unexpected visitors and unlikely events turn the night upside down, leading them all toward a surprising rediscovery of family bonds and the spirit of the holiday.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "christmas"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Love the Coopers"
  },
  {
    "title": "Lucky # Slevin",
    "tmdbTitle": "Lucky Number Slevin",
    "type": "movie",
    "tmdbId": 186,
    "poster": "https://image.tmdb.org/t/p/w500/x21s3p5wPww534nYj1cWakTcqz4.jpg",
    "year": "2006",
    "runtime": "110m",
    "genre": "Drama / Thriller / Crime / Mystery",
    "director": "Paul McGuigan",
    "cast": "Josh Hartnett, Morgan Freeman, Ben Kingsley, Lucy Liu, Bruce Willis, Stanley Tucci",
    "synopsis": "Slevin is mistakenly put in the middle of a personal war between the city’s biggest criminal bosses. Under constant watch, Slevin must try not to get killed by an infamous assassin and come up with an idea of how to get out of his current dilemma.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Lucy",
    "tmdbTitle": "Lucy",
    "type": "movie",
    "tmdbId": 240832,
    "poster": "https://image.tmdb.org/t/p/w500/kRbpUTRNm6QbLQFPFWUcNC4czEm.jpg",
    "year": "2014",
    "runtime": "89m",
    "genre": "Action / Science Fiction",
    "rated": "R",
    "director": "Luc Besson",
    "cast": "Scarlett Johansson, Morgan Freeman, Choi Min-sik, Amr Waked, Julian Rhind-Tutt, Pilou Asbæk",
    "synopsis": "A woman, accidentally caught in a dark deal, turns the tables on her captors and transforms into a merciless warrior evolved beyond human logic.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "MacGruber",
    "tmdbTitle": "MacGruber",
    "type": "movie",
    "tmdbId": 37931,
    "poster": "https://image.tmdb.org/t/p/w500/9cO8JD7aaQzI4q8lBS8MYXH8LrJ.jpg",
    "year": "2010",
    "runtime": "90m",
    "genre": "Action / Comedy",
    "director": "Jorma Taccone",
    "cast": "Will Forte, Kristen Wiig, Ryan Phillippe, Powers Boothe, Maya Rudolph, Christopher Irvine",
    "synopsis": "Ex-special operative MacGruber is called back into action to take down his archenemy, Dieter Von Cunth, who's in possession of a nuclear warhead and bent on destroying Washington, DC.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Mad Max: Fury Road",
    "tmdbTitle": "Mad Max: Fury Road",
    "type": "movie",
    "tmdbId": 76341,
    "poster": "https://image.tmdb.org/t/p/w500/ulcAi4dKpAjHwYGS08vNyx9H6I9.jpg",
    "year": "2015",
    "runtime": "121m",
    "genre": "Action / Adventure / Science Fiction",
    "director": "George Miller",
    "cast": "Tom Hardy, Charlize Theron, Nicholas Hoult, Hugh Keays-Byrne, Josh Helman, Nathan Jones",
    "synopsis": "An apocalyptic story set in the furthest reaches of our planet, in a stark desert landscape where humanity is broken, and most everyone is crazed fighting for the necessities of life. Within this world exist two rebels on the run who just might be able to restore order.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Madagascar: Escape 2 Africa",
    "tmdbTitle": "Madagascar: Escape 2 Africa",
    "type": "movie",
    "tmdbId": 10527,
    "poster": "https://image.tmdb.org/t/p/w500/agRbLOHgN46TQO4YdKR462iR7To.jpg",
    "year": "2008",
    "runtime": "89m",
    "genre": "Adventure / Animation / Comedy / Family",
    "director": "Eric Darnell",
    "cast": "Ben Stiller, Chris Rock, David Schwimmer, Jada Pinkett Smith, Sacha Baron Cohen, Cedric the Entertainer",
    "synopsis": "Alex, Marty, and other zoo animals find a way to escape from Madagascar when the penguins reassemble a wrecked airplane. The precariously repaired craft stays airborne just long enough to make it to the African continent. There the New Yorkers encounter members of their own species for the first time. Africa proves to be a wild place, but Alex and company wonder if it is better than their Central Park home.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG"
  },
  {
    "title": "Maggie",
    "type": "movie",
    "tmdbId": 287424,
    "poster": "https://image.tmdb.org/t/p/w500/twa9gXjocLM629sJrQYVtmF306R.jpg",
    "year": "2015",
    "runtime": "95m",
    "genre": "Horror / Drama / Science Fiction",
    "director": "Henry Hobson",
    "cast": "Arnold Schwarzenegger, Abigail Breslin, Joely Richardson, Douglas M. Griffin, J.D. Evermore, Rachel Whitman Groves",
    "synopsis": "There's a deadly zombie epidemic threatening humanity, but Wade, a small-town farmer and family man, refuses to accept defeat even when his daughter Maggie becomes infected. As Maggie's condition worsens and the authorities seek to eradicate those with the virus, Wade is pushed to the limits in an effort to protect her. Joely Richardson co-stars in this post-apocalyptic thriller.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Maggie"
  },
  {
    "title": "Magnolia",
    "tmdbTitle": "Magnolia",
    "type": "movie",
    "tmdbId": 334,
    "poster": "https://image.tmdb.org/t/p/w500/tpfC325Jk6S38VTe5dDWjWtoyxr.jpg",
    "year": "1999",
    "runtime": "189m",
    "genre": "Drama",
    "director": "Paul Thomas Anderson",
    "cast": "Tom Cruise, Philip Baker Hall, Philip Seymour Hoffman, Julianne Moore, William H. Macy, John C. Reilly",
    "synopsis": "On one random day in the San Fernando Valley, a dying father, a young wife, a male caretaker, a famous lost son, a police officer in love, a boy genius, an ex-boy genius, a game show host and an estranged daughter will each become part of a dazzling multiplicity of plots, but one story.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere",
      "Prime"
    ],
    "rated": "R"
  },
  {
    "title": "Major League",
    "type": "movie",
    "tmdbId": 9942,
    "poster": "https://image.tmdb.org/t/p/w500/ypUedY9zX4nGGf1lQv1UGc8PhPA.jpg",
    "year": "1989",
    "runtime": "107m",
    "genre": "Comedy",
    "director": "David S. Ward",
    "cast": "Tom Berenger, Charlie Sheen, Corbin Bernsen, Margaret Whitton, James Gammon, Rene Russo",
    "synopsis": "When Rachel Phelps inherits the Cleveland Indians from her deceased husband, she's determined to move the team to a warmer climate—but only a losing season will make that possible, which should be easy given the misfits she's hired. Rachel is sure her dream will come true, but she underestimates their will to succeed.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "categories": [
      "baseball"
    ],
    "tmdbTitle": "Major League",
    "rated": "R"
  },
  {
    "title": "Major League II",
    "type": "movie",
    "tmdbId": 11067,
    "poster": "https://image.tmdb.org/t/p/w500/2QAb0gZusyMsZ1W5ce85plVciDp.jpg",
    "year": "1994",
    "runtime": "105m",
    "genre": "Comedy",
    "director": "David S. Ward",
    "cast": "Charlie Sheen, Tom Berenger, Corbin Bernsen, Dennis Haysbert, James Gammon, Omar Epps",
    "synopsis": "After losing in the ALCS the year before, the Cleveland Indians are determined to make it into the World Series this time! However, they first have to contend with Rachel Phelps again when she buys back the team.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "baseball"
    ],
    "tmdbTitle": "Major League II",
    "rated": "PG"
  },
  {
    "title": "Major League: Back to the Minors",
    "type": "movie",
    "tmdbId": 9771,
    "poster": "https://image.tmdb.org/t/p/w500/bxaSidfXSEVw5zM5378m6tm7H51.jpg",
    "year": "1998",
    "runtime": "100m",
    "genre": "Comedy",
    "director": "John Warren",
    "cast": "Scott Bakula, Corbin Bernsen, Dennis Haysbert, Takaaki Ishibashi, Jensen Daggett, Eric Bruskotter",
    "synopsis": "At the behest of Roger Dorn -- the Minnesota Twins' silver-tongued new owner -- washed-up minor league hurler Gus Cantrell steps up to the plate to take over as skipper of the club's hapless farm team. But little does he know that Dorn has an ulterior motive to generate publicity with a grudge match between the big leaguers and their ragtag Triple A affiliate.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "baseball"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Major League: Back to the Minors"
  },
  {
    "title": "Maleficent",
    "type": "movie",
    "tmdbId": 102651,
    "poster": "https://image.tmdb.org/t/p/w500/ik8PugpL41s137RAWEGTAWu0dPo.jpg",
    "year": "2014",
    "runtime": "97m",
    "genre": "Fantasy / Adventure / Action / Family / Romance",
    "director": "Robert Stromberg",
    "cast": "Angelina Jolie, Elle Fanning, Imelda Staunton, Sharlto Copley, Lesley Manville, Juno Temple",
    "synopsis": "A beautiful, pure-hearted young woman, Maleficent has an idyllic life growing up in a peaceable forest kingdom, until one day when an invading army threatens the harmony of the land. She rises to be the land's fiercest protector, but she ultimately suffers a ruthless betrayal – an act that begins to turn her heart into stone. Bent on revenge, Maleficent faces an epic battle with the invading King's successor and, as a result, places a curse upon his newborn infant Aurora. As the child grows, Maleficent realizes that Aurora holds the key to peace in the kingdom – and to Maleficent's true happiness as well.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG",
    "tmdbTitle": "Maleficent"
  },
  {
    "title": "Maltese Falcon, The",
    "tmdbTitle": "The Maltese Falcon",
    "type": "movie",
    "tmdbId": 963,
    "poster": "https://image.tmdb.org/t/p/w500/bf4o6Uzw5wqLjdKwRuiDrN1xyvl.jpg",
    "year": "1941",
    "runtime": "100m",
    "genre": "Mystery / Crime / Thriller",
    "rated": "PG",
    "director": "John Huston",
    "cast": "Humphrey Bogart, Mary Astor, Gladys George, Peter Lorre, Barton MacLane, Lee Patrick",
    "synopsis": "A private detective takes on a case that involves him with three eccentric criminals, a beautiful liar, and their quest for a priceless statuette.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Mamma Mia!",
    "tmdbTitle": "Mamma Mia!",
    "type": "movie",
    "tmdbId": 11631,
    "poster": "https://image.tmdb.org/t/p/w500/xYLiCWmAMHJubx5jNZ7HuXKjAbV.jpg",
    "year": "2008",
    "runtime": "108m",
    "genre": "Comedy / Music / Romance",
    "rated": "PG-13",
    "director": "Phyllida Lloyd",
    "cast": "Amanda Seyfried, Meryl Streep, Pierce Brosnan, Colin Firth, Stellan Skarsgård, Christine Baranski",
    "synopsis": "A spirited young bride-to-be living with her single mother on a small Greek island secretly invites three of her mother's ex-boyfriends in hope of finding her biological father to walk her down the aisle.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Mamma Mia! Here We Go Again",
    "tmdbTitle": "Mamma Mia! Here We Go Again",
    "type": "movie",
    "tmdbId": 458423,
    "poster": "https://image.tmdb.org/t/p/w500/aWicerX4Y7n7tUwRAVHsVcBBpj2.jpg",
    "year": "2018",
    "runtime": "114m",
    "genre": "Comedy / Music / Romance",
    "rated": "PG-13",
    "director": "Ol Parker",
    "cast": "Amanda Seyfried, Lily James, Pierce Brosnan, Colin Firth, Stellan Skarsgård, Christine Baranski",
    "synopsis": "Five years after meeting her three fathers, Sophie Sheridan prepares to open her mother’s hotel. In 1979, young Donna Sheridan meets the men who each could be Sophie’s biological father.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Man of Steel",
    "tmdbTitle": "Man of Steel",
    "type": "movie",
    "tmdbId": 49521,
    "poster": "https://image.tmdb.org/t/p/w500/8GFtkImmK0K1VaUChR0n9O61CFU.jpg",
    "year": "2013",
    "runtime": "143m",
    "genre": "Action / Adventure / Science Fiction",
    "director": "Zack Snyder",
    "cast": "Henry Cavill, Amy Adams, Michael Shannon, Diane Lane, Russell Crowe, Antje Traue",
    "synopsis": "A young boy learns that he has extraordinary powers and is not of this earth. As a young man, he journeys to discover where he came from and what he was sent here to do. But the hero in him must emerge if he is to save the world from annihilation and become the symbol of hope for all mankind.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Man on the Moon",
    "tmdbTitle": "Man on the Moon",
    "type": "movie",
    "tmdbId": 1850,
    "poster": "https://image.tmdb.org/t/p/w500/msOZS07xRIFnapwp3fprGbKEAfT.jpg",
    "year": "1999",
    "runtime": "118m",
    "genre": "Comedy / Drama / History",
    "director": "Miloš Forman",
    "cast": "Jim Carrey, Danny DeVito, Courtney Love, Paul Giamatti, Vincent Schiavelli, Peter Bonerz",
    "synopsis": "The story of the life and career of eccentric avant-garde comedian, Andy Kaufman.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Man Who Invented Christmas, The",
    "tmdbTitle": "The Man Who Invented Christmas",
    "type": "movie",
    "tmdbId": 450322,
    "poster": "https://image.tmdb.org/t/p/w500/qRkzRue5rTzB6PESXBJCKqROOXC.jpg",
    "year": "2017",
    "runtime": "105m",
    "genre": "Drama / History / Comedy / Family",
    "director": "Bharat Nalluri",
    "cast": "Dan Stevens, Christopher Plummer, Jonathan Pryce, Justin Edwards, Morfydd Clark, Donald Sumpter",
    "synopsis": "In 1843, despite the fact that Dickens is a successful writer, the failure of his latest book puts his career at a crossroads, until the moment when, struggling with inspiration and confronting reality with his childhood memories, a new character is born in the depths of his troubled mind; an old, lonely, embittered man, so vivid, so human, that a whole world grows around him, a story so inspiring that changed the meaning of Christmas forever.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "christmas"
    ],
    "rated": "PG"
  },
  {
    "title": "Mary Poppins",
    "tmdbTitle": "Mary Poppins",
    "type": "movie",
    "tmdbId": 433,
    "poster": "https://image.tmdb.org/t/p/w500/o4Wsby4ydIXhWmtmfvb451D5Np1.jpg",
    "year": "1964",
    "runtime": "139m",
    "genre": "Comedy / Family / Fantasy",
    "director": "Robert Stevenson",
    "cast": "Julie Andrews, Dick Van Dyke, David Tomlinson, Glynis Johns, Hermione Baddeley, Karen Dotrice",
    "synopsis": "In turn of the century London, a magical nanny employs music and adventure to help two neglected children become closer to their father.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "G"
  },
  {
    "title": "Mask of Zorro, The",
    "tmdbTitle": "The Mask of Zorro",
    "type": "movie",
    "tmdbId": 9342,
    "poster": "https://image.tmdb.org/t/p/w500/bdMufwGDDzqu4kTSQwrKc5WR4bu.jpg",
    "year": "1998",
    "runtime": "138m",
    "genre": "Action / Adventure",
    "director": "Martin Campbell",
    "cast": "Antonio Banderas, Anthony Hopkins, Catherine Zeta-Jones, Stuart Wilson, Matt Letscher, L.Q. Jones",
    "synopsis": "It has been twenty years since Don Diego de la Vega fought Spanish oppression in Alta California as the legendary romantic hero, Zorro. Having escaped from prison he transforms troubled bandit Alejandro into his successor, in order to foil the plans of the tyrannical Don Rafael Montero who robbed him of his freedom, his wife and his precious daughter.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Mask, The",
    "tmdbTitle": "The Mask",
    "type": "movie",
    "tmdbId": 854,
    "poster": "https://image.tmdb.org/t/p/w500/jPC2eYub74zwf2tPGVtzSlBW6Oy.jpg",
    "year": "1994",
    "runtime": "101m",
    "genre": "Comedy / Fantasy / Crime / Romance",
    "director": "Chuck Russell",
    "cast": "Jim Carrey, Peter Riegert, Peter Greene, Amy Yasbeck, Richard Jeni, Orestes Matacena",
    "synopsis": "Timid bank clerk Stanley Ipkiss discovers a magical mask infused with the spirit of the Norse god Loki. Donning it transforms him into an unrestrained, green-faced, cartoon-like wild man. While the mask grants him the confidence to woo a local singer, it also makes him the target of a ruthless mobster.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Matador, The",
    "tmdbTitle": "The Matador",
    "type": "movie",
    "tmdbId": 9515,
    "poster": "https://image.tmdb.org/t/p/w500/oJnlAGmrhsg4QrlVKGgP91J6WPu.jpg",
    "year": "2005",
    "runtime": "97m",
    "genre": "Action / Comedy / Crime / Drama / Thriller",
    "director": "Richard Shepard",
    "cast": "Pierce Brosnan, Greg Kinnear, Hope Davis, Portia Dawson, Adam Scott, Israel Tellez",
    "synopsis": "The life of Danny Wright, a salesman forever on the road, veers into dangerous and surreal territory when he wanders into a Mexican bar and meets a mysterious stranger, Julian, who's very likely a hit man. Their meeting sets off a chain of events that will change their lives forever, as Wright is suddenly thrust into a far-from-mundane existence that he takes to surprisingly well … once he gets acclimated to it.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Matchstick Men",
    "tmdbTitle": "Matchstick Men",
    "type": "movie",
    "tmdbId": 7270,
    "poster": "https://image.tmdb.org/t/p/w500/cIWQzIoWOvx0piZM0UpiHMhzHWW.jpg",
    "year": "2003",
    "runtime": "116m",
    "genre": "Comedy / Drama / Crime / Thriller",
    "director": "Ridley Scott",
    "cast": "Nicolas Cage, Sam Rockwell, Alison Lohman, Bruce Altman, Bruce McGill, Jenny O'Hara",
    "synopsis": "A phobic con artist and his protege are on the verge of pulling off a lucrative swindle when the con artist's teenage daughter arrives unexpectedly.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Matilda",
    "type": "movie",
    "tmdbId": 10830,
    "poster": "https://image.tmdb.org/t/p/w500/wYoDpWInsBEVSmWStnRH06ddoyk.jpg",
    "year": "1996",
    "runtime": "98m",
    "genre": "Comedy / Family / Fantasy",
    "director": "Danny DeVito",
    "cast": "Mara Wilson, Danny DeVito, Rhea Perlman, Embeth Davidtz, Pam Ferris, Paul Reubens",
    "synopsis": "Matilda Wormwood is an brilliant and intelligent little girl. Unfortunately, her parents, Harry and Zinnia, fail to see that fact. As time passes, she finally starts school and has a kind teacher, loyal friends, and a terrifying, sadistic headmistress. As she becomes fed up with the constant cruelty, she discovers she has a special gift that she just might be able to use to outwit the unruly adults around her.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG",
    "tmdbTitle": "Matilda"
  },
  {
    "title": "Matrix Reloaded, The",
    "tmdbTitle": "The Matrix Reloaded",
    "type": "movie",
    "tmdbId": 604,
    "poster": "https://image.tmdb.org/t/p/w500/aA5qHS0FbSXO8PxcxUIHbDrJyuh.jpg",
    "year": "2003",
    "runtime": "138m",
    "genre": "Adventure / Action / Thriller / Science Fiction",
    "director": "Lana Wachowski, Lilly Wachowski",
    "cast": "Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss, Hugo Weaving, Jada Pinkett Smith, Gloria Foster",
    "synopsis": "The Resistance builds in numbers as humans are freed from the Matrix and brought to the city of Zion. Neo discovers his superpowers, including the ability to see the code inside the Matrix. With machine sentinels digging to Zion in 72 hours, Neo, Morpheus and Trinity must find the Keymaker to ultimately reach the Source.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Matrix Revolutions, The",
    "tmdbTitle": "The Matrix Revolutions",
    "type": "movie",
    "tmdbId": 605,
    "poster": "https://image.tmdb.org/t/p/w500/bkkS61w94ZVMNVd8KEyyJl2tnY5.jpg",
    "year": "2003",
    "runtime": "129m",
    "genre": "Adventure / Action / Thriller / Science Fiction",
    "director": "Lana Wachowski, Lilly Wachowski",
    "cast": "Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss, Hugo Weaving, Jada Pinkett Smith, Mary Alice",
    "synopsis": "The human city of Zion defends itself against the massive invasion of the machines as Neo fights to end the war at another front while also opposing the rogue Agent Smith.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Matrix, The",
    "tmdbTitle": "The Matrix",
    "type": "movie",
    "tmdbId": 603,
    "poster": "https://image.tmdb.org/t/p/w500/dXNAPwY7VrqMAo51EKhhCJfaGb5.jpg",
    "year": "1999",
    "runtime": "136m",
    "genre": "Action / Science Fiction",
    "director": "Lana Wachowski, Lilly Wachowski",
    "cast": "Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss, Hugo Weaving, Gloria Foster, Joe Pantoliano",
    "synopsis": "Set in the 22nd century, The Matrix tells the story of a computer hacker who joins a group of underground insurgents fighting the vast and powerful computers who now rule the earth.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Maverick",
    "type": "movie",
    "tmdbId": 9359,
    "poster": "https://image.tmdb.org/t/p/w500/mTVbGGi5PIexmxVzeyFd2RYKwfM.jpg",
    "year": "1994",
    "runtime": "127m",
    "genre": "Action / Adventure / Comedy / Drama / Western",
    "director": "Richard Donner",
    "cast": "Mel Gibson, Jodie Foster, James Garner, Graham Greene, Alfred Molina, James Coburn",
    "synopsis": "Bret Maverick is a gambler who would rather con someone than fight them, and needs an additional $3k in order to enter a winner-takes-all poker game beginning in a few days. He joins forces with a woman with a marvelous Southern accent, and the two try and enter the game.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG",
    "tmdbTitle": "Maverick"
  },
  {
    "title": "Maze Runner, The",
    "tmdbTitle": "The Maze Runner",
    "type": "movie",
    "tmdbId": 198663,
    "poster": "https://image.tmdb.org/t/p/w500/ode14q7WtDugFDp78fo9lCsmay9.jpg",
    "year": "2014",
    "runtime": "113m",
    "genre": "Action / Mystery / Science Fiction / Thriller",
    "director": "Wes Ball",
    "cast": "Dylan O'Brien, Kaya Scodelario, Thomas Brodie-Sangster, Ki Hong Lee, Will Poulter, Aml Ameen",
    "synopsis": "A teenager with no memory of his past finds himself among a group of boys living in a walled enclosure surrounded by a massive, ever-changing maze. As he struggles to adapt to their rules and society, he begins to uncover clues that may lead to escape and the truth behind their confinement.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Maze Runner: The Death Cure",
    "tmdbTitle": "Maze Runner: The Death Cure",
    "type": "movie",
    "tmdbId": 336843,
    "poster": "https://image.tmdb.org/t/p/w500/s8K0US4tUEoOrQ1LDh0eppuwGDx.jpg",
    "year": "2018",
    "runtime": "143m",
    "genre": "Science Fiction / Action / Adventure / Thriller",
    "director": "Wes Ball",
    "cast": "Dylan O'Brien, Kaya Scodelario, Thomas Brodie-Sangster, Ki Hong Lee, Dexter Darden, Rosa Salazar",
    "synopsis": "Thomas leads his group of escaped Gladers on their final and most dangerous mission yet. To save their friends, they must break into the legendary Last City, a WCKD-controlled labyrinth that may turn out to be the deadliest maze of all. Anyone who makes it out alive will get answers to the questions the Gladers have been asking since they first arrived in the maze.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Maze Runner: The Scorch Trials",
    "tmdbTitle": "Maze Runner: The Scorch Trials",
    "type": "movie",
    "tmdbId": 294254,
    "poster": "https://image.tmdb.org/t/p/w500/mYw7ZyejqSCPFlrT2jHZOESZDU3.jpg",
    "year": "2015",
    "runtime": "131m",
    "genre": "Science Fiction / Action / Thriller / Adventure",
    "director": "Wes Ball",
    "cast": "Dylan O'Brien, Kaya Scodelario, Thomas Brodie-Sangster, Giancarlo Esposito, Ki Hong Lee, Dexter Darden",
    "synopsis": "Thomas and his fellow Gladers face their greatest challenge yet: searching for clues about the mysterious and powerful organization known as WCKD. Their journey takes them to the Scorch, a desolate landscape filled with unimaginable obstacles. Teaming up with resistance fighters, the Gladers take on WCKD’s vastly superior forces and uncover its shocking plans for them all.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "McLintock!",
    "type": "movie",
    "tmdbId": 15263,
    "poster": "https://image.tmdb.org/t/p/w500/gjaAtWJqGomsE5qNQStHcHhSzES.jpg",
    "year": "1963",
    "runtime": "127m",
    "genre": "Western / Comedy",
    "director": "Andrew V. McLaglen",
    "cast": "John Wayne, Maureen O'Hara, Patrick Wayne, Stefanie Powers, Jack Kruschen, Chill Wills",
    "synopsis": "Aging rancher and self-made man, George Washington McLintock is forced to deal with numerous personal and professional problems. Seemingly everyone wants a piece of his enormous farmstead, including high-ranking government men and nearby Native Americans. As McLintock tries to juggle his various adversaries, his wife—who left him two years previously—suddenly returns. But she isn't interested in George; she wants custody of their daughter.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "McLintock!",
    "rated": "NR"
  },
  {
    "title": "Me, Myself & Irene",
    "type": "movie",
    "tmdbId": 2123,
    "poster": "https://image.tmdb.org/t/p/w500/rvRrcbLbpn7UJGRH1JupgHOeJFq.jpg",
    "year": "2000",
    "runtime": "117m",
    "genre": "Comedy",
    "director": "Peter Farrelly, Bobby Farrelly",
    "cast": "Jim Carrey, Renée Zellweger, Mongo Brownlee, Zen Gesner, Chris Cooper, Anthony Anderson",
    "synopsis": "Rhode Island State Trooper Charlie Baileygates has a multiple personality disorder. One personality is crazy and aggressive, while the other is more friendly and laid back. Both of these personalities fall in love with the same woman named Irene after Charlie loses his medication.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Me, Myself & Irene"
  },
  {
    "title": "Mechanic, The",
    "tmdbTitle": "The Mechanic",
    "type": "movie",
    "tmdbId": 27582,
    "poster": "https://image.tmdb.org/t/p/w500/k37axEHszFP9WOVvbozxF0r7X7g.jpg",
    "year": "2011",
    "runtime": "93m",
    "genre": "Action / Thriller / Crime",
    "director": "Simon West",
    "cast": "Jason Statham, Ben Foster, Donald Sutherland, Mini Anden, Tony Goldwyn, Christa Campbell",
    "synopsis": "Arthur Bishop is a 'mechanic' - an elite assassin with a strict code requiring professional perfection and total detachment. One of an elite group of assassins, Bishop may be the best in the business - with a unique talent for cleanly eliminating targets. When Harry McKenna, his close friend and mentor, is murdered, Harry's son comes to him with vengeance in his heart and a desire to learn Bishop's trade, signaling the birth of a deadly partnership.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Mechanic: Resurrection",
    "tmdbTitle": "Mechanic: Resurrection",
    "type": "movie",
    "tmdbId": 278924,
    "poster": "https://image.tmdb.org/t/p/w500/bG3Q6EFcngpPn7uPuQTzTuq9DgV.jpg",
    "year": "2016",
    "runtime": "99m",
    "genre": "Action / Crime / Thriller / Adventure",
    "director": "Dennis Gansel",
    "cast": "Jason Statham, Jessica Alba, Tommy Lee Jones, Michelle Yeoh, Sam Hazeldine, John Cenatiempo",
    "synopsis": "Arthur Bishop thought he had put his murderous past behind him when his most formidable foe kidnaps the love of his life. Now he is forced to travel the globe to complete three impossible assassinations, and do what he does best, make them look like accidents.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "rated": "R"
  },
  {
    "title": "Meet Joe Black",
    "tmdbTitle": "Meet Joe Black",
    "type": "movie",
    "tmdbId": 297,
    "poster": "https://image.tmdb.org/t/p/w500/fDPAjvfPMomkKF7cMRmL5Anak61.jpg",
    "year": "1998",
    "runtime": "178m",
    "genre": "Fantasy / Drama / Romance",
    "director": "Martin Brest",
    "cast": "Brad Pitt, Anthony Hopkins, Claire Forlani, Jake Weber, Marcia Gay Harden, Jeffrey Tambor",
    "synopsis": "Bill Parrish has it all - success, wealth and power. Days before his 65th birthday, he receives a visit from a mysterious stranger, Joe Black, who soon reveals himself as Death. In exchange for extra time, Bill agrees to serve as Joe's earthly guide. But will he regret his choice when Joe unexpectedly falls in love with Bill's beautiful daughter Susan?",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Meet the Fockers",
    "tmdbTitle": "Meet the Fockers",
    "type": "movie",
    "tmdbId": 693,
    "poster": "https://image.tmdb.org/t/p/w500/59fXm6N2x7QSbvt6BaBxTNBXGL8.jpg",
    "year": "2004",
    "runtime": "115m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Jay Roach",
    "cast": "Ben Stiller, Robert De Niro, Dustin Hoffman, Barbra Streisand, Blythe Danner, Teri Polo",
    "synopsis": "Hard-to-crack ex-CIA man Jack Byrnes and his wife Dina head for the warmer climes of Florida to meet the parents of their son-in-law-to-be, Greg Focker. Unlike their happily matched offspring, the future in-laws find themselves in a situation of opposites that definitely do not attract.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Meet the Parents",
    "tmdbTitle": "Meet the Parents",
    "type": "movie",
    "tmdbId": 1597,
    "poster": "https://image.tmdb.org/t/p/w500/5tXJ9ctuyEOMUFLaeqRisbXowWs.jpg",
    "year": "2000",
    "runtime": "108m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Jay Roach",
    "cast": "Ben Stiller, Robert De Niro, Teri Polo, Blythe Danner, Nicole DeHuff, Jon Abrahams",
    "synopsis": "Greg Focker is ready to marry his girlfriend, Pam, but before he pops the question, he must win over her formidable father, humorless former CIA agent Jack Byrnes, at the wedding of Pam's sister. As Greg bends over backward to make a good impression, his visit to the Byrnes home turns into a hilarious series of disasters, and everything that can go wrong does, all under Jack's critical, hawklike gaze.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Meg 2: The Trench",
    "type": "movie",
    "tmdbId": 615656,
    "poster": "https://image.tmdb.org/t/p/w500/4m1Au3YkjqsxF8iwQy0fPYSxE0h.jpg",
    "year": "2023",
    "runtime": "116m",
    "genre": "Action / Science Fiction / Horror",
    "director": "Ben Wheatley",
    "cast": "Jason Statham, Wu Jing, Shuya Sophia Cai, Page Kennedy, Sergio Peris-Mencheta, Sienna Guillory",
    "synopsis": "An exploratory dive into the deepest depths of the ocean of a daring research team spirals into chaos when a malevolent mining operation threatens their mission and forces them into a high-stakes battle for survival.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Meg 2: The Trench"
  },
  {
    "title": "Meg, The",
    "type": "movie",
    "tmdbId": 345940,
    "poster": "https://image.tmdb.org/t/p/w500/eyWICPcxOuTcDDDbTMOZawoOn8d.jpg",
    "year": "2018",
    "runtime": "113m",
    "genre": "Action / Science Fiction / Horror",
    "director": "Jon Turteltaub",
    "cast": "Jason Statham, Li Bingbing, Rainn Wilson, Cliff Curtis, Ruby Rose, Jessica McNamee",
    "synopsis": "A deep sea submersible pilot revisits his past fears in the Mariana Trench, and accidentally unleashes the seventy foot ancestor of the Great White Shark believed to be extinct.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "The Meg"
  },
  {
    "title": "Memento",
    "tmdbTitle": "Memento",
    "type": "movie",
    "tmdbId": 77,
    "poster": "https://image.tmdb.org/t/p/w500/nzlv62aC0octS5AklAiWpXLX9Z0.jpg",
    "year": "2000",
    "runtime": "113m",
    "genre": "Mystery / Thriller",
    "director": "Christopher Nolan",
    "cast": "Guy Pearce, Carrie-Anne Moss, Joe Pantoliano, Mark Boone Junior, Russ Fega, Jorja Fox",
    "synopsis": "Leonard Shelby is tracking down the man who raped and murdered his wife. The difficulty of locating his wife's killer, however, is compounded by the fact that he suffers from a rare, untreatable form of short-term memory loss. Although he can recall details of life before his accident, Leonard cannot remember what happened fifteen minutes ago, where he's going, or why.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Men in Black",
    "tmdbTitle": "Men in Black",
    "type": "movie",
    "tmdbId": 607,
    "poster": "https://image.tmdb.org/t/p/w500/uLOmOF5IzWoyrgIF5MfUnh5pa1X.jpg",
    "year": "1997",
    "runtime": "98m",
    "genre": "Action / Adventure / Comedy / Science Fiction",
    "director": "Barry Sonnenfeld",
    "cast": "Tommy Lee Jones, Will Smith, Linda Fiorentino, Vincent D'Onofrio, Rip Torn, Tony Shalhoub",
    "synopsis": "After a police chase with an otherworldly being, a New York City cop is recruited as an agent in a top-secret organization established to monitor and police alien activity on Earth: the Men in Black. Agent K and new recruit Agent J find themselves in the middle of a deadly plot by an intergalactic terrorist who has arrived on Earth to assassinate two ambassadors from opposing galaxies.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Men in Black 3",
    "tmdbTitle": "Men in Black 3",
    "type": "movie",
    "tmdbId": 41154,
    "poster": "https://image.tmdb.org/t/p/w500/90DdoEStzeObs96fsYf4GG544iN.jpg",
    "year": "2012",
    "runtime": "106m",
    "genre": "Action / Comedy / Science Fiction",
    "director": "Barry Sonnenfeld",
    "cast": "Will Smith, Tommy Lee Jones, Josh Brolin, Jemaine Clement, Emma Thompson, Michael Stuhlbarg",
    "synopsis": "Agents J and K are back...in time. J has seen some inexplicable things in his 15 years with the Men in Black, but nothing, not even aliens, perplexes him as much as his wry, reticent partner. But when K's life and the fate of the planet are put at stake, Agent J will have to travel back in time to put things right. J discovers that there are secrets to the universe that K never told him - secrets that will reveal themselves as he teams up with the young Agent K to save his partner, the agency, and the future of humankind.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Men in Black II",
    "tmdbTitle": "Men in Black II",
    "type": "movie",
    "tmdbId": 608,
    "poster": "https://image.tmdb.org/t/p/w500/enA22EPyzc2WQ1VVyY7zxresQQr.jpg",
    "year": "2002",
    "runtime": "88m",
    "genre": "Action / Comedy / Science Fiction",
    "director": "Barry Sonnenfeld",
    "cast": "Tommy Lee Jones, Will Smith, Rip Torn, Lara Flynn Boyle, Johnny Knoxville, Rosario Dawson",
    "synopsis": "Kay and Jay reunite to provide our best, last and only line of defense against a sinister seductress who levels the toughest challenge yet to the MIB's untarnished mission statement – protecting Earth from the scum of the universe. It's been four years since the alien-seeking agents averted an intergalactic disaster of epic proportions. Now it's a race against the clock as Jay must convince Kay – who not only has absolutely no memory of his time spent with the MIB, but is also the only living person left with the expertise to save the galaxy – to reunite with the MIB before the earth submits to ultimate destruction.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Mercury Rising",
    "tmdbTitle": "Mercury Rising",
    "type": "movie",
    "tmdbId": 8838,
    "poster": "https://image.tmdb.org/t/p/w500/60AAso6I2TzQCy2SjqtzPni8csA.jpg",
    "year": "1998",
    "runtime": "111m",
    "genre": "Action / Crime / Drama / Thriller",
    "director": "Harold Becker",
    "cast": "Bruce Willis, Alec Baldwin, Miko Hughes, Chi McBride, Kim Dickens, Robert Stanton",
    "synopsis": "Renegade FBI agent Art Jeffries protects a nine-year-old autistic boy who has cracked the government's new \"unbreakable\" code.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Mesmerized",
    "tmdbTitle": "Mesmerized",
    "type": "movie",
    "tmdbId": 73515,
    "poster": "https://image.tmdb.org/t/p/w500/gE12XOvEU0wJEw2GvlmgcpLKjBx.jpg",
    "year": "1985",
    "runtime": "97m",
    "genre": "Drama",
    "director": "Michael Laughlin",
    "cast": "John Lithgow, Jodie Foster, Michael Murphy, Dan Shor, Harry Andrews, Philip Holder",
    "synopsis": "An orphan weds an older man in circa-1900 New Zealand, then finds out he's a miser who spies on her.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "special": "Jodie Foster movie",
    "rated": "PG"
  },
  {
    "title": "Michael",
    "tmdbTitle": "Michael",
    "type": "movie",
    "tmdbId": 2928,
    "poster": "https://image.tmdb.org/t/p/w500/3XdsHncNxOSMOITeQBC8ML9ADky.jpg",
    "year": "1996",
    "runtime": "105m",
    "genre": "Comedy / Drama / Fantasy",
    "director": "Nora Ephron",
    "cast": "John Travolta, Andie MacDowell, William Hurt, Bob Hoskins, Robert Pastorelli, Jean Stapleton",
    "synopsis": "Tabloid reporters are sent by their editor to investigate after the paper recieves a letter from a woman claiming an angel is living with her.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG"
  },
  {
    "title": "Mickey's Christmas Carol",
    "tmdbTitle": "Mickey's Christmas Carol",
    "type": "movie",
    "tmdbId": 14813,
    "poster": "https://image.tmdb.org/t/p/w500/6QH10DqZ0feBW2phvrtoLqT1s0k.jpg",
    "year": "1983",
    "runtime": "25m",
    "genre": "Family / Animation",
    "director": "Burny Mattinson",
    "cast": "Alan Young, Wayne Allwine, Clarence Nash, Hal Smith, Will Ryan, Patricia Parris",
    "synopsis": "Ebenezer Scrooge is far too greedy to understand that Christmas is a time for kindness and generosity. But with the guidance of some new found friends, Scrooge learns to embrace the spirit of the season. A retelling of the classic Dickens tale with Disney's classic characters.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated",
      "christmas"
    ],
    "rated": "G"
  },
  {
    "title": "Mickey's Magical Christmas: Snowed in at the House of Mouse",
    "tmdbTitle": "Mickey's Magical Christmas: Snowed in at the House of Mouse",
    "type": "movie",
    "tmdbId": 21448,
    "poster": "https://image.tmdb.org/t/p/w500/9T9KGsdnzIzPDFF0gvdGTtp8Mvw.jpg",
    "year": "2001",
    "runtime": "61m",
    "genre": "Animation / Family / Comedy",
    "director": "Bobs Gannaway, Burny Mattinson, Tony Craig, Jack Hannah",
    "cast": "Wayne Allwine, Tony Anselmo, Bill Farmer, Russi Taylor, Tress MacNeille, Corey Burton",
    "synopsis": "When a huge snowstorm leaves everyone stranded, Mickey and all of his guests at the House of Mouse, including Pooh, Belle, Snow White, Cinderella, Ariel and many more of his old and new friends, break out the cookies and hot chocolate to help Donald mend his tattered Christmas spirit.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "animated",
      "christmas"
    ],
    "rated": "G"
  },
  {
    "title": "Mickey's Once Upon a Christmas",
    "tmdbTitle": "Mickey's Once Upon a Christmas",
    "type": "movie",
    "tmdbId": 15400,
    "poster": "https://image.tmdb.org/t/p/w500/jHl15NgLPBdUsXgIZzrgBB1QJcc.jpg",
    "year": "1999",
    "runtime": "66m",
    "genre": "Animation / Family / Comedy",
    "director": "Bill Speers, Toby Shelton",
    "cast": "Kelsey Grammer, Wayne Allwine, Russi Taylor, Tony Anselmo, Diane Michelle, Tress MacNeille",
    "synopsis": "Mickey, Minnie, and their famous friends Goofy, Donald, Daisy and Pluto gather together to reminisce about the love, magic and surprises in three wonder-filled stories of Christmas past.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated",
      "christmas"
    ],
    "rated": "G"
  },
  {
    "title": "Midnight Run",
    "tmdbTitle": "Midnight Run",
    "type": "movie",
    "tmdbId": 9013,
    "poster": "https://image.tmdb.org/t/p/w500/yx0touyDQ9enWDsFgS4MbBwCSNd.jpg",
    "year": "1988",
    "runtime": "126m",
    "genre": "Comedy / Crime / Thriller",
    "director": "Martin Brest",
    "cast": "Robert De Niro, Charles Grodin, Yaphet Kotto, John Ashton, Dennis Farina, Joe Pantoliano",
    "synopsis": "A bounty hunter pursues a former Mafia accountant who is also being chased by a rival bounty hunter, the F.B.I., and his old mob boss after jumping bail.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Mike and Dave Need Wedding Dates",
    "type": "movie",
    "tmdbId": 316023,
    "poster": "https://image.tmdb.org/t/p/w500/alWBdyvXf1LSixnn1IfID5HMtLx.jpg",
    "year": "2016",
    "runtime": "98m",
    "genre": "Comedy",
    "director": "Jake Szymanski",
    "cast": "Zac Efron, Anna Kendrick, Adam Devine, Aubrey Plaza, Sam Richardson, Stephen Root",
    "synopsis": "Mike and Dave are young, adventurous, fun-loving brothers who tend to get out of control at family gatherings. When their sister Jeanie reveals her Hawaiian wedding plans, the rest of the Stangles insist that the brothers bring respectable dates. After placing an ad on Craigslist, the siblings decide to pick Tatiana and Alice, two charming and seemingly normal women. Once they arrive on the island, however, Mike and Dave realize that their companions are ready to get wild and party.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R",
    "tmdbTitle": "Mike and Dave Need Wedding Dates"
  },
  {
    "title": "Ministry of Ungentlemanly Warfare, The",
    "tmdbTitle": "The Ministry of Ungentlemanly Warfare",
    "type": "movie",
    "tmdbId": 799583,
    "poster": "https://image.tmdb.org/t/p/w500/8aF0iAKH9MJMYAZdi0Slg77RYa2.jpg",
    "year": "2024",
    "runtime": "120m",
    "genre": "Action / Comedy / War / Adventure",
    "director": "Guy Ritchie",
    "cast": "Henry Cavill, Eiza González, Alan Ritchson, Henry Golding, Cary Elwes, Alex Pettyfer",
    "synopsis": "During World War II, the British Army assigns a group of competent soldiers to carry out a mission against the Nazi forces behind enemy lines... A true story about a secret British WWII organization — the Special Operations Executive. Founded by Winston Churchill, their irregular warfare against the Germans helped to change the course of the war, and gave birth to modern black operations.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Minority Report",
    "tmdbTitle": "Minority Report",
    "type": "movie",
    "tmdbId": 180,
    "poster": "https://image.tmdb.org/t/p/w500/qtgFcnwh9dAFLocsDk2ySDVS8UF.jpg",
    "year": "2002",
    "runtime": "145m",
    "genre": "Science Fiction / Action / Thriller",
    "director": "Steven Spielberg",
    "cast": "Tom Cruise, Colin Farrell, Samantha Morton, Max von Sydow, Lois Smith, Peter Stormare",
    "synopsis": "John Anderton is a top 'Precrime' cop in the late-21st century, when technology can predict crimes before they're committed. But Anderton becomes the quarry when another investigator targets him for a murder charge.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Miracle on 34th Street",
    "tmdbTitle": "Miracle on 34th Street",
    "type": "movie",
    "tmdbId": 11881,
    "poster": "https://image.tmdb.org/t/p/w500/vehuIm3y6BeMI7mYjxzaA1H8M0k.jpg",
    "year": "1947",
    "runtime": "96m",
    "genre": "Comedy / Drama / Family",
    "rated": "NR",
    "director": "George Seaton",
    "cast": "Maureen O'Hara, John Payne, Edmund Gwenn, Gene Lockhart, Natalie Wood, Porter Hall",
    "synopsis": "Kris Kringle, seemingly the embodiment of Santa Claus, is asked to portray the jolly old fellow at Macy's following his performance in the Thanksgiving Day parade. His portrayal is so complete that many begin to question if he truly is Santa Claus, while others question his sanity.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "christmas"
    ]
  },
  {
    "title": "Miss Congeniality",
    "type": "movie",
    "tmdbId": 1493,
    "poster": "https://image.tmdb.org/t/p/w500/pat3vKaRlB70he4ghwTMydR4TvP.jpg",
    "year": "2000",
    "runtime": "110m",
    "genre": "Comedy / Crime / Action",
    "director": "Donald Petrie",
    "cast": "Sandra Bullock, Benjamin Bratt, Heather Burns, Michael Caine, Ernie Hudson, Candice Bergen",
    "synopsis": "When the local FBI office receives a letter from a terrorist known only as 'The Citizen', it's quickly determined that he's planning his next act at the Miss America beauty pageant. Because tough-as-nails Gracie Hart is the only female Agent at the office, she's chosen to go undercover as the contestant from New Jersey.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "Miss Congeniality"
  },
  {
    "title": "Mission Impossible",
    "tmdbTitle": "Mission: Impossible",
    "type": "movie",
    "tmdbId": 954,
    "poster": "https://image.tmdb.org/t/p/w500/l5uxY5m5OInWpcExIpKG6AR3rgL.jpg",
    "year": "1996",
    "runtime": "111m",
    "genre": "Adventure / Action / Thriller",
    "director": "Brian De Palma",
    "cast": "Tom Cruise, Jon Voight, Emmanuelle Béart, Henry Czerny, Jean Reno, Ving Rhames",
    "synopsis": "When Ethan Hunt, the leader of a crack espionage team whose perilous operation has gone awry with no explanation, discovers that a mole has penetrated the CIA, he's surprised to learn that he's the prime suspect. To clear his name, Hunt now must ferret out the real double agent and, in the process, even the score.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Mission Impossible - Dead Reckoning Part One",
    "tmdbTitle": "Mission: Impossible - Dead Reckoning Part One",
    "type": "movie",
    "tmdbId": 575264,
    "poster": "https://image.tmdb.org/t/p/w500/NNxYkU70HPurnNCSiCjYAmacwm.jpg",
    "year": "2023",
    "runtime": "164m",
    "genre": "Action / Adventure / Thriller",
    "rated": "PG-13",
    "director": "Christopher McQuarrie",
    "cast": "Tom Cruise, Hayley Atwell, Ving Rhames, Simon Pegg, Rebecca Ferguson, Vanessa Kirby",
    "synopsis": "Ethan Hunt and his IMF team embark on their most dangerous mission yet: To track down a terrifying new weapon that threatens all of humanity before it falls into the wrong hands. With control of the future and the world's fate at stake and dark forces from Ethan's past closing in, a deadly race around the globe begins. Confronted by a mysterious, all-powerful enemy, Ethan must consider that nothing can matter more than his mission—not even the lives of those he cares about most.",
    "physical": [],
    "digital": [
      "Fandango"
    ]
  },
  {
    "title": "Mission Impossible - Fallout",
    "tmdbTitle": "Mission: Impossible - Fallout",
    "type": "movie",
    "tmdbId": 353081,
    "poster": "https://image.tmdb.org/t/p/w500/AkJQpZp9WoNdj7pLYSj1L0RcMMN.jpg",
    "year": "2018",
    "runtime": "147m",
    "genre": "Action / Adventure",
    "rated": "PG-13",
    "director": "Christopher McQuarrie",
    "cast": "Tom Cruise, Henry Cavill, Ving Rhames, Simon Pegg, Rebecca Ferguson, Sean Harris",
    "synopsis": "When an IMF mission ends badly, the world is faced with dire consequences. As Ethan Hunt takes it upon himself to fulfill his original briefing, the CIA begin to question his loyalty and his motives. The IMF team find themselves in a race against time, hunted by assassins while trying to prevent a global catastrophe.",
    "physical": [],
    "digital": [
      "Fandango"
    ]
  },
  {
    "title": "Mission Impossible - Ghost Protocol",
    "tmdbTitle": "Mission: Impossible - Ghost Protocol",
    "type": "movie",
    "tmdbId": 56292,
    "poster": "https://image.tmdb.org/t/p/w500/eRZTGx7GsiKqPch96k27LK005ZL.jpg",
    "year": "2011",
    "runtime": "133m",
    "genre": "Action / Thriller / Adventure",
    "director": "Brad Bird",
    "cast": "Tom Cruise, Paula Patton, Simon Pegg, Jeremy Renner, Michael Nyqvist, Vladimir Mashkov",
    "synopsis": "Ethan Hunt and his team are racing against time to track down a dangerous terrorist named Hendricks, who has gained access to Russian nuclear launch codes and is planning a strike on the United States. An attempt to stop him ends in an explosion causing severe destruction to the Kremlin and the IMF to be implicated in the bombing, forcing the President to disavow them. No longer being aided by the government, Ethan and his team chase Hendricks around the globe, although they might still be too late to stop a disaster.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Mission Impossible - Rogue Nation",
    "tmdbTitle": "Mission: Impossible - Rogue Nation",
    "type": "movie",
    "tmdbId": 177677,
    "poster": "https://image.tmdb.org/t/p/w500/fRJLXQBHK2wyznK5yZbO7vmsuVK.jpg",
    "year": "2015",
    "runtime": "131m",
    "genre": "Action / Adventure",
    "rated": "PG-13",
    "director": "Christopher McQuarrie",
    "cast": "Tom Cruise, Jeremy Renner, Simon Pegg, Rebecca Ferguson, Ving Rhames, Sean Harris",
    "synopsis": "Ethan and team take on their most impossible mission yet—eradicating 'The Syndicate', an International and highly-skilled rogue organization committed to destroying the IMF.",
    "physical": [],
    "digital": [
      "Fandango"
    ]
  },
  {
    "title": "Mission Impossible - The Final Reckoning",
    "tmdbTitle": "Mission: Impossible - The Final Reckoning",
    "type": "movie",
    "tmdbId": 575265,
    "poster": "https://image.tmdb.org/t/p/w500/iKPsC9EFUafRP9SrUznI61getVP.jpg",
    "year": "2025",
    "runtime": "170m",
    "genre": "Action / Thriller / Adventure",
    "rated": "PG-13",
    "director": "Christopher McQuarrie",
    "cast": "Tom Cruise, Hayley Atwell, Ving Rhames, Simon Pegg, Esai Morales, Pom Klementieff",
    "synopsis": "Ethan Hunt and team continue their search for the terrifying AI known as the Entity — which has infiltrated intelligence networks all over the globe — with the world's governments and a mysterious ghost from Hunt's past on their trail. Joined by new allies and armed with the means to shut the Entity down for good, Hunt is in a race against time to prevent the world as we know it from changing forever.",
    "physical": [],
    "digital": [
      "Fandango"
    ]
  },
  {
    "title": "Mission Impossible 2",
    "tmdbTitle": "Mission: Impossible II",
    "type": "movie",
    "tmdbId": 955,
    "poster": "https://image.tmdb.org/t/p/w500/hfnrual76gPeNFduhD4xzHWpfTw.jpg",
    "year": "2000",
    "runtime": "123m",
    "genre": "Adventure / Action / Thriller",
    "director": "John Woo",
    "cast": "Tom Cruise, Dougray Scott, Thandiwe Newton, Ving Rhames, Richard Roxburgh, John Polson",
    "synopsis": "With computer genius Luther Stickell at his side and a beautiful thief on his mind, agent Ethan Hunt races across Australia and Spain to stop a former IMF agent from unleashing a genetically engineered biological weapon called Chimera. This mission, should Hunt choose to accept it, plunges him into the center of an international crisis of terrifying magnitude.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Mission Impossible III",
    "tmdbTitle": "Mission: Impossible III",
    "type": "movie",
    "tmdbId": 956,
    "poster": "https://image.tmdb.org/t/p/w500/vKGYCpmQyV9uHybWDzXuII8Los5.jpg",
    "year": "2006",
    "runtime": "126m",
    "genre": "Adventure / Action / Thriller",
    "director": "J.J. Abrams",
    "cast": "Tom Cruise, Philip Seymour Hoffman, Ving Rhames, Billy Crudup, Michelle Monaghan, Jonathan Rhys Meyers",
    "synopsis": "Retired from active duty, and training recruits for the Impossible Mission Force, agent Ethan Hunt faces the toughest foe of his career: Owen Davian, an international broker of arms and information, who's as cunning as he is ruthless. Davian emerges to threaten Hunt and all that he holds dear – including the woman Hunt loves.",
    "physical": [
      "Blu-ray",
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Mod Squad, The",
    "tmdbTitle": "The Mod Squad",
    "type": "movie",
    "tmdbId": 16379,
    "poster": "https://image.tmdb.org/t/p/w500/7c20VEblNKkDiBuA6bE6kbeHqHa.jpg",
    "year": "1999",
    "runtime": "92m",
    "genre": "Action / Mystery / Thriller / Drama",
    "director": "Scott Silver",
    "cast": "Claire Danes, Giovanni Ribisi, Omar Epps, Dennis Farina, Josh Brolin, Steve Harris",
    "synopsis": "Three youthful delinquents escape conviction for their crimes by teaming with the LAPD.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Moneyball",
    "type": "movie",
    "tmdbId": 60308,
    "poster": "https://image.tmdb.org/t/p/w500/4yIQq1e6iOcaZ5rLDG3lZBP3j7a.jpg",
    "year": "2011",
    "runtime": "134m",
    "genre": "Drama",
    "director": "Bennett Miller",
    "cast": "Brad Pitt, Jonah Hill, Philip Seymour Hoffman, Robin Wright, Chris Pratt, Stephen Bishop",
    "synopsis": "The story of Oakland Athletics general manager Billy Beane's successful attempt to put together a baseball team on a budget, by employing computer-generated analysis to draft his players.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "baseball"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Moneyball"
  },
  {
    "title": "Monster Squad, The",
    "tmdbTitle": "The Monster Squad",
    "type": "movie",
    "tmdbId": 13509,
    "poster": "https://image.tmdb.org/t/p/w500/8EVuqCcqFzQvc7X8E3fx3w4B5Td.jpg",
    "year": "1987",
    "runtime": "82m",
    "genre": "Comedy / Action / Fantasy",
    "director": "Fred Dekker",
    "cast": "André Gower, Robby Kiger, Stephen Macht, Duncan Regehr, Tom Noonan, Brent Chalem",
    "synopsis": "Count Dracula returns to the world of humans accompanied by Frankenstein's Monster, the Wolfman, the Mummy, and the Gillman. The uglies are in search of a powerful amulet that will grant them the ability to rule the world. A group of horror-loving heroes are the only ones daring to stand in their way.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Monsters University",
    "tmdbTitle": "Monsters University",
    "type": "movie",
    "tmdbId": 62211,
    "poster": "https://image.tmdb.org/t/p/w500/y7thwJ7z5Bplv6vwl6RI0yteaDD.jpg",
    "year": "2013",
    "runtime": "104m",
    "genre": "Animation / Family / Comedy / Fantasy",
    "director": "Dan Scanlon",
    "cast": "Billy Crystal, John Goodman, Steve Buscemi, Helen Mirren, Peter Sohn, Joel Murray",
    "synopsis": "A look at the relationship between Mike and Sulley during their days at Monsters University — when they weren't necessarily the best of friends.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Monsters, Inc.",
    "tmdbTitle": "Monsters, Inc.",
    "type": "movie",
    "tmdbId": 585,
    "poster": "https://image.tmdb.org/t/p/w500/wFSpyMsp7H0ttERbxY7Trlv8xry.jpg",
    "year": "2001",
    "runtime": "92m",
    "genre": "Animation / Comedy / Family / Fantasy",
    "director": "Pete Docter",
    "cast": "John Goodman, Billy Crystal, Mary Gibbs, Steve Buscemi, James Coburn, Jennifer Tilly",
    "synopsis": "Lovable Sulley and his wisecracking sidekick Mike Wazowski are the top scare team at Monsters, Inc., the scream-processing factory in Monstropolis. When a little girl named Boo wanders into their world, it's the monsters who are scared silly, and it's up to Sulley and Mike to keep her out of sight and get her back home.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Mortal Kombat",
    "type": "movie",
    "tmdbId": 460465,
    "poster": "https://image.tmdb.org/t/p/w500/nkayOAUBUu4mMvyNf9iHSUiPjF1.jpg",
    "year": "2021",
    "runtime": "110m",
    "genre": "Action / Fantasy / Adventure",
    "director": "Simon McQuoid",
    "cast": "Lewis Tan, Jessica McNamee, Mehcad Brooks, Josh Lawson, Ludi Lin, Max Huang",
    "synopsis": "Washed-up MMA fighter Cole Young, unaware of his heritage, and hunted by Emperor Shang Tsung's best warrior, Sub-Zero, seeks out and trains with Earth's greatest champions as he prepares to stand against the enemies of Outworld in a high stakes battle for the universe.",
    "physical": [
      "4K UHD",
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R",
    "tmdbTitle": "Mortal Kombat"
  },
  {
    "title": "Mortal Kombat II",
    "tmdbTitle": "Mortal Kombat II",
    "type": "movie",
    "tmdbId": 931285,
    "poster": "https://image.tmdb.org/t/p/w500/hwRdDFIhaEmpRgoki805YvyyjZf.jpg",
    "year": "2026",
    "runtime": "116m",
    "genre": "Action / Fantasy / Adventure",
    "rated": "R",
    "director": "Simon McQuoid",
    "cast": "Karl Urban, Adeline Rudolph, Ludi Lin, Jessica McNamee, Martyn Ford, Josh Lawson",
    "synopsis": "The fan favorite champions—now joined by Johnny Cage himself—are pitted against one another in the ultimate, no-holds barred, gory battle to defeat the dark rule of Shao Kahn that threatens the very existence of the Earthrealm and its defenders.",
    "physical": [
      "4K"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere",
      "Prime"
    ]
  },
  {
    "title": "Mr. & Mrs. Smith",
    "type": "movie",
    "tmdbId": 787,
    "poster": "https://image.tmdb.org/t/p/w500/kjD700RtyhveN3ZbOnSvUSne0Qj.jpg",
    "year": "2005",
    "runtime": "120m",
    "genre": "Action / Comedy / Drama / Thriller",
    "director": "Doug Liman",
    "cast": "Angelina Jolie, Brad Pitt, Vince Vaughn, Adam Brody, Kerry Washington, Keith David",
    "synopsis": "A husband and wife struggle to keep their marriage alive until they realize they are both secretly working as assassins. Now, their respective assignments require them to kill each other.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "Mr. & Mrs. Smith"
  },
  {
    "title": "Mr. 3000",
    "tmdbTitle": "Mr. 3000",
    "type": "movie",
    "tmdbId": 16232,
    "poster": "https://image.tmdb.org/t/p/w500/g7CNkytZsZzQ8ZEr8F4SmrhjI5y.jpg",
    "year": "2004",
    "runtime": "103m",
    "genre": "Comedy / Drama",
    "director": "Charles Stone III",
    "cast": "Bernie Mac, Angela Bassett, Michael Rispoli, Brian J. White, Dondré Whitfield, Paul Sorvino",
    "synopsis": "Aging baseball star who goes by the nickname, Mr. 3000, finds out many years after retirement that he didn't quite reach 3,000 hits. Now at age 47 he's back to try and reach that goal.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "baseball"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Mr. Baseball",
    "tmdbTitle": "Mr. Baseball",
    "type": "movie",
    "tmdbId": 18722,
    "poster": "https://image.tmdb.org/t/p/w500/6J56wP2ZKJcyfQ1sa4Dm3jSbXzo.jpg",
    "year": "1992",
    "runtime": "108m",
    "genre": "Comedy",
    "director": "Fred Schepisi",
    "cast": "Tom Selleck, Ken Takakura, Aya Takanashi, Toshi Shioya, Dennis Haysbert, Art LaFleur",
    "synopsis": "Jack Elliot, a one-time MVP for the New York Yankees is now on the down side of his baseball career. With a falling batting average, does he have one good year left and can the manager of the Chunichi Dragons, a Japanese Central baseball league find it in him?",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "baseball"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Mr. Deeds",
    "tmdbTitle": "Mr. Deeds",
    "type": "movie",
    "tmdbId": 2022,
    "poster": "https://image.tmdb.org/t/p/w500/7gGk3pkpRsNlJ4PrJgEfgY9PG43.jpg",
    "year": "2002",
    "runtime": "97m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Steven Brill",
    "cast": "Adam Sandler, Winona Ryder, John Turturro, Allen Covert, Peter Gallagher, Jared Harris",
    "synopsis": "When Longfellow Deeds, a small-town pizzeria owner and poet, inherits $40 billion from his deceased uncle, he quickly begins rolling in a different kind of dough. Moving to the big city, Deeds finds himself besieged by opportunists all gunning for their piece of the pie. Babe, a television tabloid reporter, poses as an innocent small-town girl to do an exposé on Deeds.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Mr. Destiny",
    "type": "movie",
    "tmdbId": 2612,
    "poster": "https://image.tmdb.org/t/p/w500/zlYxDFP9l1YcUnspNzuIa8KVo4N.jpg",
    "year": "1990",
    "runtime": "110m",
    "genre": "Fantasy / Comedy / Science Fiction / Romance / Rom-Com",
    "director": "James Orr",
    "cast": "Jim Belushi, Linda Hamilton, Michael Caine, Jon Lovitz, Hart Bochner, Bill McCutcheon",
    "synopsis": "Larry Burrows is unhappy and feels powerless over his life. He believes his entire life could have turned out differently had he not missed that shot in a baseball game when was a kid. One night he meets this mysterious man, who could change his fate by offering him that alternative life he always dreamed of. But as Burrows embarks on this journey of self discovery he realises that even this new life has its problems and drawbacks..",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "Mr. Destiny",
    "categories": [],
    "rated": "PG-13"
  },
  {
    "title": "Mr. Right",
    "tmdbTitle": "Mr. Right",
    "type": "movie",
    "tmdbId": 333385,
    "poster": "https://image.tmdb.org/t/p/w500/aSx5YUCLcSUAR4nt93aeIpZYHF6.jpg",
    "year": "2016",
    "runtime": "95m",
    "genre": "Comedy / Romance / Crime",
    "director": "Paco Cabezas",
    "cast": "Sam Rockwell, Anna Kendrick, Tim Roth, James Ransone, Anson Mount, Michael Eklund",
    "synopsis": "A girl falls for the \"perfect\" guy, who happens to have a very fatal flaw: he's a hitman on the run from the crime cartels who employ him.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Mr. Wonderful",
    "tmdbTitle": "Mr. Wonderful",
    "type": "movie",
    "tmdbId": 31911,
    "poster": "https://image.tmdb.org/t/p/w500/AtUjyMEXPR41JWZzGfHEzgmrrHq.jpg",
    "year": "1993",
    "runtime": "98m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Anthony Minghella",
    "cast": "Matt Dillon, Annabella Sciorra, Mary-Louise Parker, William Hurt, Vincent D'Onofrio, David Barry Gray",
    "synopsis": "Electrician Gus gets the chance to fulfil a childhood dream by buying an old bowling-alley with some of his friends, but first he must find his ex-wife a new husband so he can stop paying alimony.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Mulan",
    "tmdbTitle": "Mulan",
    "type": "movie",
    "tmdbId": 10674,
    "poster": "https://image.tmdb.org/t/p/w500/jAbexAtB0aSfP5Ay4TpWHARyVnG.jpg",
    "year": "1998",
    "runtime": "88m",
    "genre": "Animation / Family / Adventure",
    "director": "Tony Bancroft, Barry Cook",
    "cast": "Ming-Na Wen, Eddie Murphy, BD Wong, Miguel Ferrer, Harvey Fierstein, Freda Foh Shen",
    "synopsis": "When Imperial China calls one man from every family to defend the empire from invading Huns, a young woman disguises herself as a soldier to take her ailing father’s place. Facing ruthless invaders, brutal training, and the risk of execution if discovered, she must decide who she truly is— and what she’s willing to fight for.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Mummy Returns, The",
    "type": "movie",
    "tmdbId": 1734,
    "poster": "https://image.tmdb.org/t/p/w500/kdJsW7hcy1lrj7tdMPycTAQPAiR.jpg",
    "year": "2001",
    "runtime": "130m",
    "genre": "Adventure / Action / Fantasy",
    "director": "Stephen Sommers",
    "cast": "Brendan Fraser, Rachel Weisz, John Hannah, Oded Fehr, Arnold Vosloo, Patricia Velásquez",
    "synopsis": "Rick and Evelyn O’Connell, along with their 8-year-old son Alex, discover the key to the legendary Scorpion King’s might: the fabled Bracelet of Anubis. Unfortunately, a newly resurrected Imhotep has designs on the bracelet as well, and isn’t above kidnapping its new bearer, Alex, to gain control of Anubis’s otherworldly army.",
    "physical": [
      "Blu-ray",
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "The Mummy Returns"
  },
  {
    "title": "Mummy, The",
    "type": "movie",
    "tmdbId": 564,
    "poster": "https://image.tmdb.org/t/p/w500/yhIsVvcUm7QxzLfT6HW2wLf5ajY.jpg",
    "year": "1999",
    "runtime": "124m",
    "genre": "Adventure / Action / Fantasy",
    "director": "Stephen Sommers",
    "cast": "Brendan Fraser, Rachel Weisz, John Hannah, Arnold Vosloo, Patricia Velásquez, Oded Fehr",
    "synopsis": "Dashing legionnaire Rick O'Connell stumbles upon the hidden ruins of Hamunaptra while in the midst of a battle to claim the area in 1920s Egypt. It has been over three thousand years since former High Priest Imhotep suffered a fate worse than death as a punishment for a forbidden love—along with a curse that guarantees eternal doom upon the world if he is ever awoken.",
    "physical": [
      "Blu-ray",
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "The Mummy"
  },
  {
    "title": "Mummy: Tomb of the Dragon Emperor, The",
    "type": "movie",
    "tmdbId": 1735,
    "poster": "https://image.tmdb.org/t/p/w500/A3acM1lX5PNWQa6r5qeMAJOxbnT.jpg",
    "year": "2008",
    "runtime": "112m",
    "genre": "Adventure / Action / Fantasy",
    "director": "Rob Cohen",
    "cast": "Brendan Fraser, Maria Bello, John Hannah, Luke Ford, Isabella Leong Lok-Sze, Jet Li",
    "synopsis": "Archaeologist Rick O'Connell travels to China, pitting him against an emperor from the 2,000-year-old Han dynasty who's returned from the dead to pursue a quest for world domination. This time, O'Connell enlists the help of his wife and son to quash the so-called 'Dragon Emperor' and his abuse of supernatural power.",
    "physical": [
      "Blu-ray",
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "The Mummy: Tomb of the Dragon Emperor"
  },
  {
    "title": "Murder by Numbers",
    "tmdbTitle": "Murder by Numbers",
    "type": "movie",
    "tmdbId": 11892,
    "poster": "https://image.tmdb.org/t/p/w500/plH3TujSUVttiIikToKfwdCorJI.jpg",
    "year": "2002",
    "runtime": "120m",
    "genre": "Crime / Drama / Thriller",
    "director": "Barbet Schroeder",
    "cast": "Sandra Bullock, Ben Chaplin, Ryan Gosling, Michael Pitt, Agnes Bruckner, Chris Penn",
    "synopsis": "Tenacious homicide detective Cassie Mayweather and her still-green partner are working a murder case, attempting to profile two malevolently brilliant young men: cold, calculating killers whose dark secrets might explain their crimes.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Murder on the Orient Express",
    "tmdbTitle": "Murder on the Orient Express",
    "type": "movie",
    "tmdbId": 392044,
    "poster": "https://image.tmdb.org/t/p/w500/7GtdJU6iAg6fjQu3E3zta3bIAQh.jpg",
    "year": "2017",
    "runtime": "114m",
    "genre": "Mystery / Drama / Crime",
    "director": "Kenneth Branagh",
    "cast": "Kenneth Branagh, Tom Bateman, Michelle Pfeiffer, Johnny Depp, Josh Gad, Willem Dafoe",
    "synopsis": "Genius Belgian detective Hercule Poirot investigates the murder of an American tycoon aboard the Orient Express train.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Music and Lyrics",
    "tmdbTitle": "Music and Lyrics",
    "type": "movie",
    "tmdbId": 11172,
    "poster": "https://image.tmdb.org/t/p/w500/1WXVpnovC0EETbqcjVhy3hwIITK.jpg",
    "year": "2007",
    "runtime": "104m",
    "genre": "Comedy / Music / Romance / Rom-Com",
    "director": "Marc Lawrence",
    "cast": "Drew Barrymore, Hugh Grant, Brad Garrett, Haley Bennett, Brooke Tansley, Aasif Mandvi",
    "synopsis": "A washed-up '80s pop star gets a chance at a comeback when reigning pop diva Cora Corman invites him to write & record a duet with her, but there's a problem--Alex hasn't written a song in years; he's never written lyrics and he has to come up with a hit in a matter of days.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Mutiny",
    "tmdbTitle": "Mutiny",
    "type": "movie",
    "tmdbId": 1288445,
    "poster": "https://image.tmdb.org/t/p/w500/pu2VxGlpGwffOx292w18b1tv96j.jpg",
    "year": "2026",
    "runtime": "96m",
    "genre": "Action / Thriller",
    "rated": "R",
    "director": "Jean-François Richet",
    "cast": "Jason Statham, Annabelle Wallis, Roland Møller, Ramon Tikaram, Arnas Fedaravičius, Jason Wong",
    "synopsis": "After witnessing his billionaire boss' murder and being framed for the crime, Cole Reed boards a cargo ship on a one-man crusade to avenge his boss' death only to discover an international conspiracy.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere",
      "Apple"
    ]
  },
  {
    "title": "My Bloody Valentine",
    "type": "movie",
    "tmdbId": 14435,
    "poster": "https://image.tmdb.org/t/p/w500/9biIVOMTdvv4aj4a5HClmrK5EHB.jpg",
    "year": "2009",
    "runtime": "101m",
    "genre": "Horror / Thriller",
    "director": "Patrick Lussier",
    "cast": "Jensen Ackles, Jaime King, Kerr Smith, Betsy Rue, Edi Gathegi, Tom Atkins",
    "synopsis": "Ten years after a Valentine's Day tragedy claimed the lives of five miners, Harry Warden returns for a vengeful massacre among teen sweethearts gearing up for another party.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "My Bloody Valentine"
  },
  {
    "title": "My Cousin Vinny",
    "tmdbTitle": "My Cousin Vinny",
    "type": "movie",
    "tmdbId": 10377,
    "poster": "https://image.tmdb.org/t/p/w500/iwSURa8nS2ujwrU3s1lfxxX7voH.jpg",
    "year": "1992",
    "runtime": "119m",
    "genre": "Comedy / Drama",
    "director": "Jonathan Lynn",
    "cast": "Ralph Macchio, Joe Pesci, Marisa Tomei, Mitchell Whitfield, Fred Gwynne, Lane Smith",
    "synopsis": "Two carefree pals traveling through rural Alabama on their way back to college are mistakenly arrested and charged with murder. Fortunately, one of them has a cousin who's a lawyer - Vincent Gambini, a former auto mechanic from Brooklyn who has just passed his bar exam after his sixth try. When he arrives with his leather-clad girlfriend to try his first case, it's a real shock - for him and the Deep South!",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "My Fair Lady",
    "tmdbTitle": "My Fair Lady",
    "type": "movie",
    "tmdbId": 11113,
    "poster": "https://image.tmdb.org/t/p/w500/bTXVc29lGSNclf94VIZ49W4gGKl.jpg",
    "year": "1964",
    "runtime": "173m",
    "genre": "Comedy / Romance / Music / Rom-Com",
    "rated": "G",
    "director": "George Cukor",
    "cast": "Audrey Hepburn, Rex Harrison, Stanley Holloway, Wilfrid Hyde-White, Gladys Cooper, Jeremy Brett",
    "synopsis": "A snobbish phonetics professor agrees to a wager that he can take a flower girl and make her presentable in high society.",
    "physical": [],
    "digital": [
      "Fandango"
    ]
  },
  {
    "title": "Naked Gun, The",
    "tmdbTitle": "The Naked Gun",
    "type": "movie",
    "tmdbId": 1035259,
    "poster": "https://image.tmdb.org/t/p/w500/rwla9vqzrKVVKVKiOuROTIXGsxj.jpg",
    "year": "2025",
    "runtime": "85m",
    "genre": "Comedy / Crime / Action",
    "director": "Akiva Schaffer",
    "cast": "Liam Neeson, Pamela Anderson, Paul Walter Hauser, Danny Huston, CCH Pounder, Kevin Durand",
    "synopsis": "Only one man has the particular set of skills... to lead Police Squad and save the world: Lt. Frank Drebin Jr. Following in his father's footsteps, he must solve a murder case to prevent Police Squad from closure.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Naked Gun: From the Files of Police Squad!, The",
    "type": "movie",
    "tmdbId": 37136,
    "poster": "https://image.tmdb.org/t/p/w500/zT0mhZqZQJE1gSY5Eg9qcGP4NYo.jpg",
    "year": "1988",
    "runtime": "86m",
    "genre": "Comedy / Crime",
    "director": "David Zucker",
    "cast": "Leslie Nielsen, Priscilla Presley, Ricardo Montalban, George Kennedy, O. J. Simpson, Susan Beaubian",
    "synopsis": "When the bumbling Lieutenant Frank Drebin investigates events following the shooting of his partner, he stumbles upon an attempt to assassinate Queen Elizabeth II.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13",
    "tmdbTitle": "The Naked Gun: From the Files of Police Squad!"
  },
  {
    "title": "National Lampoon's Christmas Vacation",
    "tmdbTitle": "National Lampoon's Christmas Vacation",
    "type": "movie",
    "tmdbId": 5825,
    "poster": "https://image.tmdb.org/t/p/w500/oat42hUw8XzKYUmfy0YLAxYd484.jpg",
    "year": "1989",
    "runtime": "97m",
    "genre": "Comedy",
    "director": "Jeremiah S. Chechik",
    "cast": "Chevy Chase, Beverly D'Angelo, Juliette Lewis, Johnny Galecki, John Randolph, Diane Ladd",
    "synopsis": "It's Christmastime, and the Griswolds are preparing for a family seasonal celebration. But things never run smoothly for Clark, his wife Ellen, and their two kids. Clark's continual bad luck is worsened by his obnoxious family guests, but he manages to keep going, knowing that his Christmas bonus is due soon.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "christmas"
    ],
    "rated": "PG-13"
  },
  {
    "title": "National Lampoon's European Vacation",
    "type": "movie",
    "tmdbId": 11418,
    "poster": "https://image.tmdb.org/t/p/w500/hZL7g1oSDrA0Lx5wcHpEl99MYKi.jpg",
    "year": "1985",
    "runtime": "95m",
    "genre": "Adventure / Comedy",
    "director": "Amy Heckerling",
    "cast": "Chevy Chase, Beverly D'Angelo, Dana Hill, Jason Lively, Victor Lanoux, Eric Idle",
    "synopsis": "The Griswolds win a vacation to Europe on a game show, and so pack their bags for the continent. They do their best to catch the flavor of Europe, but they just don't know how to be be good tourists. Besides, they have trouble taking holidays in countries where they CAN speak the language.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [],
    "rated": "PG-13",
    "tmdbTitle": "National Lampoon's European Vacation"
  },
  {
    "title": "National Lampoon's Loaded Weapon 1",
    "type": "movie",
    "tmdbId": 9644,
    "poster": "https://image.tmdb.org/t/p/w500/moP0nyVWVisqSeH6nMewWyIPV6z.jpg",
    "year": "1993",
    "runtime": "84m",
    "genre": "Comedy / Crime / Action",
    "director": "Gene Quintano",
    "cast": "Emilio Estevez, Samuel L. Jackson, Jon Lovitz, Tim Curry, Kathy Ireland, Frank McRae",
    "synopsis": "An LA detective is murdered because she has microfilm with the recipe to make cocaine cookies. Two cops partner to find and stop the fiends before they can dope the nation by distributing their wares via the 'Wilderness Girls' cookie drive.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "National Lampoon's Loaded Weapon 1",
    "rated": "PG-13"
  },
  {
    "title": "National Lampoon's Vacation",
    "type": "movie",
    "tmdbId": 11153,
    "poster": "https://image.tmdb.org/t/p/w500/q3DvoqY06yZnRp9faH6uge7n7VP.jpg",
    "year": "1983",
    "runtime": "99m",
    "genre": "Comedy / Adventure",
    "director": "Harold Ramis",
    "cast": "Chevy Chase, Beverly D'Angelo, Anthony Michael Hall, Imogene Coca, Randy Quaid, Dana Barron",
    "synopsis": "Clark Griswold is on a quest to take his family to the Walley World theme park for a vacation, but things don't go exactly as planned.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "National Lampoon's Vacation"
  },
  {
    "title": "National Lampoon's Van Wilder",
    "type": "movie",
    "tmdbId": 11452,
    "poster": "https://image.tmdb.org/t/p/w500/4IvM4qnzlo62oLmS54FtyRt54ze.jpg",
    "year": "2002",
    "runtime": "92m",
    "genre": "Comedy / Romance",
    "director": "Walt Becker",
    "cast": "Ryan Reynolds, Tara Reid, Tim Matheson, Kal Penn, Teck Holmes, Daniel Cosgrove",
    "synopsis": "Van Wilder has been attending college for far too many years and is scared to graduate, but Van’s father eventually realizes what is going on. When he stops paying his son's tuition fees, Van must come up with the money if he wants to stay in college, so he and his friends come up with a great fund-raising idea – throwing parties. However, when the college magazine finds out and reporter Gwen is sent to do a story on Van Wilder, things get a little complicated.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "National Lampoon's Van Wilder"
  },
  {
    "title": "National Lampoon's Vegas Vacation",
    "tmdbTitle": "Vegas Vacation",
    "type": "movie",
    "tmdbId": 11419,
    "poster": "https://image.tmdb.org/t/p/w500/jUOreo2AWDnPuRJsUp6T1i66tUe.jpg",
    "year": "1997",
    "runtime": "93m",
    "genre": "Comedy",
    "director": "Stephen Kessler",
    "cast": "Chevy Chase, Beverly D'Angelo, Randy Quaid, Ethan Embry, Marisol Nichols, Miriam Flynn",
    "synopsis": "The Griswold family hits the road again for a typically ill-fated vacation, this time to the glitzy mecca of slots and showgirls—Las Vegas.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG"
  },
  {
    "title": "National Treasure",
    "type": "movie",
    "tmdbId": 2059,
    "poster": "https://image.tmdb.org/t/p/w500/pxL6E4GBOPUG6CdkO9cUQN5VMwI.jpg",
    "year": "2004",
    "runtime": "131m",
    "genre": "Adventure / Action / Mystery",
    "director": "Jon Turteltaub",
    "cast": "Nicolas Cage, Diane Kruger, Justin Bartha, Sean Bean, Jon Voight, Harvey Keitel",
    "synopsis": "Modern treasure hunters, led by archaeologist Ben Gates, search for a chest of riches rumored to have been stashed away by George Washington, Thomas Jefferson and Benjamin Franklin during the Revolutionary War. The chest's whereabouts may lie in secret clues embedded in the Constitution and the Declaration of Independence, and Gates is in a race to find the gold before his enemies do.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG",
    "tmdbTitle": "National Treasure"
  },
  {
    "title": "National Treasure: Book of Secrets",
    "type": "movie",
    "tmdbId": 6637,
    "poster": "https://image.tmdb.org/t/p/w500/xxoIBbvmTj1ZttzV439jAvoovTw.jpg",
    "year": "2007",
    "runtime": "124m",
    "genre": "Action / Adventure / Mystery",
    "director": "Jon Turteltaub",
    "cast": "Nicolas Cage, Diane Kruger, Justin Bartha, Ed Harris, Jon Voight, Helen Mirren",
    "synopsis": "Benjamin Franklin Gates and Abigail Chase re-team with Riley Poole and, now armed with a stack of long-lost pages from John Wilkes Booth's diary, Ben must follow a clue left there to prove his ancestor's innocence in the assassination of Abraham Lincoln.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG",
    "tmdbTitle": "National Treasure: Book of Secrets"
  },
  {
    "title": "Natural, The",
    "type": "movie",
    "tmdbId": 11393,
    "poster": "https://image.tmdb.org/t/p/w500/fwn1gYeOkS1XHKVFdNorKSIpix8.jpg",
    "year": "1984",
    "runtime": "137m",
    "genre": "Drama",
    "director": "Barry Levinson",
    "cast": "Robert Redford, Robert Duvall, Glenn Close, Kim Basinger, Wilford Brimley, Barbara Hershey",
    "synopsis": "An unknown middle-aged batter named Roy Hobbs with a mysterious past appears out of nowhere to take a losing 1930s baseball team to the top of the league.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "baseball"
    ],
    "tmdbTitle": "The Natural",
    "rated": "PG"
  },
  {
    "title": "Negotiator, The",
    "tmdbTitle": "The Negotiator",
    "type": "movie",
    "tmdbId": 9631,
    "poster": "https://image.tmdb.org/t/p/w500/dUMHEymATOGbs2K3E4dmNSVBgFQ.jpg",
    "year": "1998",
    "runtime": "140m",
    "genre": "Action / Crime / Drama / Thriller",
    "director": "F. Gary Gray",
    "cast": "Samuel L. Jackson, Kevin Spacey, David Morse, Ron Rifkin, John Spencer, J.T. Walsh",
    "synopsis": "The police try to arrest expert hostage negotiator Danny Roman, who insists he's being framed for his partner's murder in what he believes is an elaborate conspiracy. Thinking there's evidence in the Internal Affairs offices that might clear him, he takes everyone in the office hostage and demands that another well-known negotiator be brought in to handle the situation and secretly investigate the conspiracy.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Nerve",
    "tmdbTitle": "Nerve",
    "type": "movie",
    "tmdbId": 328387,
    "poster": "https://image.tmdb.org/t/p/w500/qmSpHC0CSNyNll9WhlwWYuwoQ28.jpg",
    "year": "2016",
    "runtime": "96m",
    "genre": "Mystery / Adventure / Crime",
    "director": "Henry Joost, Ariel Schulman",
    "cast": "Emma Roberts, Dave Franco, Emily Meade, Miles Heizer, Juliette Lewis, Kimiko Glenn",
    "synopsis": "Industrious high school senior Vee Delmonico has had it with living life on the sidelines. When pressured by friends to join the popular online game Nerve, Vee decides to sign up for just one dare in what seems like harmless fun. But as she finds herself caught up in the thrill of the adrenaline-fueled competition partnered with a mysterious stranger, the game begins to take a sinister turn with increasingly dangerous acts, leading her into a high stakes finale that will determine her entire future.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Never Been Kissed",
    "tmdbTitle": "Never Been Kissed",
    "type": "movie",
    "tmdbId": 11355,
    "poster": "https://image.tmdb.org/t/p/w500/6BngDhDNfbBjhVFWDT2yMve32vi.jpg",
    "year": "1999",
    "runtime": "107m",
    "genre": "Rom-Com / Romance / Comedy / Drama",
    "director": "Raja Gosnell",
    "cast": "Drew Barrymore, David Arquette, Molly Shannon, Michael Vartan, Jessica Alba, John C. Reilly",
    "synopsis": "Josie Geller, a baby-faced junior copywriter at the Chicago Sun-Times, must pose as a student at her former high school to research contemporary teenage culture. With the help of her brother, Rob, Josie infiltrates the inner circle of the most popular clique on campus. But she hits a major snag in her investigation -- not to mention her own failed love life -- when she falls for her dreamy English teacher, Sam Coulson.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Next Karate Kid, The",
    "tmdbTitle": "The Next Karate Kid",
    "type": "movie",
    "tmdbId": 11231,
    "poster": "https://image.tmdb.org/t/p/w500/wI3gCi9w1cuUJCiwhviAy46we9Q.jpg",
    "year": "1994",
    "runtime": "107m",
    "genre": "Action / Drama / Family / Adventure",
    "director": "Christopher Cain",
    "cast": "Pat Morita, Hilary Swank, Michael Ironside, Constance Towers, Chris Conrad, Arsenio Trinidad",
    "synopsis": "Mr. Miyagi decides to take Julie, a troubled teenager, under his wing after he learns that she blames herself for her parents' demise and struggles to adjust with her grandmother and fellow pupils.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG"
  },
  {
    "title": "Nice Guys, The",
    "tmdbTitle": "The Nice Guys",
    "type": "movie",
    "tmdbId": 290250,
    "poster": "https://image.tmdb.org/t/p/w500/clq4So9spa9cXk3MZy2iMdqkxP2.jpg",
    "year": "2016",
    "runtime": "116m",
    "genre": "Comedy / Crime / Action",
    "director": "Shane Black",
    "cast": "Russell Crowe, Ryan Gosling, Angourie Rice, Matt Bomer, Margaret Qualley, Yaya DaCosta",
    "synopsis": "A private eye investigates the apparent suicide of a fading porn star in 1970s Los Angeles and uncovers a conspiracy.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Night Before, The",
    "type": "movie",
    "tmdbId": 296100,
    "poster": "https://image.tmdb.org/t/p/w500/rfeNBaiMBg0UQsBQFv1qsjTjZWn.jpg",
    "year": "2015",
    "runtime": "101m",
    "genre": "Comedy / Adventure / Fantasy",
    "director": "Jonathan Levine",
    "cast": "Joseph Gordon-Levitt, Seth Rogen, Anthony Mackie, Lizzy Caplan, Jillian Bell, Mindy Kaling",
    "synopsis": "In New York City for their annual tradition of Christmas Eve debauchery, three lifelong best friends set out to find the Holy Grail of Christmas parties since their yearly reunion might be coming to an end.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "christmas"
    ],
    "tmdbTitle": "The Night Before",
    "rated": "R"
  },
  {
    "title": "Ninja",
    "type": "movie",
    "tmdbId": 25602,
    "poster": "https://image.tmdb.org/t/p/w500/tKjH1IQVeUmHOlxZinQdjFHkFVG.jpg",
    "year": "2009",
    "runtime": "83m",
    "genre": "Action / Crime / Drama / Thriller",
    "director": "Isaac Florentine",
    "cast": "Scott Adkins, Tsuyoshi Ihara, Mika Hijii, Todd Jensen, Garrick Hagon, Togo Igawa",
    "synopsis": "A westerner named Casey, studying Ninjutsu in Japan, is asked by the Sensei to return to New York to protect the legendary Yoroi Bitsu, an armored chest that contains the weapons of the last Koga Ninja.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Ninja"
  },
  {
    "title": "Ninja Assassin",
    "type": "movie",
    "tmdbId": 22832,
    "poster": "https://image.tmdb.org/t/p/w500/ipJ4mgqse6uoTRsDyU3TXmva1rt.jpg",
    "year": "2009",
    "runtime": "99m",
    "genre": "Action / Adventure / Thriller",
    "director": "James McTeigue",
    "cast": "Rain, Naomie Harris, Ben Miles, Rick Yune, Sho Kosugi, Randall Duk Kim",
    "synopsis": "Ninja Assassin follows Raizo, one of the deadliest assassins in the world. Taken from the streets as a child, he was transformed into a trained killer by the Ozunu Clan, a secret society whose very existence is considered a myth. But haunted by the merciless execution of his friend by the Clan, Raizo breaks free from them and vanishes. Now he waits, preparing to exact his revenge.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Ninja Assassin"
  },
  {
    "title": "No Hard Feelings",
    "tmdbTitle": "No Hard Feelings",
    "type": "movie",
    "tmdbId": 884605,
    "poster": "https://image.tmdb.org/t/p/w500/gD72DhJ7NbfxvtxGiAzLaa0xaoj.jpg",
    "year": "2023",
    "runtime": "103m",
    "genre": "Rom-Com / Comedy / Romance",
    "director": "Gene Stupnitsky",
    "cast": "Jennifer Lawrence, Andrew Barth Feldman, Laura Benanti, Natalie Morales, Matthew Broderick, Scott MacArthur",
    "synopsis": "On the brink of losing her childhood home, Maddie discovers an intriguing job listing: wealthy helicopter parents looking for someone to “date” their introverted 19-year-old son, Percy, before he leaves for college. To her surprise, Maddie soon discovers the awkward Percy is no sure thing.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "No Strings Attached",
    "tmdbTitle": "No Strings Attached",
    "type": "movie",
    "tmdbId": 41630,
    "poster": "https://image.tmdb.org/t/p/w500/9C09L1U9S13J4Ut029Qhu0oLcTQ.jpg",
    "year": "2011",
    "runtime": "107m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Ivan Reitman",
    "cast": "Natalie Portman, Ashton Kutcher, Kevin Kline, Cary Elwes, Greta Gerwig, Lake Bell",
    "synopsis": "Emma is a busy doctor who sets up a seemingly perfect arrangement when she offers her best friend Adam a relationship with one rule: No strings attached. But when a fling becomes a thing, can sex friends stay best friends?",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Notting Hill",
    "type": "movie",
    "tmdbId": 509,
    "poster": "https://image.tmdb.org/t/p/w500/hHRIf2XHeQMbyRb3HUx19SF5Ujw.jpg",
    "year": "1999",
    "runtime": "124m",
    "genre": "Romance / Comedy / Rom-Com",
    "director": "Roger Michell",
    "cast": "Julia Roberts, Hugh Grant, Gina McKee, Tim McInnerny, Rhys Ifans, Emma Chambers",
    "synopsis": "London bookstore owner William Thacker's quiet life turns upside down when a chance encounter with famous actress Anna Scott sparks an unlikely romance challenged by their vastly different worlds.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "Notting Hill"
  },
  {
    "title": "Now You See Me",
    "tmdbTitle": "Now You See Me",
    "type": "movie",
    "tmdbId": 75656,
    "poster": "https://image.tmdb.org/t/p/w500/tWsNYbrqy1p1w6K9zRk0mSchztT.jpg",
    "year": "2013",
    "runtime": "116m",
    "genre": "Thriller / Crime",
    "director": "Louis Leterrier",
    "cast": "Jesse Eisenberg, Woody Harrelson, Isla Fisher, Dave Franco, Mark Ruffalo, Mélanie Laurent",
    "synopsis": "An FBI agent and an Interpol detective track a team of illusionists who pull off bank heists during their performances and reward their audiences with the money.",
    "physical": [
      "Blu-ray + DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Now You See Me 2",
    "tmdbTitle": "Now You See Me 2",
    "type": "movie",
    "tmdbId": 291805,
    "poster": "https://image.tmdb.org/t/p/w500/A81kDB6a1K86YLlcOtZB27jriJh.jpg",
    "year": "2016",
    "runtime": "129m",
    "genre": "Crime / Thriller",
    "director": "Jon M. Chu",
    "cast": "Jesse Eisenberg, Mark Ruffalo, Woody Harrelson, Dave Franco, Daniel Radcliffe, Lizzy Caplan",
    "synopsis": "One year after outwitting the FBI and winning the public’s adulation with their mind-bending spectacles, the Four Horsemen resurface only to find themselves face to face with a new enemy who enlists them to pull off their most dangerous heist yet.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Now You See Me, Now You Don't",
    "tmdbTitle": "Now You See Me: Now You Don't",
    "type": "movie",
    "tmdbId": 425274,
    "poster": "https://image.tmdb.org/t/p/w500/oD3Eey4e4Z259XLm3eD3WGcoJAh.jpg",
    "year": "2025",
    "runtime": "112m",
    "genre": "Crime / Thriller",
    "director": "Ruben Fleischer",
    "cast": "Jesse Eisenberg, Dominic Sessa, Ariana Greenblatt, Justice Smith, Rosamund Pike, Woody Harrelson",
    "synopsis": "The original Four Horsemen reunite with a new generation of illusionists to take on powerful diamond heiress Veronika Vanderberg, who leads a criminal empire built on money laundering and trafficking. The new and old magicians must overcome their differences to work together on their most ambitious heist yet.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Number 23, The",
    "type": "movie",
    "tmdbId": 3594,
    "poster": "https://image.tmdb.org/t/p/w500/iPJwdvgX3I5dEw9QhDOG3hxUvMp.jpg",
    "year": "2007",
    "runtime": "97m",
    "genre": "Thriller / Mystery / Crime / Drama",
    "director": "Joel Schumacher",
    "cast": "Jim Carrey, Virginia Madsen, Logan Lerman, Danny Huston, Lynn Collins, Rhona Mitra",
    "synopsis": "Animal control officer Walter Sparrow becomes obsessed with a novel that he believes was written about him, as more and more similarities between himself and his literary alter ego seem to arise.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "The Number 23"
  },
  {
    "title": "O",
    "type": "movie",
    "tmdbId": 11065,
    "poster": "https://image.tmdb.org/t/p/w500/6zcnbgNm4Es96sfsgoUavqbAed9.jpg",
    "year": "2001",
    "runtime": "95m",
    "genre": "Drama / Romance / Thriller",
    "director": "Tim Blake Nelson",
    "cast": "Mekhi Phifer, Martin Sheen, Josh Hartnett, Andrew Keegan, Julia Stiles, Rain Phoenix",
    "synopsis": "Even though he's the only black student at the elite Palmetto Grove Academy, star basketball player Odin James has the adoration of all, including the team's coach and the Dean's beautiful daughter Desi. Odin's troubled friend Hugo, the coach's son, deeply resentful of his father's preference of Odin on and off the court, plots a diabolical scheme to sow the seed of mistrust between O and Desi, setting in motion a disturbing chain of events which erupts into a firestorm of breathtaking intensity.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "O"
  },
  {
    "title": "Object of My Affection, The",
    "type": "movie",
    "tmdbId": 17127,
    "poster": "https://image.tmdb.org/t/p/w500/2mA6QEdzhsftNIFV11SGsQLJvJR.jpg",
    "year": "1998",
    "runtime": "111m",
    "genre": "Drama / Romance",
    "director": "Nicholas Hytner",
    "cast": "Jennifer Aniston, Paul Rudd, Alan Alda, Nigel Hawthorne, John Pankow, Tim Daly",
    "synopsis": "A pregnant New York social worker begins to develop romantic feelings for her gay best friend, and decides she'd rather raise her child with him, much to the dismay of her overbearing boyfriend.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "The Object of My Affection",
    "rated": "R"
  },
  {
    "title": "Ocean's 8",
    "tmdbTitle": "Ocean's Eight",
    "type": "movie",
    "tmdbId": 402900,
    "poster": "https://image.tmdb.org/t/p/w500/MvYpKlpFukTivnlBhizGbkAe3v.jpg",
    "year": "2018",
    "runtime": "111m",
    "genre": "Crime / Comedy / Action",
    "director": "Gary Ross",
    "cast": "Sandra Bullock, Cate Blanchett, Anne Hathaway, Mindy Kaling, Sarah Paulson, Awkwafina",
    "synopsis": "Debbie Ocean, a criminal mastermind, gathers a crew of female thieves to pull off the heist of the century at New York's annual Met Gala.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Ocean's Eleven",
    "tmdbTitle": "Ocean's Eleven",
    "type": "movie",
    "tmdbId": 161,
    "poster": "https://image.tmdb.org/t/p/w500/hQQCdZrsHtZyR6NbKH2YyCqd2fR.jpg",
    "year": "2001",
    "runtime": "116m",
    "genre": "Thriller / Crime",
    "director": "Steven Soderbergh",
    "cast": "George Clooney, Brad Pitt, Andy Garcia, Matt Damon, Julia Roberts, Casey Affleck",
    "synopsis": "Less than 24 hours into his parole, charismatic thief Danny Ocean is already rolling out his next plan: In one night, Danny's hand-picked crew of specialists will attempt to steal more than $150 million from three Las Vegas casinos. But to score the cash, Danny risks his chances of reconciling with ex-wife, Tess.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere",
      "Prime"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Ocean's Thirteen",
    "tmdbTitle": "Ocean's Thirteen",
    "type": "movie",
    "tmdbId": 298,
    "poster": "https://image.tmdb.org/t/p/w500/pBsZs4zYUiUTemqbikTZ76iQRaU.jpg",
    "year": "2007",
    "runtime": "122m",
    "genre": "Crime / Thriller",
    "director": "Steven Soderbergh",
    "cast": "George Clooney, Brad Pitt, Al Pacino, Matt Damon, Don Cheadle, Bernie Mac",
    "synopsis": "Danny Ocean's team of criminals are back and composing a plan more personal than ever. When ruthless casino owner Willy Bank doublecrosses Reuben Tishkoff, causing a heart attack, Danny Ocean vows that he and his team will do anything to bring down Willy Bank along with everything he's got. Even if it means asking for help from an enemy.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Ocean's Twelve",
    "tmdbTitle": "Ocean's Twelve",
    "type": "movie",
    "tmdbId": 163,
    "poster": "https://image.tmdb.org/t/p/w500/pE5anFf7nf6ah7V3VRezQ1KSovi.jpg",
    "year": "2004",
    "runtime": "125m",
    "genre": "Thriller / Crime",
    "director": "Steven Soderbergh",
    "cast": "George Clooney, Julia Roberts, Brad Pitt, Matt Damon, Catherine Zeta-Jones, Andy Garcia",
    "synopsis": "Despite pulling off one of the biggest heists in Las Vegas history and splitting the $160 million take, each of the infamous Ocean's crew have tried to go straight, lay low and live a legit life... but that's proven to be a challenge. Casino owner Terry Benedict demands that Danny Ocean return the money, plus millions more in interest. Unable to come up the cash, the crew is forced to come together to pull off another series of heists, this time in Rome, Paris, and Amsterdam – but a Europol agent is hot on their heels.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Office - Season 1, The",
    "tmdbTitle": "The Office",
    "type": "tv",
    "tmdbId": 2316,
    "poster": "https://image.tmdb.org/t/p/w500/7DJKHzAi83BmQrWLrYYOqcoKfhR.jpg",
    "year": "2005",
    "runtime": "",
    "genre": "Comedy",
    "director": "Greg Daniels",
    "cast": "Rainn Wilson, John Krasinski, Jenna Fischer, Ed Helms",
    "synopsis": "The everyday lives of office employees in the Scranton, Pennsylvania branch of the fictional Dunder Mifflin Paper Company.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "season": 1,
    "rated": "TV-14"
  },
  {
    "title": "Office - Season 2, The",
    "tmdbTitle": "The Office",
    "type": "tv",
    "tmdbId": 2316,
    "season": 2,
    "poster": "https://image.tmdb.org/t/p/w500/sAd3RhOjhTuaIBpyiI1QmB0YUq8.jpg",
    "year": "2005",
    "runtime": "",
    "genre": "Comedy",
    "director": "Greg Daniels",
    "cast": "Rainn Wilson, John Krasinski, Jenna Fischer, Ed Helms",
    "synopsis": "Beginning with \"The Dundies\", the second season further developed into the plot of the fear of company downsizing, along with the introduction of new characters and developing some of the minor ones—especially that of Dwight Schrute. Michael Scott soon starts a relationship with his boss Jan Levenson and, Pam Beesley and Jim Halpert’s relationship become one of the focal points of the season. Their compatibility becomes more obvious as Jim’s feelings for Pam continue to grow, while she struggles with her relationship with the warehouse worker Roy Anderson.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Office - Season 3, The",
    "tmdbTitle": "The Office",
    "type": "tv",
    "tmdbId": 2316,
    "season": 3,
    "poster": "https://image.tmdb.org/t/p/w500/1SR5ZR0KNHTRvAzFayaKbhKAFSu.jpg",
    "year": "2006",
    "runtime": "",
    "genre": "Comedy",
    "director": "Greg Daniels",
    "cast": "Rainn Wilson, John Krasinski, Jenna Fischer, Ed Helms",
    "synopsis": "The season marked the move of main character Jim Halpert from Scranton to Stamford, and also introduced Rashida Jones as Karen Filippelli, and Ed Helms as Andy Bernard—both members of Dunder Mifflin Stamford—as recurring characters. The main plot for the early episodes of the season deals with a recurring problem in seasons one and two—the problem of company downsizing—while in the last half of the season, inter-office relationships also became a major plot point.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Office - Season 4, The",
    "tmdbTitle": "The Office",
    "type": "tv",
    "tmdbId": 2316,
    "season": 4,
    "poster": "https://image.tmdb.org/t/p/w500/zunFI6wdYJQRHnfXnziArUTs2e2.jpg",
    "year": "2007",
    "runtime": "",
    "genre": "Comedy",
    "director": "Greg Daniels",
    "cast": "Rainn Wilson, John Krasinski, Jenna Fischer, Ed Helms",
    "synopsis": "Season four marked the departure of Karen Filippelli as a regular character, although she appeared for a few seconds in the first episode, \"Fun Run\" and in the sixth episode, \"Branch Wars\", as the regional manager of the Utica branch. Relationships again emerged as the main theme of the season, with Jim Halpert and Pam Beesley's rising, and Michael Scott and Jan Levinson's, as well as Dwight Schrute and Angela Martin's declining. Technology was another prevalent theme as the office staff struggled with initiatives introduced by Ryan Howard to modernize the company.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Office Christmas Party",
    "tmdbTitle": "Office Christmas Party",
    "type": "movie",
    "tmdbId": 384682,
    "poster": "https://image.tmdb.org/t/p/w500/7r3w3cPTbNEIr1imb8zXyeIJCJe.jpg",
    "year": "2016",
    "runtime": "105m",
    "genre": "Comedy",
    "director": "Will Speck, Josh Gordon",
    "cast": "Jason Bateman, Jennifer Aniston, T.J. Miller, Kate McKinnon, Jillian Bell, Vanessa Bayer",
    "synopsis": "When Carol Vanstone, CEO of the technology company Zenotek, expresses her intention to close the Chicago branch, run by her brother Clay, he and his co-workers organize a Christmas party in an effort to impress a potential client and save their jobs. But the party gets out of control…",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "categories": [
      "christmas"
    ],
    "rated": "R"
  },
  {
    "title": "Office Space",
    "tmdbTitle": "Office Space",
    "type": "movie",
    "tmdbId": 1542,
    "poster": "https://image.tmdb.org/t/p/w500/iEmTwOkUaLziMQCUZii5wPQBIAO.jpg",
    "year": "1999",
    "runtime": "90m",
    "genre": "Comedy",
    "director": "Mike Judge",
    "cast": "Ron Livingston, Jennifer Aniston, David Herman, Ajay Naidu, Diedrich Bader, Stephen Root",
    "synopsis": "A depressed white-collar worker tries hypnotherapy, only to find himself in a perpetual state of devil-may-care bliss that prompts him to start living by his own rules, and hatch a hapless attempt to embezzle money from his soul-killing employers.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Oliver & Company",
    "tmdbTitle": "Oliver & Company",
    "type": "movie",
    "tmdbId": 12233,
    "poster": "https://image.tmdb.org/t/p/w500/dgaSqUHjm4CLOdiiJJJstVdreEe.jpg",
    "year": "1988",
    "runtime": "74m",
    "genre": "Animation / Comedy / Family",
    "director": "George Scribner",
    "cast": "Joey Lawrence, Billy Joel, Cheech Marin, Richard Mulligan, Roscoe Lee Browne, Sheryl Lee Ralph",
    "synopsis": "Putting its own 'twist' on the story of Oliver Twist, the orange runt of a litter of kittens must fight for survival on the rough streets on New York City, finding unlikely friends in the dogs owned by a down-on-his luck man named Fagin. Soon, Oliver and his new band of comrades must fight for survival when Fagin is unable to pay his debts.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Olympus Has Fallen",
    "tmdbTitle": "Olympus Has Fallen",
    "type": "movie",
    "tmdbId": 117263,
    "poster": "https://image.tmdb.org/t/p/w500/u3GTFGwesNBNd0t1hiLaEk1iqZU.jpg",
    "year": "2013",
    "runtime": "120m",
    "genre": "Action / Thriller",
    "rated": "R",
    "director": "Antoine Fuqua",
    "cast": "Gerard Butler, Aaron Eckhart, Finley Jacobsen, Dylan McDermott, Rick Yune, Morgan Freeman",
    "synopsis": "When the White House (Secret Service Code: \"Olympus\") is captured by a terrorist mastermind and the President is kidnapped, disgraced former Presidential guard Mike Banning finds himself trapped within the building. As the national security team scrambles to respond, they are forced to rely on Banning's inside knowledge to help retake the White House, save the President and avert an even bigger disaster.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Open Season",
    "tmdbTitle": "Open Season: Call of Nature",
    "type": "tv",
    "tmdbId": 231821,
    "poster": "https://image.tmdb.org/t/p/w500/6hgNirgp2PGUxw0sbxirocnJKGY.jpg",
    "year": "2023",
    "runtime": "11m",
    "genre": "Animation / Kids / Comedy / Sci-Fi & Fantasy",
    "director": "Jennie Stacey, Kent Redeker",
    "cast": "Jonathan Langdon, Joshua Graham, Jonathan Sconza, Josette Jorge, Trevor White, Annick Obonsawin",
    "synopsis": "Follow best friends Boog, a lovable, risk-averse grizzly bear, and Elliot, a fast-talking, \"act-first, think-later\" deer. When the pair discover an abandoned summer camp in the middle of nowhere, they embark on a brave and hilarious adventure to create a new place to live where animals get to embrace their inner wild!",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "TV-PG"
  },
  {
    "title": "Open Season 2",
    "tmdbTitle": "Open Season 2",
    "type": "movie",
    "tmdbId": 13690,
    "poster": "https://image.tmdb.org/t/p/w500/lM4bahouPblYcfngZtnNSkaWxCU.jpg",
    "year": "2008",
    "runtime": "76m",
    "genre": "Adventure / Animation / Comedy / Family / TV Movie",
    "director": "Matthew O'Callaghan",
    "cast": "Joel McHale, Mike Epps, Cody Cameron, Georgia Engel, Jane Krakowski, Billy Connolly",
    "synopsis": "After falling head over hooves in love with Giselle, Elliot's road to the altar takes a slight detour when Mr. Weenie is kidnapped by a group of pampered pets determined to return him to his owners.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "PG"
  },
  {
    "title": "Operation Fortune: Ruse de Guerre",
    "tmdbTitle": "Operation Fortune: Ruse de Guerre",
    "type": "movie",
    "tmdbId": 739405,
    "poster": "https://image.tmdb.org/t/p/w500/uo7vWfQUlVwueYTDRicXOJa8Oow.jpg",
    "year": "2023",
    "runtime": "114m",
    "genre": "Action / Comedy / Thriller / Adventure",
    "director": "Guy Ritchie",
    "cast": "Jason Statham, Aubrey Plaza, Cary Elwes, Hugh Grant, Josh Hartnett, Bugzy Malone",
    "synopsis": "Special agent Orson Fortune and his team of operatives recruit one of Hollywood's biggest movie stars to help them on an undercover mission when the sale of a deadly new weapons technology threatens to disrupt the world order.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [],
    "rated": "R"
  },
  {
    "title": "Operation Petticoat",
    "tmdbTitle": "Operation Petticoat",
    "type": "movie",
    "tmdbId": 9660,
    "poster": "https://image.tmdb.org/t/p/w500/pIsm8JvpFZidVxKexv5UgoCjwpZ.jpg",
    "year": "1959",
    "runtime": "124m",
    "genre": "Rom-Com / Comedy / War / Romance",
    "director": "Blake Edwards",
    "cast": "Cary Grant, Tony Curtis, Joan O'Brien, Dina Merrill, Gene Evans, Dick Sargent",
    "synopsis": "A World War II submarine commander finds himself stuck with a damaged sub, a con-man executive officer, and a group of army nurses.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "rated": "PG"
  },
  {
    "title": "Opportunity Knocks",
    "tmdbTitle": "Opportunity Knocks",
    "type": "movie",
    "tmdbId": 24073,
    "poster": "https://image.tmdb.org/t/p/w500/2X2uPNrUAtHDC007SYFuGeOkwgP.jpg",
    "year": "1990",
    "runtime": "103m",
    "genre": "Comedy",
    "director": "Donald Petrie",
    "cast": "Dana Carvey, James Tolkan, Robert Loggia, Todd Graff, Julia Campbell, Milo O'Shea",
    "synopsis": "Eddie and Lou are a couple of two-bit con men on the lam from a loan shark. They hide out in someone's house and they hear on the answering machine that (A) the owner of the house is out of the country for a month or two and (B) the housesitter supposed to watch the house for the absent owner won't be able to watch the house due to a new job in another part of the country. This provides for a pretty nifty arrangement for Eddie and Lou...until the relatives of the house owner drop by to visit. Eddie quickly adopts the guise of the person supposedly housesitting for the owner, and the shenanigans start from there.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Other Guys, The",
    "tmdbTitle": "The Other Guys",
    "type": "movie",
    "tmdbId": 27581,
    "poster": "https://image.tmdb.org/t/p/w500/wNEHNqo3MgHmj3BUiPSqqq5czcm.jpg",
    "year": "2010",
    "runtime": "107m",
    "genre": "Comedy / Action / Crime",
    "director": "Adam McKay",
    "cast": "Will Ferrell, Mark Wahlberg, Eva Mendes, Michael Keaton, Steve Coogan, Ray Stevenson",
    "synopsis": "Unlike their heroic counterparts on the force, desk-bound NYPD detectives Gamble and Hoitz garner no headlines as they work day to day. When a seemingly minor case turns out to be a big deal, the two cops get the opportunity to finally prove to their comrades that they have the right stuff.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Our Idiot Brother",
    "type": "movie",
    "tmdbId": 59968,
    "poster": "https://image.tmdb.org/t/p/w500/2HahJCcUEduvMUTQhsqRwutpFw1.jpg",
    "year": "2011",
    "runtime": "90m",
    "genre": "Comedy / Drama",
    "director": "Jesse Peretz",
    "cast": "Paul Rudd, Elizabeth Banks, Zooey Deschanel, Emily Mortimer, Steve Coogan, Rashida Jones",
    "synopsis": "Everybody has one—the sibling who is always just a little bit behind the curve when it comes to getting his life together. For sisters Liz, Miranda and Natalie, that person is their perennially upbeat brother, Ned. But as each of their lives begins to unravel, Ned's family comes to realise that Ned isn't such an idiot after all.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "Our Idiot Brother",
    "rated": "R"
  },
  {
    "title": "Out of Sight",
    "tmdbTitle": "Out of Sight",
    "type": "movie",
    "tmdbId": 1389,
    "poster": "https://image.tmdb.org/t/p/w500/v49q7AMR3pB4M762woWB1NYMCLF.jpg",
    "year": "1998",
    "runtime": "123m",
    "genre": "Romance / Comedy / Crime",
    "director": "Steven Soderbergh",
    "cast": "George Clooney, Jennifer Lopez, Ving Rhames, Don Cheadle, Steve Zahn, Dennis Farina",
    "synopsis": "Meet Jack Foley, a smooth criminal who bends the law and is determined to make one last heist. Karen Sisco is a federal marshal who chooses all the right moves … and all the wrong guys. Now they're willing to risk it all to find out if there's more between them than just the law.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Overboard",
    "tmdbTitle": "Overboard",
    "type": "movie",
    "tmdbId": 10780,
    "poster": "https://image.tmdb.org/t/p/w500/v9MVFgUTvNRXmm2WWOzST6UXb5x.jpg",
    "year": "1987",
    "runtime": "112m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Garry Marshall",
    "cast": "Goldie Hawn, Kurt Russell, Edward Herrmann, Mike Hagerty, Katherine Helmond, Roddy McDowall",
    "synopsis": "Heiress Joanna Stayton hires carpenter Dean Proffitt to build a closet on her yacht—and refuses to pay him for the project when it's done. But after Joanna accidentally falls overboard and loses her memory, Dean sees an opportunity to get even.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG"
  },
  {
    "title": "Pan",
    "type": "movie",
    "tmdbId": 266647,
    "poster": "https://image.tmdb.org/t/p/w500/w8i0mZR7MEL7c3bXSsuYg7VJsew.jpg",
    "year": "2015",
    "runtime": "111m",
    "genre": "Fantasy / Adventure / Family / Action",
    "director": "Joe Wright",
    "cast": "Levi Miller, Garrett Hedlund, Hugh Jackman, Rooney Mara, Adeel Akhtar, Nonso Anozie",
    "synopsis": "Living a bleak existence at a London orphanage, 12-year-old Peter finds himself whisked away to the fantastical world of Neverland. Adventure awaits as he meets new friend James Hook and the warrior Tiger Lily. They must band together to save Neverland from the ruthless pirate Blackbeard. Along the way, the rebellious and mischievous boy discovers his true destiny, becoming the hero forever known as Peter Pan.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG",
    "tmdbTitle": "Pan"
  },
  {
    "title": "Paris When It Sizzles",
    "tmdbTitle": "Paris When It Sizzles",
    "type": "movie",
    "tmdbId": 22829,
    "poster": "https://image.tmdb.org/t/p/w500/aojHngnnK0kTYjvCwtlfAj8xf4B.jpg",
    "year": "1964",
    "runtime": "110m",
    "genre": "Romance / Comedy / Rom-Com",
    "rated": "NR",
    "director": "Richard Quine",
    "cast": "William Holden, Audrey Hepburn, Grégoire Aslan, Raymond Bussières, Christian Duvaleix, Michel Thomass",
    "synopsis": "Hollywood producer Alexander Meyerheimer has hired drunken writer Richard Benson to write his latest movie. Benson has been in Paris supposedly working on the script for months, but instead has spent the time living it up. Benson now has just two days to the deadline and thus hires a temporary secretary, Gabrielle Simpson, to help him finish on time.",
    "physical": [],
    "digital": [
      "Fandango"
    ]
  },
  {
    "title": "Parker",
    "tmdbTitle": "Parker",
    "type": "movie",
    "tmdbId": 119283,
    "poster": "https://image.tmdb.org/t/p/w500/ocTaizFzASVPClHsx6VRBi5yP9Z.jpg",
    "year": "2013",
    "runtime": "118m",
    "genre": "Action / Crime",
    "rated": "R",
    "director": "Taylor Hackford",
    "cast": "Jason Statham, Jennifer Lopez, Michael Chiklis, Wendell Pierce, Clifton Collins Jr., Bobby Cannavale",
    "synopsis": "A thief with a unique code of professional ethics is double-crossed by his crew and left for dead. Assuming a new disguise and forming an unlikely alliance with a woman on the inside, he looks to hijack the score of the crew's latest heist.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Parks and Recreation - Complete Fifth Season",
    "tmdbTitle": "Parks and Recreation",
    "type": "tv",
    "tmdbId": 8592,
    "poster": "https://image.tmdb.org/t/p/w500/rSqBJXxPwreGS234atf2fvOE4ox.jpg",
    "year": "2012",
    "runtime": "22m",
    "genre": "Comedy",
    "rated": "TV-14",
    "director": "",
    "cast": "Amy Poehler, Aziz Ansari, Nick Offerman, Aubrey Plaza, Chris Pratt, Adam Scott",
    "synopsis": "In an attempt to beautify her town — and advance her career — Leslie Knope, a mid-level bureaucrat in the Parks and Recreation Department of Pawnee, Indiana, takes on bureaucrats, cranky neighbors, and single-issue fanatics whose weapons are lawsuits, the jumble of city codes, and the democratic process she loves so much.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "season": 5
  },
  {
    "title": "Parks and Recreation - Complete First Season",
    "tmdbTitle": "Parks and Recreation",
    "type": "tv",
    "tmdbId": 8592,
    "poster": "https://image.tmdb.org/t/p/w500/xbV6oGDfplmB7dXItWWnjWb9pow.jpg",
    "year": "2009",
    "runtime": "22m",
    "genre": "Comedy",
    "rated": "TV-14",
    "director": "",
    "cast": "Amy Poehler, Aziz Ansari, Nick Offerman, Aubrey Plaza, Chris Pratt, Adam Scott",
    "synopsis": "In an attempt to beautify her town — and advance her career — Leslie Knope, a mid-level bureaucrat in the Parks and Recreation Department of Pawnee, Indiana, takes on bureaucrats, cranky neighbors, and single-issue fanatics whose weapons are lawsuits, the jumble of city codes, and the democratic process she loves so much.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "season": 1
  },
  {
    "title": "Parks and Recreation - Complete Fourth Season",
    "tmdbTitle": "Parks and Recreation",
    "type": "tv",
    "tmdbId": 8592,
    "poster": "https://image.tmdb.org/t/p/w500/ACYM6emG9Kw59CWC16yirHw2lb.jpg",
    "year": "2011",
    "runtime": "22m",
    "genre": "Comedy",
    "rated": "TV-14",
    "director": "",
    "cast": "Amy Poehler, Aziz Ansari, Nick Offerman, Aubrey Plaza, Chris Pratt, Adam Scott",
    "synopsis": "In an attempt to beautify her town — and advance her career — Leslie Knope, a mid-level bureaucrat in the Parks and Recreation Department of Pawnee, Indiana, takes on bureaucrats, cranky neighbors, and single-issue fanatics whose weapons are lawsuits, the jumble of city codes, and the democratic process she loves so much.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "season": 4
  },
  {
    "title": "Parks and Recreation - Complete Second Season",
    "tmdbTitle": "Parks and Recreation",
    "type": "tv",
    "tmdbId": 8592,
    "poster": "https://image.tmdb.org/t/p/w500/6KrY1WOj8UaCtrEAIW9rLh0UtD6.jpg",
    "year": "2009",
    "runtime": "22m",
    "genre": "Comedy",
    "rated": "TV-14",
    "director": "",
    "cast": "Amy Poehler, Aziz Ansari, Nick Offerman, Aubrey Plaza, Chris Pratt, Adam Scott",
    "synopsis": "In an attempt to beautify her town — and advance her career — Leslie Knope, a mid-level bureaucrat in the Parks and Recreation Department of Pawnee, Indiana, takes on bureaucrats, cranky neighbors, and single-issue fanatics whose weapons are lawsuits, the jumble of city codes, and the democratic process she loves so much.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "season": 2
  },
  {
    "title": "Parks and Recreation - Complete Seventh Season",
    "tmdbTitle": "Parks and Recreation",
    "type": "tv",
    "tmdbId": 8592,
    "poster": "https://image.tmdb.org/t/p/w500/gBuLAK8O0uBAm6bHW4GJqs5jrMT.jpg",
    "year": "2015",
    "runtime": "22m",
    "genre": "Comedy",
    "rated": "TV-14",
    "director": "",
    "cast": "Amy Poehler, Aziz Ansari, Nick Offerman, Aubrey Plaza, Chris Pratt, Adam Scott",
    "synopsis": "In an attempt to beautify her town — and advance her career — Leslie Knope, a mid-level bureaucrat in the Parks and Recreation Department of Pawnee, Indiana, takes on bureaucrats, cranky neighbors, and single-issue fanatics whose weapons are lawsuits, the jumble of city codes, and the democratic process she loves so much.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "season": 7
  },
  {
    "title": "Parks and Recreation - Complete Sixth Season",
    "tmdbTitle": "Parks and Recreation",
    "type": "tv",
    "tmdbId": 8592,
    "poster": "https://image.tmdb.org/t/p/w500/quEidXaZoMV0UWpFK77c5Dm0vQy.jpg",
    "year": "2013",
    "runtime": "22m",
    "genre": "Comedy",
    "rated": "TV-14",
    "director": "",
    "cast": "Amy Poehler, Aziz Ansari, Nick Offerman, Aubrey Plaza, Chris Pratt, Adam Scott",
    "synopsis": "In an attempt to beautify her town — and advance her career — Leslie Knope, a mid-level bureaucrat in the Parks and Recreation Department of Pawnee, Indiana, takes on bureaucrats, cranky neighbors, and single-issue fanatics whose weapons are lawsuits, the jumble of city codes, and the democratic process she loves so much.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "season": 6
  },
  {
    "title": "Parks and Recreation - Complete Third Season",
    "tmdbTitle": "Parks and Recreation",
    "type": "tv",
    "tmdbId": 8592,
    "poster": "https://image.tmdb.org/t/p/w500/feMijc8Ga8kvzftz2MXyoW7GByb.jpg",
    "year": "2011",
    "runtime": "22m",
    "genre": "Comedy",
    "rated": "TV-14",
    "director": "",
    "cast": "Amy Poehler, Aziz Ansari, Nick Offerman, Aubrey Plaza, Chris Pratt, Adam Scott",
    "synopsis": "In an attempt to beautify her town — and advance her career — Leslie Knope, a mid-level bureaucrat in the Parks and Recreation Department of Pawnee, Indiana, takes on bureaucrats, cranky neighbors, and single-issue fanatics whose weapons are lawsuits, the jumble of city codes, and the democratic process she loves so much.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "season": 3
  },
  {
    "title": "Parks and Recreation - The Complete Series",
    "tmdbTitle": "Parks and Recreation",
    "type": "tv",
    "tmdbId": 8592,
    "poster": "https://image.tmdb.org/t/p/w500/5IOj62y2Eb2ngyYmEn1IJ7bFhzH.jpg",
    "year": "2009",
    "runtime": "22m",
    "genre": "Comedy",
    "director": "Michael Schur, Greg Daniels",
    "cast": "Amy Poehler, Aziz Ansari, Nick Offerman, Aubrey Plaza, Chris Pratt, Adam Scott",
    "synopsis": "In an attempt to beautify her town — and advance her career — Leslie Knope, a mid-level bureaucrat in the Parks and Recreation Department of Pawnee, Indiana, takes on bureaucrats, cranky neighbors, and single-issue fanatics whose weapons are lawsuits, the jumble of city codes, and the democratic process she loves so much.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Passenger 57",
    "tmdbTitle": "Passenger 57",
    "type": "movie",
    "tmdbId": 10538,
    "poster": "https://image.tmdb.org/t/p/w500/4VBN8pQxGHjeZWcNv1V1xSw0OKC.jpg",
    "year": "1992",
    "runtime": "84m",
    "genre": "Action / Adventure / Thriller",
    "director": "Kevin Hooks",
    "cast": "Wesley Snipes, Bruce Payne, Tom Sizemore, Alex Datcher, Bruce Greenwood, Robert Hooks",
    "synopsis": "Airline security specialist John Cutter, finally returning to the job after his wife's death, finds himself stuck on a flight being hijacked by notorious terrorist Charles Rane. Unfortunately for the terrorists, they're also stuck with him.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Paul Blart: Mall Cop",
    "tmdbTitle": "Paul Blart: Mall Cop",
    "type": "movie",
    "tmdbId": 14560,
    "poster": "https://image.tmdb.org/t/p/w500/A4zZv0Q1VKURFZFEl2vwjaE2q0g.jpg",
    "year": "2009",
    "runtime": "91m",
    "genre": "Action / Adventure / Comedy / Family",
    "director": "Steve Carr",
    "cast": "Kevin James, Keir O'Donnell, Jayma Mays, Raini Rodriguez, Shirley Knight, Stephen Rannazzisi",
    "synopsis": "When a shopping mall is taken over by a gang of organized crooks, it's up to a mild-mannered security guard to save the day.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG"
  },
  {
    "title": "PCU",
    "type": "movie",
    "tmdbId": 14425,
    "poster": "https://image.tmdb.org/t/p/w500/xTToUzy9Im9nu2W8fz7TPWoDWN5.jpg",
    "year": "1994",
    "runtime": "81m",
    "genre": "Comedy",
    "director": "Hart Bochner",
    "cast": "Jeremy Piven, Chris Young, David Spade, Megan Ward, Sarah Trigger, Jon Favreau",
    "synopsis": "Nervous high school senior Tom Lawrence visits Port Chester University, where he gets a taste of politically correct college life when he's guided by fraternity wild man Droz and his housemates at The Pit. But Droz and his pals have rivals in nasty preppy Rand McPherson and the school's steely president. With their house threatened with expulsion, Droz and company decide to throw a raging party where the various factions will collide.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "PCU"
  },
  {
    "title": "Peter Pan",
    "tmdbTitle": "Peter Pan",
    "type": "movie",
    "tmdbId": 10601,
    "poster": "https://image.tmdb.org/t/p/w500/6QdU3TZZrIvXFzoHOwafZAynFjB.jpg",
    "year": "2003",
    "runtime": "113m",
    "genre": "Adventure / Fantasy / Family",
    "director": "P.J. Hogan",
    "cast": "Jeremy Sumpter, Jason Isaacs, Rachel Hurd-Wood, Ludivine Sagnier, Olivia Williams, Harry Newell",
    "synopsis": "In stifling Edwardian London, Wendy Darling mesmerizes her brothers every night with bedtime tales of swordplay, swashbuckling and the fearsome Captain Hook. But the children become the heroes of an even greater story, when Peter Pan flies into their nursery one night and leads them over moonlit rooftops through a galaxy of stars and to the lush jungles of Neverland.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [],
    "rated": "PG"
  },
  {
    "title": "Phone Booth",
    "tmdbTitle": "Phone Booth",
    "type": "movie",
    "tmdbId": 1817,
    "poster": "https://image.tmdb.org/t/p/w500/r6lIwPKVDa6Q76qH2TbIBqPhXL3.jpg",
    "year": "2003",
    "runtime": "81m",
    "genre": "Thriller / Crime",
    "director": "Joel Schumacher",
    "cast": "Colin Farrell, Kiefer Sutherland, Forest Whitaker, Radha Mitchell, Katie Holmes, Paula Jai Parker",
    "synopsis": "A slick New York publicist who picks up a ringing receiver in a phone booth is told that if he hangs up, he'll be killed... and the little red light from a laser rifle sight is proof that the caller isn't kidding.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Picture Perfect",
    "type": "movie",
    "tmdbId": 9413,
    "poster": "https://image.tmdb.org/t/p/w500/xYnvr4o7GEaA2uyt4Q1ASUI5Obv.jpg",
    "year": "1997",
    "runtime": "105m",
    "genre": "Romance / Comedy / Drama / Rom-Com",
    "director": "Glenn Gordon Caron",
    "cast": "Jennifer Aniston, Jay Mohr, Kevin Bacon, Olympia Dukakis, Illeana Douglas, Kevin Dunn",
    "synopsis": "A young advertising executive's life becomes increasingly complicated when, in order to impress her boss, she pretends to be engaged to a man she has just met.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "Picture Perfect",
    "rated": "PG-13"
  },
  {
    "title": "Pirates of the Caribbean: At World's End",
    "tmdbTitle": "Pirates of the Caribbean: At World's End",
    "type": "movie",
    "tmdbId": 285,
    "poster": "https://image.tmdb.org/t/p/w500/jGWpG4YhpQwVmjyHEGkxEkeRf0S.jpg",
    "year": "2007",
    "runtime": "169m",
    "genre": "Adventure / Fantasy / Action",
    "director": "Gore Verbinski",
    "cast": "Johnny Depp, Geoffrey Rush, Orlando Bloom, Keira Knightley, Jack Davenport, Bill Nighy",
    "synopsis": "After losing Captain Jack Sparrow to the locker of Davy Jones, Will Turner, Elizabeth Swann, and Captain Barbossa journey to the ends of the earth to rescue him. And as the East India Trading Company tightens its grip on the seas under Lord Cutler Beckett—now in control of Davy Jones—the fate of piracy hangs by a thread. Now, they must unite the pirate lords for one final stand. But as loyalties are tested and alliances shift, each must ultimately choose where they stand in the battle for freedom on the high seas.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [],
    "rated": "PG-13"
  },
  {
    "title": "Pirates of the Caribbean: Dead Man's Chest",
    "tmdbTitle": "Pirates of the Caribbean: Dead Man's Chest",
    "type": "movie",
    "tmdbId": 58,
    "poster": "https://image.tmdb.org/t/p/w500/uXEqmloGyP7UXAiphJUu2v2pcuE.jpg",
    "year": "2006",
    "runtime": "151m",
    "genre": "Adventure / Fantasy / Action",
    "director": "Gore Verbinski",
    "cast": "Johnny Depp, Orlando Bloom, Keira Knightley, Jack Davenport, Bill Nighy, Jonathan Pryce",
    "synopsis": "Captain Jack Sparrow’s got a blood debt to pay: he owes his soul to the legendary Davy Jones, ghastly Ruler of the Ocean Depths. To escape eternal servitude aboard the Flying Dutchman, ever-crafty Jack must track down the still-beating heart of Jones. But he won’t do it alone: Will Turner and Elizabeth Swann are drawn back into another one of his perilous quests—assuming they can evade execution for aiding a pirate.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [],
    "rated": "PG-13"
  },
  {
    "title": "Pirates of the Caribbean: The Curse of the Black Pearl",
    "tmdbTitle": "Pirates of the Caribbean: The Curse of the Black Pearl",
    "type": "movie",
    "tmdbId": 22,
    "poster": "https://image.tmdb.org/t/p/w500/poHwCZeWzJCShH7tOjg8RIoyjcw.jpg",
    "year": "2003",
    "runtime": "143m",
    "genre": "Adventure / Fantasy / Action",
    "director": "Gore Verbinski",
    "cast": "Johnny Depp, Geoffrey Rush, Orlando Bloom, Keira Knightley, Jack Davenport, Jonathan Pryce",
    "synopsis": "When wily pirate Captain Barbossa seizes Jack Sparrow’s beloved ship, the Black Pearl, and kidnaps the governor’s daughter, Elizabeth Swann, blacksmith Will Turner reluctantly teams up with the unpredictable pirate Jack to rescue her—only to uncover a terrifying curse that turns Barbossa’s crew into the undead.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [],
    "rated": "PG-13"
  },
  {
    "title": "Pitch Black",
    "tmdbTitle": "Pitch Black",
    "type": "movie",
    "tmdbId": 2787,
    "poster": "https://image.tmdb.org/t/p/w500/3AnlxZ5CZnhKKzjgFyY6EHxmOyl.jpg",
    "year": "2000",
    "runtime": "108m",
    "genre": "Thriller / Science Fiction / Action",
    "director": "David Twohy",
    "cast": "Vin Diesel, Radha Mitchell, Cole Hauser, Lewis Fitz-Gerald, Claudia Black, Keith David",
    "synopsis": "When their ship crash-lands on a remote planet, the marooned passengers soon learn that escaped convict Riddick isn't the only thing they have to fear. Deadly creatures lurk in the shadows, waiting to attack in the dark, and the planet is rapidly plunging into the utter blackness of a total eclipse. With the body count rising, the doomed survivors are forced to turn to Riddick with his eerie eyes to guide them through the darkness to safety. With time running out, there's only one rule: Stay in the light.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Pitch Perfect",
    "tmdbTitle": "Pitch Perfect",
    "type": "movie",
    "tmdbId": 114150,
    "poster": "https://image.tmdb.org/t/p/w500/gsFoJk9g8W3zgaipRrrURk7LbiF.jpg",
    "year": "2012",
    "runtime": "112m",
    "genre": "Comedy / Music / Romance",
    "director": "Jason Moore",
    "cast": "Anna Kendrick, Anna Camp, Brittany Snow, Skylar Astin, Rebel Wilson, Ester Dean",
    "synopsis": "College student Beca knows she does not want to be part of a clique, but that's exactly where she finds herself after arriving at her new school. Thrust in among mean gals, nice gals and just plain weird gals, Beca finds that the only thing they have in common is how well they sing together. She takes the women of the group out of their comfort zone of traditional arrangements and into a world of amazing harmonic combinations in a fight to the top of college music competitions.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Pitch Perfect 2",
    "tmdbTitle": "Pitch Perfect 2",
    "type": "movie",
    "tmdbId": 254470,
    "poster": "https://image.tmdb.org/t/p/w500/fQaEGzFmvTYu3G641WV0Tg9auAt.jpg",
    "year": "2015",
    "runtime": "115m",
    "genre": "Comedy / Music",
    "director": "Elizabeth Banks",
    "cast": "Anna Kendrick, Brittany Snow, Hailee Steinfeld, Rebel Wilson, Ester Dean, Adam Devine",
    "synopsis": "The Bellas are back, and they are better than ever. After being humiliated in front of none other than the President of the United States of America, the Bellas are taken out of the Aca-Circuit. In order to clear their name, and regain their status, the Bellas take on a seemingly impossible task: winning an international competition no American team has ever won. In order to accomplish this monumental task, they need to strengthen the bonds of friendship and sisterhood and blow away the competition with their amazing aca-magic! With all new friends and old rivals tagging along for the trip, the Bellas can hopefully accomplish their dreams.",
    "physical": [
      "Blu-ray + DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Pitch Perfect 3",
    "tmdbTitle": "Pitch Perfect 3",
    "type": "movie",
    "tmdbId": 353616,
    "poster": "https://image.tmdb.org/t/p/w500/v4tbRRX0OSOHcgz2869rEjcBwOJ.jpg",
    "year": "2017",
    "runtime": "93m",
    "genre": "Music / Comedy",
    "director": "Trish Sie",
    "cast": "Anna Kendrick, Rebel Wilson, Brittany Snow, Hailee Steinfeld, Elizabeth Banks, Anna Camp",
    "synopsis": "After the highs of winning the world championships, the Bellas find themselves split apart and discovering there aren't job prospects for making music with your mouth. But when they get the chance to reunite for an overseas USO tour, this group of awesome nerds will come together to make some music, and some questionable decisions, one last time.",
    "physical": [
      "Blu-ray + DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Pixie Hollow Games",
    "tmdbTitle": "Pixie Hollow Games",
    "type": "movie",
    "tmdbId": 86130,
    "poster": "https://image.tmdb.org/t/p/w500/hfpMphA7NP9Fu2E78EaxfhOuwep.jpg",
    "year": "2011",
    "runtime": "23m",
    "genre": "Animation / Family",
    "director": "Bradley Raymond",
    "cast": "Megan Hilty, Tiffany Thornton, Zendaya, Jason Dolley, Brenda Song, Mae Whitman",
    "synopsis": "Rosetta and new arrival Chloe band together to try to break the garden fairies' legendary losing streak in the Pixie Hollow Games, a sports spectacle filled with pixie pageantry, fantastic fairy events and hilarious surprises.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Plane",
    "tmdbTitle": "Plane",
    "type": "movie",
    "tmdbId": 646389,
    "poster": "https://image.tmdb.org/t/p/w500/oJRsTQR47pyjSJCZYpOfbycpNBR.jpg",
    "year": "2023",
    "runtime": "107m",
    "genre": "Action / Adventure / Thriller",
    "director": "Jean-François Richet",
    "cast": "Gerard Butler, Mike Colter, Tony Goldwyn, Yoson An, Evan Dane Taylor, Paul Ben-Victor",
    "synopsis": "After a heroic job of successfully landing his storm-damaged aircraft in a war zone, a fearless pilot finds himself between the agendas of multiple militias planning to take the plane and its passengers hostage.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Planes, Trains and Automobiles",
    "tmdbTitle": "Planes, Trains and Automobiles",
    "type": "movie",
    "tmdbId": 2609,
    "poster": "https://image.tmdb.org/t/p/w500/fwi2cET87xArJCb8MdbWq2BZO3n.jpg",
    "year": "1987",
    "runtime": "92m",
    "genre": "Comedy",
    "director": "John Hughes",
    "cast": "Steve Martin, John Candy, Laila Robins, Michael McKean, Dylan Baker, Kevin Bacon",
    "synopsis": "An irritable marketing executive, Neal Page, is heading home to Chicago for Thanksgiving when a number of delays force him to travel with a well meaning but overbearing shower curtain ring salesman, Del Griffith.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "R"
  },
  {
    "title": "Pocahontas",
    "tmdbTitle": "Pocahontas",
    "type": "movie",
    "tmdbId": 10530,
    "poster": "https://image.tmdb.org/t/p/w500/kZ1ft0QZ4e3zDUPMBftEkwI9ftd.jpg",
    "year": "1995",
    "runtime": "81m",
    "genre": "Adventure / Animation / Family / Romance",
    "director": "Mike Gabriel, Eric Goldberg",
    "cast": "Irene Bedard, Mel Gibson, David Ogden Stiers, John Kassir, Christian Bale, Judy Kuhn",
    "synopsis": "Pocahontas, daughter of a Native American tribe chief, falls in love with an English soldier as colonists invade 17th century Virginia.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Point Break",
    "tmdbTitle": "Point Break",
    "type": "movie",
    "tmdbId": 1089,
    "poster": "https://image.tmdb.org/t/p/w500/tlbERIghrQ4oofqlbF7H0K0EYnx.jpg",
    "year": "1991",
    "runtime": "122m",
    "genre": "Action / Thriller / Crime",
    "director": "Kathryn Bigelow",
    "cast": "Keanu Reeves, Patrick Swayze, Lori Petty, Gary Busey, John C. McGinley, James Le Gros",
    "synopsis": "In Los Angeles, a gang of bank robbers who call themselves The Ex-Presidents commit their crimes while wearing masks of Reagan, Carter, Nixon and Johnson. Believing that the members of the gang could be surfers, the F.B.I. sends young agent Johnny Utah to the beach undercover to mix with the surfers and gather information.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Point of No Return",
    "tmdbTitle": "Point of No Return",
    "type": "movie",
    "tmdbId": 10498,
    "poster": "https://image.tmdb.org/t/p/w500/m8hefEVK6WHiCbMUBeHU0yZbQLB.jpg",
    "year": "1993",
    "runtime": "108m",
    "genre": "Action / Crime / Thriller",
    "director": "John Badham",
    "cast": "Bridget Fonda, Gabriel Byrne, Dermot Mulroney, Miguel Ferrer, Anne Bancroft, Olivia D'Abo",
    "synopsis": "Hardened criminal Maggie Hayward's consistent violence, even in police custody, ends in the execution chamber. However, top-secret US government agent 'Bob' arranges a staged death, so Maggie can be elaborately trained as a phantom killer and subdued into obedience.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Polar Express, The",
    "tmdbTitle": "The Polar Express",
    "type": "movie",
    "tmdbId": 5255,
    "poster": "https://image.tmdb.org/t/p/w500/eOoCzH0MqeGr2taUZO4SwG416PF.jpg",
    "year": "2004",
    "runtime": "100m",
    "genre": "Adventure / Animation / Family / Fantasy",
    "director": "Robert Zemeckis",
    "cast": "Tom Hanks, Leslie Zemeckis, Eddie Deezen, Nona Gaye, Peter Scolari, Michael Jeter",
    "synopsis": "When a doubting young boy takes an extraordinary train ride to the North Pole, he embarks on a journey of self-discovery that shows him that the wonder of life never fades for those who believe.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "animated",
      "christmas"
    ],
    "rated": "G"
  },
  {
    "title": "Practical Magic",
    "tmdbTitle": "Practical Magic",
    "type": "movie",
    "tmdbId": 6435,
    "poster": "https://image.tmdb.org/t/p/w500/AwmToSgf2IL3aHv0QRVsR5KvChv.jpg",
    "year": "1998",
    "runtime": "104m",
    "genre": "Romance / Fantasy / Comedy",
    "rated": "PG-13",
    "director": "Griffin Dunne",
    "cast": "Sandra Bullock, Nicole Kidman, Stockard Channing, Dianne Wiest, Goran Višnjić, Aidan Quinn",
    "synopsis": "Sally and Gillian Owens, born into a magical family, have mostly avoided witchcraft themselves. But when Gillian's vicious boyfriend, Jimmy Angelov, dies unexpectedly, the Owens sisters give themselves a crash course in hard magic. With policeman Gary Hallet growing suspicious, the girls struggle to resurrect Angelov -- and unwittingly inject his corpse with an evil spirit that threatens to end their family line.",
    "physical": [],
    "digital": [
      "Fandango"
    ]
  },
  {
    "title": "Prestige, The",
    "tmdbTitle": "The Prestige",
    "type": "movie",
    "tmdbId": 1124,
    "poster": "https://image.tmdb.org/t/p/w500/Ag2B2KHKQPukjH7WutmgnnSNurZ.jpg",
    "year": "2006",
    "runtime": "130m",
    "genre": "Drama / Mystery / Science Fiction",
    "director": "Christopher Nolan",
    "cast": "Hugh Jackman, Christian Bale, Michael Caine, Piper Perabo, Rebecca Hall, Scarlett Johansson",
    "synopsis": "A mysterious story of two magicians whose intense rivalry leads them on a life-long battle for supremacy -- full of obsession, deceit and jealousy with dangerous and deadly consequences.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Pretty Woman",
    "tmdbTitle": "Pretty Woman",
    "type": "movie",
    "tmdbId": 114,
    "poster": "https://image.tmdb.org/t/p/w500/hVHUfT801LQATGd26VPzhorIYza.jpg",
    "year": "1990",
    "runtime": "120m",
    "genre": "Romance / Comedy / Rom-Com",
    "director": "Garry Marshall",
    "cast": "Julia Roberts, Richard Gere, Ralph Bellamy, Jason Alexander, Laura San Giacomo, Héctor Elizondo",
    "synopsis": "Vivian is a carefree, streetwise diamond in the rough when she meets sophisticated billionaire Edward in a chance encounter that turns into a week-long business arrangement. But Vivian's energetic spirit challenges Edward's no-nonsense approach to life, and soon they are teaching each other – and falling in love!",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Pride and Glory",
    "tmdbTitle": "Pride and Glory",
    "type": "movie",
    "tmdbId": 13150,
    "poster": "https://image.tmdb.org/t/p/w500/8VZ1ABbtXqwPcc06yXbf3gj3anG.jpg",
    "year": "2008",
    "runtime": "130m",
    "genre": "Crime / Drama / Mystery / Thriller",
    "director": "Gavin O'Connor",
    "cast": "Edward Norton, Jon Voight, Colin Farrell, Noah Emmerich, Jennifer Ehle, John Ortiz",
    "synopsis": "A saga centered on the Tierneys, a multi-generational family of New York City Police officers. The family's moral codes are tested when Ray Tierney investigates a case that reveals an incendiary police corruption scandal involving his own brother-in-law. For Ray, the truth is revelatory, a Pandora's Box that threatens to upend not only the Tierney legacy but the entire NYPD.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Pride of the Yankees",
    "type": "movie",
    "tmdbId": 19140,
    "poster": "https://image.tmdb.org/t/p/w500/tbSMm0IAa5WgTcyoeUn7AKAViVY.jpg",
    "year": "1942",
    "runtime": "128m",
    "genre": "Drama / Family",
    "director": "Sam Wood",
    "cast": "Gary Cooper, Teresa Wright, Babe Ruth, Walter Brennan, Dan Duryea, Elsa Janssen",
    "synopsis": "The story of the life and career of the baseball hall of famer, Lou Gehrig.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "baseball"
    ],
    "tmdbTitle": "The Pride of the Yankees",
    "rated": "NR"
  },
  {
    "title": "Primal Fear",
    "tmdbTitle": "Primal Fear",
    "type": "movie",
    "tmdbId": 1592,
    "poster": "https://image.tmdb.org/t/p/w500/qJf2TzE8nRTFbFMPJNW6c8mI0KU.jpg",
    "year": "1996",
    "runtime": "130m",
    "genre": "Crime / Drama / Thriller",
    "director": "Gregory Hoblit",
    "cast": "Richard Gere, Laura Linney, Edward Norton, John Mahoney, Alfre Woodard, Frances McDormand",
    "synopsis": "Defense attorney Martin Vail takes on jobs for money and prestige rather than any sense of the greater good. His latest case involves an altar boy, accused of brutally murdering the archbishop of Chicago. Vail finds himself up against his ex-pupil and ex-lover, but as the case progresses and the Church's dark secrets are revealed, Vail finds that what appeared a simple case takes on a darker, more dangerous aspect.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Princess and the Frog, The",
    "tmdbTitle": "The Princess and the Frog",
    "type": "movie",
    "tmdbId": 10198,
    "poster": "https://image.tmdb.org/t/p/w500/yprv5PbnEksoVj2v6XEnDBg9joR.jpg",
    "year": "2009",
    "runtime": "98m",
    "genre": "Animation / Romance / Fantasy / Family",
    "director": "Ron Clements, John Musker",
    "cast": "Anika Noni Rose, Bruno Campos, Jim Cummings, Michael-Leon Wooley, Keith David, Jennifer Cody",
    "synopsis": "A waitress, desperate to fulfill her dreams as a restaurant owner, is set on a journey to turn a frog prince back into a human being, but she has to face the same problem after she kisses him.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Producers, The",
    "tmdbTitle": "The Producers",
    "type": "movie",
    "tmdbId": 9899,
    "poster": "https://image.tmdb.org/t/p/w500/nG0Bix2SH2SQcbAIGhb6yqTG5UH.jpg",
    "year": "2005",
    "runtime": "134m",
    "genre": "Comedy",
    "rated": "PG-13",
    "director": "Susan Stroman",
    "cast": "Nathan Lane, Matthew Broderick, Uma Thurman, Will Ferrell, Gary Beach, Roger Bart",
    "synopsis": "A conniving Broadway producer and his meek accountant plan to profit from charming wealthy old biddies to invest in an overbudget production, and then put on a sure-fire disaster, so nobody will ask for their money back — and what's more disastrous than a tasteless musical celebrating Adolf Hitler.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Program, The",
    "type": "movie",
    "tmdbId": 18133,
    "poster": "https://image.tmdb.org/t/p/w500/4pdbutHc9SLEPmdLKtlVffiLByP.jpg",
    "year": "1993",
    "runtime": "112m",
    "genre": "Drama / Action / Romance",
    "director": "David S. Ward",
    "cast": "James Caan, Halle Berry, Omar Epps, Craig Sheffer, Kristy Swanson, Abraham Benrubi",
    "synopsis": "Several players from different backgrounds try to cope with the pressures of playing football at a major university. Each deals with the pressure differently, some turn to drinking, others to drugs, and some to studying.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "The Program",
    "rated": "R"
  },
  {
    "title": "Proposal, The",
    "tmdbTitle": "The Proposal",
    "type": "movie",
    "tmdbId": 18240,
    "poster": "https://image.tmdb.org/t/p/w500/6stnAm1wSek8ZrislwK4xGTyCnt.jpg",
    "year": "2009",
    "runtime": "108m",
    "genre": "Comedy / Romance / Drama / Rom-Com",
    "director": "Anne Fletcher",
    "cast": "Sandra Bullock, Ryan Reynolds, Malin Akerman, Craig T. Nelson, Mary Steenburgen, Betty White",
    "synopsis": "When she learns she's in danger of losing her visa status and being deported, overbearing book editor Margaret Tate forces her put-upon assistant, Andrew Paxton, to marry her.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Protégé, The",
    "tmdbTitle": "The Protégé",
    "type": "movie",
    "tmdbId": 645788,
    "poster": "https://image.tmdb.org/t/p/w500/iQUj7MptHUlcXpaMLrqRNZRxGA9.jpg",
    "year": "2021",
    "runtime": "109m",
    "genre": "Action / Thriller / Crime",
    "rated": "R",
    "director": "Martin Campbell",
    "cast": "Maggie Q, Samuel L. Jackson, Michael Keaton, David Rintoul, Patrick Malahide, Ray Fearon",
    "synopsis": "Rescued as a child by the legendary assassin Moody and trained in the family business, Anna is the world’s most skilled contract killer. When Moody, the man who was like a father to her and taught her everything she needs to know about trust and survival, is brutally killed, Anna vows revenge. As she becomes entangled with an enigmatic killer whose attraction to her goes way beyond cat and mouse, their confrontation turns deadly and the loose ends of a life spent killing will weave themselves ever tighter.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Psycho",
    "tmdbTitle": "Psycho",
    "type": "movie",
    "tmdbId": 11252,
    "poster": "https://image.tmdb.org/t/p/w500/6pQpZu6JjPsbHzjhG545OsjU2TG.jpg",
    "year": "1998",
    "runtime": "104m",
    "genre": "Horror / Mystery / Thriller",
    "rated": "R",
    "director": "Gus Van Sant",
    "cast": "Vince Vaughn, Anne Heche, Julianne Moore, Viggo Mortensen, William H. Macy, Robert Forster",
    "synopsis": "A young female embezzler arrives at the Bates Motel, which has terrible secrets of its own.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Psycho",
    "tmdbTitle": "Psycho",
    "type": "movie",
    "tmdbId": 539,
    "poster": "https://image.tmdb.org/t/p/w500/yz4QVqPx3h1hD1DfqqQkCq3rmxW.jpg",
    "year": "1960",
    "runtime": "109m",
    "genre": "Horror / Thriller / Mystery",
    "rated": "R",
    "director": "Alfred Hitchcock",
    "cast": "Anthony Perkins, Janet Leigh, Vera Miles, John Gavin, Martin Balsam, John McIntire",
    "synopsis": "When larcenous real estate clerk Marion Crane goes on the lam with a wad of cash and hopes of starting a new life, she ends up at the notorious Bates Motel, where manager Norman Bates cares for his housebound mother.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere",
      "Prime"
    ]
  },
  {
    "title": "Puffs",
    "tmdbTitle": "Puffs: Filmed Live Off Broadway",
    "type": "movie",
    "tmdbId": 523427,
    "poster": "https://image.tmdb.org/t/p/w500/blUFdldqZ4JXqlhITXnzJ1eEjhh.jpg",
    "year": "2018",
    "runtime": "118m",
    "genre": "Comedy / Fantasy",
    "director": "Kristin McCarthy Parker",
    "cast": "Zac Moon, Langston Belton, Julie Ann Earls, A.J. Ditty, James Fouhey, Eleanor Philips",
    "synopsis": "For seven years a certain boy wizard went to a certain Wizard School and conquered evil. This, however, is not his story. This is the story of the Puffs... who just happened to be there too. A tale for anyone who has never been destined to save the world.",
    "physical": [],
    "digital": [
      "Prime"
    ],
    "categories": [],
    "rated": "NR"
  },
  {
    "title": "Pump Up the Volume",
    "tmdbTitle": "Pump Up the Volume",
    "type": "movie",
    "tmdbId": 8428,
    "poster": "https://image.tmdb.org/t/p/w500/s1SyKrARJG2R7FyS4zkNdaekLAW.jpg",
    "year": "1990",
    "runtime": "102m",
    "genre": "Music / Drama",
    "director": "Allan Moyle",
    "cast": "Christian Slater, Samantha Mathis, Annie Ross, Scott Paulin, Mimi Kennedy, Andy Romano",
    "synopsis": "Mark Hunter, a lonely high school student, uses his shortwave radio to moonlight as the popular pirate DJ \"Hard Harry.\" When his show gets blamed for a teen committing suicide, the students clash with high school faculty and the authorities.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Punisher, The",
    "tmdbTitle": "The Punisher",
    "type": "movie",
    "tmdbId": 7220,
    "poster": "https://image.tmdb.org/t/p/w500/7rmA1HwYp2GKM85BL0cVwCaosGr.jpg",
    "year": "2004",
    "runtime": "124m",
    "genre": "Action / Crime / Drama",
    "director": "Jonathan Hensleigh",
    "cast": "Thomas Jane, John Travolta, Will Patton, Roy Scheider, Laura Harring, Ben Foster",
    "synopsis": "When undercover FBI agent Frank Castle's wife and son are slaughtered, he becomes 'the Punisher' -- a ruthless vigilante willing to go to any length to avenge his family.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Rambo",
    "tmdbTitle": "Rambo",
    "type": "movie",
    "tmdbId": 7555,
    "poster": "https://image.tmdb.org/t/p/w500/3mInub5c8o00H7EJ1TrjAqOzIuc.jpg",
    "year": "2008",
    "runtime": "92m",
    "genre": "Action / Thriller / War",
    "director": "Sylvester Stallone",
    "cast": "Sylvester Stallone, Julie Benz, Matthew Marsden, Graham McTavish, Reynaldo Gallegos, Tim Kang",
    "synopsis": "In Thailand, ex-Green Beret John James Rambo joins a group of mercenaries to venture into war-torn neighboring Myanmar to rescue a group of Christian aid workers who have been kidnapped by a ruthless local infantry unit.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Rambo III",
    "tmdbTitle": "Rambo III",
    "type": "movie",
    "tmdbId": 1370,
    "poster": "https://image.tmdb.org/t/p/w500/1eSQvGuD25ezKaiaQsyDDG3e9iN.jpg",
    "year": "1988",
    "runtime": "102m",
    "genre": "Action / Adventure / Thriller / War",
    "director": "Peter MacDonald",
    "cast": "Sylvester Stallone, Richard Crenna, Marc de Jonge, Kurtwood Smith, Spiros Focás, Sasson Gabai",
    "synopsis": "Combat has taken its toll on Rambo, but he's finally begun to find inner peace in a monastery. When Rambo's friend and mentor Col. Trautman asks for his help on a top secret mission to Afghanistan, Rambo declines but must reconsider when Trautman is captured.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Rambo: First Blood",
    "tmdbTitle": "First Blood",
    "type": "movie",
    "tmdbId": 1368,
    "poster": "https://image.tmdb.org/t/p/w500/a9sa6ERZCpplbPEO7OMWE763CLD.jpg",
    "year": "1982",
    "runtime": "93m",
    "genre": "Action / Thriller / Drama",
    "director": "Ted Kotcheff",
    "cast": "Sylvester Stallone, Richard Crenna, Brian Dennehy, Bill McKinney, Jack Starrett, Michael Talbott",
    "synopsis": "When former Green Beret John Rambo is harassed by local law enforcement and arrested for vagrancy, he is forced to flee into the mountains and wage an escalating one-man war against his pursuers.",
    "physical": [
      "DVD",
      "4K UHD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere",
      "Prime"
    ],
    "rated": "R"
  },
  {
    "title": "Rambo: First Blood Part II",
    "tmdbTitle": "Rambo: First Blood Part II",
    "type": "movie",
    "tmdbId": 1369,
    "poster": "https://image.tmdb.org/t/p/w500/fVwRtWqEPdsCH21BVDGqgkAQcff.jpg",
    "year": "1985",
    "runtime": "96m",
    "genre": "Action / Adventure / Thriller / War",
    "director": "George P. Cosmatos",
    "cast": "Sylvester Stallone, Richard Crenna, Charles Napier, Steven Berkoff, Julia Nickson, Martin Kove",
    "synopsis": "John Rambo is released from prison by the government for a top-secret covert mission to the last place on Earth he'd want to return - the jungles of Vietnam.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Rambo: Last Blood",
    "tmdbTitle": "Rambo: Last Blood",
    "type": "movie",
    "tmdbId": 522938,
    "poster": "https://image.tmdb.org/t/p/w500/kTQ3J8oTTKofAVLYnds2cHUz9KO.jpg",
    "year": "2019",
    "runtime": "89m",
    "genre": "Action / Thriller / Drama",
    "rated": "R",
    "director": "Adrian Grünberg",
    "cast": "Sylvester Stallone, Paz Vega, Sergio Peris-Mencheta, Adriana Barraza, Yvette Monreal, Joaquín Cosío",
    "synopsis": "After fighting his demons for decades, John Rambo now lives in peace on his family ranch in Arizona, but his rest is interrupted when Gabriela, the granddaughter of his housekeeper María, disappears after crossing the border into Mexico to meet her biological father. Rambo, who has become a true father figure for Gabriela over the years, undertakes a desperate and dangerous journey to find her.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Rango",
    "tmdbTitle": "Rango",
    "type": "movie",
    "tmdbId": 44896,
    "poster": "https://image.tmdb.org/t/p/w500/A5MP1guV8pbruieG0tnpPIbaJtt.jpg",
    "year": "2011",
    "runtime": "107m",
    "genre": "Animation / Comedy / Family / Western / Adventure",
    "director": "Gore Verbinski",
    "cast": "Johnny Depp, Isla Fisher, Ned Beatty, Bill Nighy, Abigail Breslin, Alfred Molina",
    "synopsis": "When Rango, a lost family pet, accidentally winds up in the gritty, gun-slinging Western town of Dirt, the theater-loving lizard suddenly finds himself the newly appointed sheriff. Welcomed as the last hope the town has been waiting for, Rango is forced to play his new role to the hilt and uncover the truth behind a looming water crisis—before his act catches up with him.",
    "physical": [],
    "digital": [
      "Prime"
    ],
    "categories": [
      "animated"
    ],
    "rated": "PG"
  },
  {
    "title": "Ratatouille",
    "tmdbTitle": "Ratatouille",
    "type": "movie",
    "tmdbId": 2062,
    "poster": "https://image.tmdb.org/t/p/w500/t3vaWRPSf6WjDSamIkKDs1iQWna.jpg",
    "year": "2007",
    "runtime": "111m",
    "genre": "Animation / Comedy / Family / Fantasy",
    "director": "Brad Bird",
    "cast": "Patton Oswalt, Ian Holm, Lou Romano, Brian Dennehy, Peter Sohn, Peter O'Toole",
    "synopsis": "Remy, a rat, possesses a palate far more refined than that of his fellow comrades. He aspires to become a chef, one who creates rather than scavenges. When fate leads him beneath one of Paris's finest restaurants, he forms an unusual alliance with a young kitchen worker to pursue his culinary ambitions. As his double life unfolds, Remy must navigate the suspicions of the calculating Head Chef Skinner, the disapproval of Remy’s own colony, and the foreboding presence of renowned food critic Anton Ego, whose judgment can make or break a chef's legacy.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Ready Player One",
    "tmdbTitle": "Ready Player One",
    "type": "movie",
    "tmdbId": 333339,
    "poster": "https://image.tmdb.org/t/p/w500/pU1ULUq8D3iRxl1fdX2lZIzdHuI.jpg",
    "year": "2018",
    "runtime": "140m",
    "genre": "Adventure / Action / Science Fiction",
    "director": "Steven Spielberg",
    "cast": "Tye Sheridan, Olivia Cooke, Ben Mendelsohn, Lena Waithe, T.J. Miller, Simon Pegg",
    "synopsis": "When the creator of a popular video game system dies, a virtual contest is created to compete for his fortune.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Real Steel",
    "type": "movie",
    "tmdbId": 39254,
    "poster": "https://image.tmdb.org/t/p/w500/4GIeI5K5YdDUkR3mNQBoScpSFEf.jpg",
    "year": "2011",
    "runtime": "127m",
    "genre": "Action / Science Fiction / Drama",
    "director": "Shawn Levy",
    "cast": "Hugh Jackman, Dakota Goyo, Evangeline Lilly, Kevin Durand, Anthony Mackie, Hope Davis",
    "synopsis": "Charlie Kenton is a washed-up fighter who retired from the ring when robots took over the sport. After his robot is trashed, he reluctantly teams up with his estranged son to rebuild and train an unlikely contender.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "Real Steel"
  },
  {
    "title": "Rear Window",
    "tmdbTitle": "Rear Window",
    "type": "movie",
    "tmdbId": 567,
    "poster": "https://image.tmdb.org/t/p/w500/ILVF0eJxHMddjxeQhswFtpMtqx.jpg",
    "year": "1954",
    "runtime": "113m",
    "genre": "Thriller / Mystery / Drama",
    "rated": "PG",
    "director": "Alfred Hitchcock",
    "cast": "James Stewart, Grace Kelly, Wendell Corey, Thelma Ritter, Raymond Burr, Judith Evelyn",
    "synopsis": "A wheelchair-bound photographer spies on his neighbors from his apartment window and becomes convinced one of them has committed murder.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Recruit, The",
    "type": "movie",
    "tmdbId": 1647,
    "poster": "https://image.tmdb.org/t/p/w500/xInKytrHV3EJeCAulOpn5Q0bMxh.jpg",
    "year": "2003",
    "runtime": "115m",
    "genre": "Action / Thriller",
    "director": "Roger Donaldson",
    "cast": "Colin Farrell, Al Pacino, Bridget Moynahan, Gabriel Macht, Karl Pruner, Eugene Lipinski",
    "synopsis": "A brilliant CIA trainee must prove his worth at the Farm, the agency's secret training grounds, where he learns to watch his back and trust no one.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "The Recruit",
    "rated": "PG-13"
  },
  {
    "title": "Red",
    "tmdbTitle": "RED",
    "type": "movie",
    "tmdbId": 39514,
    "poster": "https://image.tmdb.org/t/p/w500/8eeK3OB5PeSRQD7BpZcGZKkehG.jpg",
    "year": "2010",
    "runtime": "111m",
    "genre": "Action / Adventure / Comedy / Crime / Thriller",
    "director": "Robert Schwentke",
    "cast": "Bruce Willis, John Malkovich, Morgan Freeman, Helen Mirren, Mary-Louise Parker, Karl Urban",
    "synopsis": "After surviving an assault from a squad of hit men, retired CIA black ops agent Frank Moses reassembles his old team for an all-out war. Frank reunites with old Joe, crazy Marvin and wily Victoria to uncover a massive conspiracy that threatens their lives. Only their expert training will allow them to survive a near-impossible mission -- breaking into CIA headquarters.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Red Dragon",
    "type": "movie",
    "tmdbId": 9533,
    "poster": "https://image.tmdb.org/t/p/w500/ou9ZKA2cms02b7CdCdVqGkKu0O0.jpg",
    "year": "2002",
    "runtime": "124m",
    "genre": "Crime / Thriller / Horror",
    "director": "Brett Ratner",
    "cast": "Edward Norton, Anthony Hopkins, Ralph Fiennes, Emily Watson, Harvey Keitel, Philip Seymour Hoffman",
    "synopsis": "Former FBI Agent Will Graham, who was once almost killed by the savage Hannibal 'The Cannibal' Lecter, now has no choice but to face him again, as it seems Lecter is the only one who can help Graham track down a new serial killer.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "Red Dragon",
    "rated": "R"
  },
  {
    "title": "Red Eye",
    "type": "movie",
    "tmdbId": 11460,
    "poster": "https://image.tmdb.org/t/p/w500/osLMnQIjDMmzLvXmOlIOlou9olp.jpg",
    "year": "2005",
    "runtime": "85m",
    "genre": "Thriller / Mystery",
    "director": "Wes Craven",
    "cast": "Rachel McAdams, Cillian Murphy, Brian Cox, Jayma Mays, Jack Scalia, Robert Pine",
    "synopsis": "An overnight flight to Miami quickly becomes a battle for survival when Lisa realizes her seatmate plans to use her as part of a chilling assassination plot against the Deputy Secretary of Homeland Security. If she refuses to cooperate, her own father will be killed. As the miles tick by, she's in a race against time to find a way to warn the potential victims before it's too late.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "Red Eye",
    "rated": "PG-13"
  },
  {
    "title": "Ref, The",
    "type": "movie",
    "tmdbId": 10872,
    "poster": "https://image.tmdb.org/t/p/w500/ym7Kx3iDmalK8kXKvVQwnFYABEV.jpg",
    "year": "1994",
    "runtime": "97m",
    "genre": "Comedy / Crime / Drama",
    "director": "Ted Demme",
    "cast": "Denis Leary, Judy Davis, Kevin Spacey, Robert J. Steinmiller Jr., Glynis Johns, Raymond J. Barry",
    "synopsis": "A cat burglar is forced to take a bickering, dysfunctional family hostage on Christmas Eve.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "The Ref",
    "rated": "R"
  },
  {
    "title": "Reign Over Me",
    "tmdbTitle": "Reign Over Me",
    "type": "movie",
    "tmdbId": 2355,
    "poster": "https://image.tmdb.org/t/p/w500/b5EtDvwj2gdG1qMBLijamlLfJLB.jpg",
    "year": "2007",
    "runtime": "124m",
    "genre": "Drama",
    "director": "Mike Binder",
    "cast": "Adam Sandler, Don Cheadle, Jada Pinkett Smith, Liv Tyler, Saffron Burrows, Donald Sutherland",
    "synopsis": "A man who lost his family in the September 11 attack on New York City runs into his old college roommate. Rekindling the friendship is the one thing that appears able to help the man recover from his grief.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Replacements, The",
    "type": "movie",
    "tmdbId": 10393,
    "poster": "https://image.tmdb.org/t/p/w500/6qerI41HqkdRlio1sG0d5HLZcFN.jpg",
    "year": "2000",
    "runtime": "118m",
    "genre": "Comedy",
    "director": "Howard Deutch",
    "cast": "Keanu Reeves, Gene Hackman, Brooke Langton, Orlando Jones, Faizon Love, Jon Favreau",
    "synopsis": "Maverick old-guard coach Jimmy McGinty is hired in the wake of a players' strike to help the Washington Sentinels advance to the playoffs. But that impossible dream hinges on whether his replacements can hunker down and do the job. So, McGinty dusts off his secret dossier of ex-players who never got a chance (or screwed up the one they were given) and knits together a bad-dream team of guys who just may give the Sentinels their title shot.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "The Replacements"
  },
  {
    "title": "Reservoir Dogs",
    "tmdbTitle": "Reservoir Dogs",
    "type": "movie",
    "tmdbId": 500,
    "poster": "https://image.tmdb.org/t/p/w500/xi8Iu6qyTfyZVDVy60raIOYJJmk.jpg",
    "year": "1992",
    "runtime": "99m",
    "genre": "Crime / Thriller",
    "director": "Quentin Tarantino",
    "cast": "Harvey Keitel, Tim Roth, Michael Madsen, Chris Penn, Steve Buscemi, Lawrence Tierney",
    "synopsis": "A botched robbery indicates a police informant, and the pressure mounts in the aftermath at a warehouse. Crime begets violence as the survivors -- veteran Mr. White, newcomer Mr. Orange, psychopathic parolee Mr. Blonde, bickering weasel Mr. Pink and Nice Guy Eddie -- unravel.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Return to Never Land",
    "type": "movie",
    "tmdbId": 16690,
    "poster": "https://image.tmdb.org/t/p/w500/wB3r2b8sxUZspqNyr8copMlt7se.jpg",
    "year": "2002",
    "runtime": "72m",
    "genre": "Adventure / Fantasy / Animation / Family",
    "director": "Robin Budd",
    "cast": "Harriet Owen, Blayne Weaver, Jeff Bennett, Kath Soucie, Corey Burton, Andrew McDonough",
    "synopsis": "In 1940, the world is besieged by World War II. Wendy, all grown up, has two children; including Jane, who does not believe Wendy's stories about Peter Pan.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "categories": [
      "animated"
    ],
    "rated": "G",
    "tmdbTitle": "Return to Never Land"
  },
  {
    "title": "Riddick",
    "tmdbTitle": "Riddick",
    "type": "movie",
    "tmdbId": 87421,
    "poster": "https://image.tmdb.org/t/p/w500/pUul9pGWOKT7X0smkTvsIEIQxcP.jpg",
    "year": "2013",
    "runtime": "119m",
    "genre": "Science Fiction / Action / Thriller",
    "director": "David Twohy",
    "cast": "Vin Diesel, Nolan Gerard Funk, Matt Nable, Katee Sackhoff, Jordi Mollà, Dave Bautista",
    "synopsis": "Betrayed by his own kind and left for dead on a desolate planet, Riddick fights for survival against alien predators and becomes more powerful and dangerous than ever before. Soon bounty hunters from throughout the galaxy descend on Riddick only to find themselves pawns in his greater scheme for revenge. With his enemies right where he wants them, Riddick unleashes a vicious attack of vengeance before returning to his home planet of Furya to save it from destruction.",
    "physical": [
      "Blu-ray + DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Rio Bravo",
    "type": "movie",
    "tmdbId": 301,
    "poster": "https://image.tmdb.org/t/p/w500/4gI4KKmoi0d3yfsF71YU3S0I5t8.jpg",
    "year": "1959",
    "runtime": "141m",
    "genre": "Western / Drama",
    "director": "Howard Hawks",
    "cast": "John Wayne, Dean Martin, Ricky Nelson, Angie Dickinson, Walter Brennan, Ward Bond",
    "synopsis": "A small-town sheriff in the American West enlists the help of a disabled man, a drunk, and a young gunfighter in his efforts to hold in jail the brother of the local bad guy.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "NR",
    "tmdbTitle": "Rio Bravo"
  },
  {
    "title": "Rise of the Planet of the Apes",
    "type": "movie",
    "tmdbId": 61791,
    "poster": "https://image.tmdb.org/t/p/w500/oqA45qMyyo1TtrnVEBKxqmTPhbN.jpg",
    "year": "2011",
    "runtime": "105m",
    "genre": "Thriller / Action / Drama / Science Fiction",
    "director": "Rupert Wyatt",
    "cast": "Andy Serkis, James Franco, Freida Pinto, John Lithgow, Brian Cox, Tom Felton",
    "synopsis": "A highly intelligent chimpanzee named Caesar has been living a peaceful suburban life ever since he was born. But when he gets taken to a cruel primate facility, Caesar decides to revolt against those who have harmed him.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Rise of the Planet of the Apes"
  },
  {
    "title": "Road House",
    "type": "movie",
    "tmdbId": 10135,
    "poster": "https://image.tmdb.org/t/p/w500/n7Ra0BRYQVn47kiqOMyS8vdY0QS.jpg",
    "year": "1989",
    "runtime": "114m",
    "genre": "Action / Thriller",
    "director": "Rowdy Herrington",
    "cast": "Patrick Swayze, Kelly Lynch, Sam Elliott, Ben Gazzara, Marshall R. Teague, Julie Michaels",
    "synopsis": "The Double Deuce is the meanest, loudest and rowdiest bar south of the Mason-Dixon Line, and Dalton has been hired to clean it up. He might not look like much, but the Ph.D.-educated bouncer proves he's more than capable – busting the heads of troublemakers and turning the roadhouse into a jumping hot spot. But Dalton's romance with the gorgeous Dr. Clay puts him on the bad side of cutthroat local big shot Brad Wesley.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "Road House",
    "rated": "R"
  },
  {
    "title": "Road Trip",
    "tmdbTitle": "Road Trip",
    "type": "movie",
    "tmdbId": 9285,
    "poster": "https://image.tmdb.org/t/p/w500/jee4eY5tZprI0V18S6PXUloBzSk.jpg",
    "year": "2000",
    "runtime": "93m",
    "genre": "Comedy / Adventure",
    "director": "Todd Phillips",
    "cast": "Breckin Meyer, Seann William Scott, Amy Smart, Paulo Costanzo, DJ Qualls, Rachel Blanchard",
    "synopsis": "After a student at the University of Ithaca films his one-night stand with a beautiful sorority girl, he discovers one of his friends has accidentally mailed the homemade sex tape to his girlfriend in Austin. In a frenzy, he must borrow a car and hit the road in a desperate bid to intercept the tape.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Robin Hood",
    "tmdbTitle": "Robin Hood",
    "type": "movie",
    "tmdbId": 11886,
    "poster": "https://image.tmdb.org/t/p/w500/x9AvkYek0bGdxQSZ8W3lAjGrREm.jpg",
    "year": "1973",
    "runtime": "83m",
    "genre": "Animation / Family / Adventure",
    "director": "Wolfgang Reitherman",
    "cast": "Brian Bedford, Phil Harris, Andy Devine, Monica Evans, Peter Ustinov, Terry-Thomas",
    "synopsis": "With King Richard off to the Crusades, Prince John and his slithering minion, Sir Hiss, set about taxing Nottingham's citizens with support from the corrupt sheriff - and staunch opposition by the wily Robin Hood and his band of merry men.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Robin Hood: Prince of Thieves",
    "tmdbTitle": "Robin Hood: Prince of Thieves",
    "type": "movie",
    "tmdbId": 8367,
    "poster": "https://image.tmdb.org/t/p/w500/hbRnWUNJkKKVN5mkcuC5ooqjE4e.jpg",
    "year": "1991",
    "runtime": "143m",
    "genre": "Action / Adventure / Drama",
    "director": "Kevin Reynolds",
    "cast": "Kevin Costner, Morgan Freeman, Mary Elizabeth Mastrantonio, Christian Slater, Alan Rickman, Geraldine McEwan",
    "synopsis": "Nobleman crusader Robin of Locksley breaks out of a Jerusalem prison with the help of Moorish fellow prisoner Azeem and travels back home to England. But upon arrival he discovers his dead father in the ruins of his family estate, killed by the vicious sheriff of Nottingham, Robin and Azeem join forces with outlaws Little John and Will Scarlett to save the kingdom from the sheriff's villainy.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Robots",
    "tmdbTitle": "Robots",
    "type": "movie",
    "tmdbId": 9928,
    "poster": "https://image.tmdb.org/t/p/w500/fnKCh67l2DDG9NxxIlk9IpsXQ99.jpg",
    "year": "2005",
    "runtime": "90m",
    "genre": "Animation / Comedy / Family / Science Fiction",
    "director": "Chris Wedge",
    "cast": "Ewan McGregor, Halle Berry, Greg Kinnear, Mel Brooks, Drew Carey, Amanda Bynes",
    "synopsis": "Rodney Copperbottom is a young robot inventor who dreams of making the world a better place, until the evil Ratchet takes over Bigweld Industries. Now, Rodney's dreams – and those of his friends – are in danger of becoming obsolete.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "PG"
  },
  {
    "title": "Rock of Ages",
    "type": "movie",
    "tmdbId": 80585,
    "poster": "https://image.tmdb.org/t/p/w500/oVeE2QTUb14jPU2lYEGPE3s8T9j.jpg",
    "year": "2012",
    "runtime": "123m",
    "genre": "Comedy / Drama / Romance / Music",
    "director": "Adam Shankman",
    "cast": "Julianne Hough, Diego Boneta, Alec Baldwin, Tom Cruise, Russell Brand, Malin Akerman",
    "synopsis": "A small town girl and a city boy meet on the Sunset Strip, while pursuing their Hollywood dreams.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [],
    "rated": "PG-13",
    "tmdbTitle": "Rock of Ages"
  },
  {
    "title": "Rock Star",
    "type": "movie",
    "tmdbId": 12508,
    "poster": "https://image.tmdb.org/t/p/w500/8pRMweo9WA1MvYOLsD2hWyFpZ1V.jpg",
    "year": "2001",
    "runtime": "105m",
    "genre": "Music / Drama / Comedy",
    "director": "Stephen Herek",
    "cast": "Mark Wahlberg, Jennifer Aniston, Dominic West, Jason Bonham, Jeff Pilson, Zakk Wylde",
    "synopsis": "A wannabe rock star who fronts a Pennsylvania-based tribute band is devastated when his bandmates kick him out of the group he founded. Things begin to look up for Izzy when he is asked to join Steel Dragon, the heavy metal rockers he had been imitating for so long. This film is loosely based on the true story of the band Judas Priest.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Rock Star"
  },
  {
    "title": "Rocky",
    "tmdbTitle": "Rocky",
    "type": "movie",
    "tmdbId": 1366,
    "poster": "https://image.tmdb.org/t/p/w500/xSI0dbKLDETwhiVUy6hGE8KXUln.jpg",
    "year": "1976",
    "runtime": "120m",
    "genre": "Drama",
    "director": "John G. Avildsen",
    "cast": "Sylvester Stallone, Talia Shire, Burt Young, Carl Weathers, Burgess Meredith, Thayer David",
    "synopsis": "Rocky Balboa is a Philadelphia club fighter who seems to be going nowhere. But when a stroke of fate puts him in the ring with a world heavyweight champion, Rocky knows that it's his one shot at the big time — a once-in-a-lifetime opportunity to go the distance and come out a winner!",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "rated": "PG"
  },
  {
    "title": "Rocky Balboa",
    "tmdbTitle": "Rocky Balboa",
    "type": "movie",
    "tmdbId": 1246,
    "poster": "https://image.tmdb.org/t/p/w500/byBlJvZwCqgtIwrZNv0pyE974jC.jpg",
    "year": "2006",
    "runtime": "102m",
    "genre": "Drama / Family / Action",
    "director": "Sylvester Stallone",
    "cast": "Sylvester Stallone, Burt Young, Antonio Tarver, Geraldine Hughes, Milo Ventimiglia, Tony Burton",
    "synopsis": "When he loses a highly publicized virtual boxing match to ex-champ Rocky Balboa, reigning heavyweight titleholder Mason Dixon retaliates by challenging the Italian Stallion to a 10-round exhibition bout. To the surprise of his son and friends, Rocky agrees to come out of retirement and face an opponent who's faster, stronger and thirty years his junior. Rocky takes on Dixon in what will become the greatest fight in boxing history!",
    "physical": [
      "DVD",
      "4K UHD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "PG"
  },
  {
    "title": "Rocky II",
    "tmdbTitle": "Rocky II",
    "type": "movie",
    "tmdbId": 1367,
    "poster": "https://image.tmdb.org/t/p/w500/nMaiiu0CzT77U4JZkUYV7KqdAjK.jpg",
    "year": "1979",
    "runtime": "119m",
    "genre": "Drama / Action",
    "director": "Sylvester Stallone",
    "cast": "Sylvester Stallone, Talia Shire, Burt Young, Carl Weathers, Burgess Meredith, Tony Burton",
    "synopsis": "After Rocky goes the distance with champ Apollo Creed, both try to put the fight behind them and move on. Rocky settles down with Adrian but can't put his life together outside the ring, while Creed seeks a rematch to restore his reputation. Soon enough, the \"Master of Disaster\" and the \"Italian Stallion\" are set on a collision course for a climactic battle that is brutal and unforgettable.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "rated": "PG"
  },
  {
    "title": "Rocky III",
    "tmdbTitle": "Rocky III",
    "type": "movie",
    "tmdbId": 1371,
    "poster": "https://image.tmdb.org/t/p/w500/uqw16i2kmwVqkJHzjzbDU4xZ0Pl.jpg",
    "year": "1982",
    "runtime": "100m",
    "genre": "Drama / Action",
    "director": "Sylvester Stallone",
    "cast": "Sylvester Stallone, Talia Shire, Burt Young, Carl Weathers, Mr. T, Burgess Meredith",
    "synopsis": "Following Rocky Balboa's intense battle with his most powerful adversary yet – the ferocious Clubber Lang – Rocky joins forces with former rival Apollo Creed in an effort to get back his fighting spirit.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "rated": "PG"
  },
  {
    "title": "Rocky IV",
    "tmdbTitle": "Rocky IV",
    "type": "movie",
    "tmdbId": 1374,
    "poster": "https://image.tmdb.org/t/p/w500/2MHUit4H6OK5adcOjnCN6suCKOl.jpg",
    "year": "1985",
    "runtime": "91m",
    "genre": "Drama / Action",
    "director": "Sylvester Stallone",
    "cast": "Sylvester Stallone, Dolph Lundgren, Carl Weathers, Talia Shire, Burt Young, Brigitte Nielsen",
    "synopsis": "Rocky Balboa holds the world heavyweight championship, but a new challenger has stepped forward: Drago, a six-foot-four, 261-pound fighter who has the backing of the Soviet Union. This time, Rocky's training regimen takes him to Siberia, where he prepares for a globally televised match in the heart of Moscow. But nothing can truly prepare him for what he's about to face – a fight to the finish, in which he must defend not only himself, but also the honor of his country!",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Rocky V",
    "tmdbTitle": "Rocky V",
    "type": "movie",
    "tmdbId": 1375,
    "poster": "https://image.tmdb.org/t/p/w500/tevHaVxtrMTaUi8f3YjLWYSSY8A.jpg",
    "year": "1990",
    "runtime": "104m",
    "genre": "Drama / Action",
    "director": "John G. Avildsen",
    "cast": "Sylvester Stallone, Talia Shire, Burt Young, Richard Gant, Tommy Morrison, Sage Stallone",
    "synopsis": "A lifetime of taking shots has ended Rocky’s career, and a crooked accountant has left him broke. Inspired by the memory of his trainer, however, Rocky finds glory in training and takes on an up-and-coming boxer.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Role Models",
    "type": "movie",
    "tmdbId": 15373,
    "poster": "https://image.tmdb.org/t/p/w500/ki79dSjh6Rr51xrsz4dT04UGxSU.jpg",
    "year": "2008",
    "runtime": "99m",
    "genre": "Comedy",
    "director": "David Wain",
    "cast": "Seann William Scott, Paul Rudd, Christopher Mintz-Plasse, Bobb'e J. Thompson, Elizabeth Banks, Jane Lynch",
    "synopsis": "Two salesmen trash a company truck on an energy drink-fueled bender. Upon their arrest, the court gives them a choice: do hard time or spend 150 service hours with a mentorship program. After one day with the kids, however, jail doesn't look half bad.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Role Models"
  },
  {
    "title": "Roman Holiday",
    "tmdbTitle": "Roman Holiday",
    "type": "movie",
    "tmdbId": 804,
    "poster": "https://image.tmdb.org/t/p/w500/8lI9dmz1RH20FAqltkGelY1v4BE.jpg",
    "year": "1953",
    "runtime": "119m",
    "genre": "Romance / Comedy / Drama / Rom-Com",
    "rated": "G",
    "director": "William Wyler",
    "cast": "Gregory Peck, Audrey Hepburn, Eddie Albert, Hartley Power, Harcourt Williams, Margaret Rawlings",
    "synopsis": "Overwhelmed by her suffocating schedule, touring European princess Ann takes off for a night while in Rome. When a sedative she took from her doctor kicks in, however, she falls asleep on a park bench and is found by an American reporter, Joe Bradley, who takes her back to his apartment for safety. At work the next morning, Joe finds out Ann's regal identity and bets his editor he can get exclusive interview with her, but romance soon gets in the way.",
    "physical": [],
    "digital": [
      "Fandango"
    ]
  },
  {
    "title": "Rookie of the Year",
    "type": "movie",
    "tmdbId": 21845,
    "poster": "https://image.tmdb.org/t/p/w500/9If8XnhBdEbQ2Q0ggAQC92CptjU.jpg",
    "year": "1993",
    "runtime": "103m",
    "genre": "Family / Comedy",
    "director": "Daniel Stern",
    "cast": "Thomas Ian Nicholas, Gary Busey, Amy Morton, Patrick LaBrecque, Robert Hy Gorman, Bruce Altman",
    "synopsis": "12-year-old Henry Rowengartner, whose late father was a minor league baseball player, grew up dreaming of playing baseball, despite his physical shortcomings. After Henry's arm is broken while trying to catch a baseball at school, the tendon in that arm heals too tightly, allowing Henry to throw pitches that are as fast as 103 mph. Henry is spotted at nearby Wrigley Field by Larry \"Fish\" Fisher, the general manager of the struggling Chicago Cubs, after Henry throws an opponent's home-run ball all the way from the outfield bleachers back to the catcher, and it seems that Henry may be the pitcher that team owner Bob Carson has been praying for.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "baseball"
    ],
    "rated": "PG",
    "tmdbTitle": "Rookie of the Year"
  },
  {
    "title": "Rounders",
    "type": "movie",
    "tmdbId": 10220,
    "poster": "https://image.tmdb.org/t/p/w500/mqbMwYGwIChnaCO55h7v8DG8Wwy.jpg",
    "year": "1998",
    "runtime": "121m",
    "genre": "Drama / Crime",
    "director": "John Dahl",
    "cast": "Matt Damon, Edward Norton, John Turturro, Gretchen Mol, John Malkovich, Famke Janssen",
    "synopsis": "Poker addict Mike McDermott knows the game inside out, but loses his money one night in a game to Russian-American gangster Teddy KGB. Promising his partner Jo he'll give up, he meets up with best friend Lester 'Worm' Murphy, just out of prison and owing lots of money to the wrong kind of people. McDermott becomes his co-guarantor and now there's only one way to raise the money, the pair have to get back into the game.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Prime"
    ],
    "rated": "R",
    "tmdbTitle": "Rounders"
  },
  {
    "title": "Rudolph the Red-Nosed Reindeer",
    "type": "movie",
    "tmdbId": 13382,
    "poster": "https://image.tmdb.org/t/p/w500/xjAElUhXuc7zFJPj3qUHjcySNsE.jpg",
    "year": "1964",
    "runtime": "52m",
    "genre": "Animation / Family / Adventure / Fantasy",
    "director": "Larry Roemer",
    "cast": "Burl Ives, Billie Mae Richards, Larry D. Mann, Paul Soles, Stan Francis, Alfie Scopp",
    "synopsis": "Sam the snowman tells us the story of a young red-nosed reindeer who, after being ousted from the reindeer games because of his glowing nose, teams up with Hermey, an elf who wants to be a dentist, and Yukon Cornelius, the prospector. They run into the Abominable Snowman and find a whole island of misfit toys. Rudolph vows to see if he can get Santa to help the toys, and he goes back to the North Pole on Christmas Eve. But Santa's sleigh is fogged in. But when Santa looks over Rudolph, he gets a very bright idea...",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated",
      "christmas"
    ],
    "tmdbTitle": "Rudolph the Red-Nosed Reindeer",
    "rated": "G"
  },
  {
    "title": "Rudy",
    "type": "movie",
    "tmdbId": 14534,
    "poster": "https://image.tmdb.org/t/p/w500/fAbfTCRpjHe2rprXBly55KL1dL9.jpg",
    "year": "1993",
    "runtime": "114m",
    "genre": "Drama / History",
    "director": "David Anspaugh",
    "cast": "Sean Astin, Jon Favreau, Ned Beatty, Lili Taylor, Charles S. Dutton, Vince Vaughn",
    "synopsis": "Rudy grew up in a steel mill town where most people ended up working, but wanted to play football at Notre Dame instead. There were only a couple of problems. His grades were a little low, his athletic skills were poor, and he was only half the size of the other players. But he had the drive and the spirit of 5 people and has set his sights upon joining the team.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG",
    "tmdbTitle": "Rudy"
  },
  {
    "title": "Runaway Bride",
    "type": "movie",
    "tmdbId": 4806,
    "poster": "https://image.tmdb.org/t/p/w500/wzivR0yWJStVdhcl0A5rQvVdTQ7.jpg",
    "year": "1999",
    "runtime": "116m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Garry Marshall",
    "cast": "Julia Roberts, Richard Gere, Joan Cusack, Héctor Elizondo, Rita Wilson, Paul Dooley",
    "synopsis": "Having already left three grooms at the altar, Maggie Carpenter is branded \"the runaway bride\" by jaded New York journalist Ike Graham. But, after his facts are called into question, Ike races to Maggie's hometown to save his reputation and report on her upcoming fourth trip down the aisle – during which he's convinced she'll run again. Though he's there on a muckraking mission, Ike can't help but fall for this breathtaking heartbreaker.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "Runaway Bride",
    "rated": "PG"
  },
  {
    "title": "Runaway Jury",
    "type": "movie",
    "tmdbId": 11329,
    "poster": "https://image.tmdb.org/t/p/w500/hpBot7sqaskTdZS264c7hOhGiQ0.jpg",
    "year": "2003",
    "runtime": "127m",
    "genre": "Drama / Thriller",
    "director": "Gary Fleder",
    "cast": "John Cusack, Gene Hackman, Dustin Hoffman, Rachel Weisz, Bruce Davison, Bruce McGill",
    "synopsis": "After a workplace shooting in New Orleans, a trial against the gun manufacturer pits lawyer Wendell Rohr against shady jury consultant Rankin Fitch, who uses illegal means to stack the jury with people sympathetic to the defense. But when juror Nicholas Easter and his girlfriend Marlee reveal their ability to sway the jury into delivering any verdict they want, a high-stakes cat-and-mouse game begins.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "Runaway Jury"
  },
  {
    "title": "Rundown, The",
    "tmdbTitle": "The Rundown",
    "type": "movie",
    "tmdbId": 10159,
    "poster": "https://image.tmdb.org/t/p/w500/cwNeP2fz0vqNhmKIcSgLD0xc6g2.jpg",
    "year": "2003",
    "runtime": "104m",
    "genre": "Adventure / Action / Comedy / Thriller",
    "director": "Peter Berg",
    "cast": "Dwayne Johnson, Seann William Scott, Rosario Dawson, Christopher Walken, Ewen Bremner, Jon Gries",
    "synopsis": "When Travis, the mouthy son of a criminal, disappears in the Amazon in search of a treasured artifact, his father sends in Beck, who becomes Travis's rival for the affections of Mariana, a mysterious Brazilian woman. With his steely disposition, Beck is a man of few words -- but it takes him all the discipline he can muster to work with Travis to nab a tyrant who's after the same treasure.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Running Man, The",
    "tmdbTitle": "The Running Man",
    "type": "movie",
    "tmdbId": 865,
    "poster": "https://image.tmdb.org/t/p/w500/GTAUOhO4BN0peJVvxGEQydJvUO.jpg",
    "year": "1987",
    "runtime": "101m",
    "genre": "Action / Thriller / Science Fiction",
    "director": "Paul Michael Glaser",
    "cast": "Arnold Schwarzenegger, Richard Dawson, María Conchita Alonso, Yaphet Kotto, Jim Brown, Jesse Ventura",
    "synopsis": "By 2017, the global economy has collapsed and U.S. society has become a totalitarian police state, censoring all cultural activity. The government pacifies the populace by broadcasting a number of game shows in which convicted criminals fight for their lives, including the gladiator-style The Running Man, hosted by the ruthless Damon Killian, where “runners” attempt to evade “stalkers” and certain death for a chance to be pardoned and set free.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "S.W.A.T.",
    "tmdbTitle": "S.W.A.T.",
    "type": "movie",
    "tmdbId": 9257,
    "poster": "https://image.tmdb.org/t/p/w500/bon63yPVIgUFLP2653Dg9GCOJLJ.jpg",
    "year": "2003",
    "runtime": "117m",
    "genre": "Action / Thriller / Crime",
    "director": "Clark Johnson",
    "cast": "Samuel L. Jackson, Colin Farrell, Michelle Rodriguez, LL Cool J, Josh Charles, Jeremy Renner",
    "synopsis": "Hondo Harrelson recruits Jim Street to join an elite unit of the Los Angeles Police Department. Together they seek out more members, including tough Deke Kay and single mom Chris Sanchez. The team's first big assignment is to escort crime boss Alex Montel to prison. It seems routine, but when Montel offers a huge reward to anyone who can break him free, criminals of various stripes step up for the prize.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Sabrina",
    "tmdbTitle": "Sabrina",
    "type": "movie",
    "tmdbId": 6620,
    "poster": "https://image.tmdb.org/t/p/w500/e1Po9NDrH7IJZhv89467gJH5FS0.jpg",
    "year": "1954",
    "runtime": "114m",
    "genre": "Comedy / Romance / Drama / Rom-Com",
    "rated": "NR",
    "director": "Billy Wilder",
    "cast": "Humphrey Bogart, Audrey Hepburn, William Holden, Walter Hampden, John Williams, Martha Hyer",
    "synopsis": "After two years in Paris, chauffeur's daughter Sabrina returns home elegantly transformed and immediately catches the attention of David, the playboy son of her father's rich employers. David woos and wins Sabrina, who has always been in love with him, however their romance is threatened by David's serious older brother Linus, who runs the family business and is relying on David to marry an heiress in order for a crucial merger to take place.",
    "physical": [],
    "digital": [
      "Fandango"
    ]
  },
  {
    "title": "Safe",
    "tmdbTitle": "Safe",
    "type": "movie",
    "tmdbId": 72387,
    "poster": "https://image.tmdb.org/t/p/w500/kOCpkoMUVae9UIf85gO71SyjLbW.jpg",
    "year": "2012",
    "runtime": "94m",
    "genre": "Action / Crime / Thriller",
    "rated": "R",
    "director": "Boaz Yakin",
    "cast": "Jason Statham, Chris Sarandon, James Hong, Catherine Chan, Robert John Burke, Anson Mount",
    "synopsis": "After a former elite agent rescues a 12-year-old Chinese girl who's been abducted, they find themselves in the middle of a standoff between Triads, the Russian Mafia and high-level corrupt New York City politicians and police.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Salt",
    "tmdbTitle": "Salt",
    "type": "movie",
    "tmdbId": 27576,
    "poster": "https://image.tmdb.org/t/p/w500/ppXyhOe8UCEOrBRSYqE3SkHwrcR.jpg",
    "year": "2010",
    "runtime": "100m",
    "genre": "Action / Mystery / Thriller",
    "director": "Phillip Noyce",
    "cast": "Angelina Jolie, Liev Schreiber, Chiwetel Ejiofor, Daniel Olbrychski, August Diehl, Daniel Pearce",
    "synopsis": "As a CIA officer, Evelyn Salt swore an oath to duty, honor, and country. Her loyalty will be tested when a Russian defector accuses her of being a Russian sleeper spy. She goes on the run, using all her skills and years of experience as a covert operative to elude capture, protect her husband, and stay one step ahead of her colleagues at the CIA. Her efforts to prove her innocence only serve to cast doubt on her motives, as the hunt to uncover the truth behind her identity continues and the question remains: \"Who is Salt?\"",
    "physical": [
      "Blu-ray"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Sandlot, The",
    "type": "movie",
    "tmdbId": 11528,
    "poster": "https://image.tmdb.org/t/p/w500/7PYqz0viEuW8qTvuGinUMjDWMnj.jpg",
    "year": "1993",
    "runtime": "101m",
    "genre": "Family / Comedy / Drama",
    "director": "David Mickey Evans",
    "cast": "Tom Guiry, Mike Vitar, Patrick Renna, Chauncey Leopardi, Marty York, Brandon Quintin Adams",
    "synopsis": "During a summer of friendship and adventure, one boy becomes a part of the gang, nine boys become a team and their leader becomes a legend by confronting the terrifying mystery beyond the right field wall.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "baseball"
    ],
    "rated": "PG",
    "tmdbTitle": "The Sandlot"
  },
  {
    "title": "Santa Clause 2, The",
    "tmdbTitle": "The Santa Clause 2",
    "type": "movie",
    "tmdbId": 9021,
    "poster": "https://image.tmdb.org/t/p/w500/2EAMkz0z1pbr9weOY1Y7buy2AxV.jpg",
    "year": "2002",
    "runtime": "104m",
    "genre": "Fantasy / Comedy / Family",
    "director": "Michael Lembeck",
    "cast": "Tim Allen, Judge Reinhold, Wendy Crewson, Elizabeth Mitchell, David Krumholtz, Eric Lloyd",
    "synopsis": "Better watch out! The big guy in red is coming to town once again. This time, Scott Calvin -- also known as Santa Claus -- finds out there's an obscure clause in his contract requiring him to take on a wife. He has to leave the North Pole to fulfill his obligations, or else he'll be forced to give up his Yuletide gig.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "christmas"
    ],
    "rated": "G"
  },
  {
    "title": "Santa Clause 3, The",
    "tmdbTitle": "The Santa Clause 3: The Escape Clause",
    "type": "movie",
    "tmdbId": 13767,
    "poster": "https://image.tmdb.org/t/p/w500/pvaWMSRzRwtcxyHKNLX6phiQp8d.jpg",
    "year": "2006",
    "runtime": "92m",
    "genre": "Comedy / Family / Adventure",
    "director": "Michael Lembeck",
    "cast": "Tim Allen, Elizabeth Mitchell, Judge Reinhold, Wendy Crewson, Ann-Margret, Eric Lloyd",
    "synopsis": "Now that Santa and Mrs. Claus have the North Pole running smoothly, the Counsel of Legendary Figures has called an emergency meeting on Christmas Eve! The evil Jack Frost has been making trouble, looking to take over the holiday! So he launches a plan to sabotage the toy factory and compel Scott to invoke the little-known Escape Clause and wish he'd never become Santa.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "christmas"
    ],
    "rated": "G"
  },
  {
    "title": "Santa Clause, The",
    "tmdbTitle": "The Santa Clause",
    "type": "movie",
    "tmdbId": 11395,
    "poster": "https://image.tmdb.org/t/p/w500/hvV2rI60qOYELT7tHHLpxtafnBZ.jpg",
    "year": "1994",
    "runtime": "97m",
    "genre": "Fantasy / Drama / Comedy / Family",
    "director": "John Pasquin",
    "cast": "Tim Allen, Judge Reinhold, Wendy Crewson, Eric Lloyd, David Krumholtz, Larry Brandenburg",
    "synopsis": "On Christmas Eve, divorced dad Scott Calvin and his son discover Santa Claus has fallen off their roof. When Scott takes the reins of the magical sleigh, he finds he is now the new Santa, and must convince a world of disbelievers, including himself.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "christmas"
    ],
    "rated": "PG"
  },
  {
    "title": "Save the Last Dance",
    "tmdbTitle": "Save the Last Dance",
    "type": "movie",
    "tmdbId": 9816,
    "poster": "https://image.tmdb.org/t/p/w500/sV8GIxT3BjHIiwgKUNwk1S8VSLa.jpg",
    "year": "2001",
    "runtime": "113m",
    "genre": "Drama / Family / Romance / Music",
    "director": "Thomas Carter",
    "cast": "Julia Stiles, Sean Patrick Thomas, Kerry Washington, Fredro Starr, Terry Kinney, Bianca Lawson",
    "synopsis": "After the death of her mother, Sara moves to the South Side of Chicago to live with her father and gets transferred to a majority-black school. Her life takes a turn for the better when befriends Chenille and her brother Derek, who helps her with her dancing skills.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Saved by the Bell - The Complete Collection",
    "tmdbTitle": "Saved by the Bell",
    "type": "tv",
    "tmdbId": 4345,
    "poster": "https://image.tmdb.org/t/p/w500/9YC576fs6XQR2pfPDJn4kcmG8T5.jpg",
    "year": "1989",
    "runtime": "23m",
    "genre": "Family / Comedy",
    "director": "Sam Bobrick",
    "cast": "Mark-Paul Gosselaar, Mario López, Dustin Diamond, Lark Voorhies, Dennis Haskins",
    "synopsis": "Lovable schemer Zack Morris leads his pals on adventures at California's Bayside High School. The friends navigate relationships, final exams, school dances, breakups and more while frequently frustrating their principal, Mr. Richard Belding, who does his best to keep them in check.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-G"
  },
  {
    "title": "Saw",
    "type": "movie",
    "tmdbId": 176,
    "poster": "https://image.tmdb.org/t/p/w500/rLNSOudrayDBo1uqXjrhxcjODIC.jpg",
    "year": "2004",
    "runtime": "103m",
    "genre": "Horror / Mystery / Crime",
    "director": "James Wan",
    "cast": "Tobin Bell, Cary Elwes, Leigh Whannell, Danny Glover, Monica Potter, Ken Leung",
    "synopsis": "Two men wake up to find themselves shackled in a grimy, abandoned bathroom. As they struggle to comprehend their predicament, they discover a disturbing tape left behind by the sadistic mastermind known as Jigsaw. With a chilling voice and cryptic instructions, Jigsaw informs them that they must partake in a gruesome game in order to secure their freedom.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Saw"
  },
  {
    "title": "Saw II",
    "type": "movie",
    "tmdbId": 215,
    "poster": "https://image.tmdb.org/t/p/w500/gTnaTysN8HsvVQqTRUh8m35mmUA.jpg",
    "year": "2005",
    "runtime": "93m",
    "genre": "Horror",
    "director": "Darren Lynn Bousman",
    "cast": "Tobin Bell, Donnie Wahlberg, Shawnee Smith, Erik Knudsen, Franky G, Glenn Plummer",
    "synopsis": "The chilling and relentless Jigsaw killer returns to terrorize the city once again. When a gruesome murder victim emerges with unmistakable traces of Jigsaw's sinister methods, Detective Eric Matthews is thrust into a high-stakes investigation. To his surprise, apprehending Jigsaw seems almost too easy, but what he doesn't realize is that being caught is merely another piece of Jigsaw's intricate puzzle.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Saw II"
  },
  {
    "title": "Saw III",
    "type": "movie",
    "tmdbId": 214,
    "poster": "https://image.tmdb.org/t/p/w500/4iO9n24Rb10peXV0JH2EldIOrAp.jpg",
    "year": "2006",
    "runtime": "108m",
    "genre": "Horror / Thriller / Crime",
    "director": "Darren Lynn Bousman",
    "cast": "Tobin Bell, Shawnee Smith, Angus Macfadyen, Bahar Soomekh, Donnie Wahlberg, Dina Meyer",
    "synopsis": "Jigsaw has disappeared. Along with his new apprentice Amanda, the puppet-master behind the cruel, intricate games that have terrified a community and baffled police has once again eluded capture and vanished. While city detectives scramble to locate him, Doctor Lynn Denlon and Jeff Reinhart are unaware that they are about to become the latest pawns on his vicious chessboard.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Saw III"
  },
  {
    "title": "Saw IV",
    "type": "movie",
    "tmdbId": 663,
    "poster": "https://image.tmdb.org/t/p/w500/ku1QdCXOU4ckz3zxLLlis8MIJVm.jpg",
    "year": "2007",
    "runtime": "93m",
    "genre": "Horror / Thriller / Crime",
    "director": "Darren Lynn Bousman",
    "cast": "Tobin Bell, Costas Mandylor, Scott Patterson, Betsy Russell, Lyriq Bent, Athena Karkanis",
    "synopsis": "Despite Jigsaw's death, and in order to save the lives of two of his colleagues, Lieutenant Rigg is forced to take part in a new game, which promises to test him to the limit.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Saw IV"
  },
  {
    "title": "Scarface",
    "type": "movie",
    "tmdbId": 111,
    "poster": "https://image.tmdb.org/t/p/w500/iQ5ztdjvteGeboxtmRdXEChJOHh.jpg",
    "year": "1983",
    "runtime": "170m",
    "genre": "Action / Crime / Drama",
    "director": "Brian De Palma",
    "cast": "Al Pacino, Steven Bauer, Michelle Pfeiffer, Mary Elizabeth Mastrantonio, Robert Loggia, Miriam Colon",
    "synopsis": "After getting a green card in exchange for assassinating a Cuban government official, Tony Montana stakes a claim on the drug trade in Miami. Viciously murdering anyone who stands in his way, Tony eventually becomes the biggest drug lord in the state, controlling nearly all the cocaine that comes through Miami. But increased pressure from the police, wars with Colombian drug cartels and his own drug-fueled paranoia serve to fuel the flames of his eventual downfall.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Scarface"
  },
  {
    "title": "Schindler's List",
    "tmdbTitle": "Schindler's List",
    "type": "movie",
    "tmdbId": 424,
    "poster": "https://image.tmdb.org/t/p/w500/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg",
    "year": "1993",
    "runtime": "195m",
    "genre": "Drama / History / War",
    "director": "Steven Spielberg",
    "cast": "Liam Neeson, Ben Kingsley, Ralph Fiennes, Caroline Goodall, Jonathan Sagall, Embeth Davidtz",
    "synopsis": "The true story of how businessman Oskar Schindler saved over a thousand Jewish lives from the Nazis while they worked as slaves in his factory during World War II.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "School for Scoundrels",
    "tmdbTitle": "School for Scoundrels",
    "type": "movie",
    "tmdbId": 9842,
    "poster": "https://image.tmdb.org/t/p/w500/ffudFsgDUBfxbesYELDIrNtKdkz.jpg",
    "year": "2006",
    "runtime": "100m",
    "genre": "Comedy / Romance",
    "director": "Todd Phillips",
    "cast": "Jon Heder, Billy Bob Thornton, Jacinda Barrett, Sarah Silverman, Michael Clarke Duncan, David Cross",
    "synopsis": "In the hope of winning the woman of his dreams, Amanda, lovelorn meter-reader Roger Wadell enrolls in a secret confidence-building class. The course's title takes on much more meaning when he discovers that his egomaniacal professor Dr. P also wants the same woman. They begin a fierce rivalry that quickly spirals out of control, their pranks and insults get uglier as they try to prove who is the ultimate guy's guy.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Score, The",
    "tmdbTitle": "The Score",
    "type": "movie",
    "tmdbId": 11371,
    "poster": "https://image.tmdb.org/t/p/w500/fsb4m9XW59mei8GKznvI3lLzcfp.jpg",
    "year": "2001",
    "runtime": "124m",
    "genre": "Action / Crime / Thriller / Mystery / Drama",
    "director": "Frank Oz",
    "cast": "Robert De Niro, Edward Norton, Marlon Brando, Angela Bassett, Gary Farmer, Jamie Harrold",
    "synopsis": "An aging thief hopes to retire and live off his ill-gotten wealth when a young kid convinces him into doing one last heist.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "R"
  },
  {
    "title": "Scorpion King, The",
    "type": "movie",
    "tmdbId": 9334,
    "poster": "https://image.tmdb.org/t/p/w500/aITIsX20tACn6jgtyDcCYpRT216.jpg",
    "year": "2002",
    "runtime": "92m",
    "genre": "Action / Adventure / Fantasy",
    "director": "Chuck Russell",
    "cast": "Dwayne Johnson, Steven Brand, Michael Clarke Duncan, Kelly Hu, Bernard Hill, Grant Heslov",
    "synopsis": "In ancient Egypt, peasant Mathayus is hired to exact revenge on the powerful Memnon and the sorceress Cassandra, who are ready to overtake Balthazar's village. Amid betrayals, thieves, abductions and more, Mathayus strives to bring justice to his complicated world.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "The Scorpion King"
  },
  {
    "title": "Scout, The",
    "type": "movie",
    "tmdbId": 35233,
    "poster": "https://image.tmdb.org/t/p/w500/a5b1k4wmZShLu1Fo19SzcOJKRlD.jpg",
    "year": "1994",
    "runtime": "101m",
    "genre": "Comedy",
    "director": "Michael Ritchie",
    "cast": "Albert Brooks, Brendan Fraser, Dianne Wiest, Anne Twomey, Lane Smith, Michael Rapaport",
    "synopsis": "When his star recruit botches a Major League Baseball debut, humiliated talent scout Al Percolo gets banished to rural Mexico, where he finds a potential gold mine in the arm of young phenom Steve Nebraska. Soon, the New York Yankees put a $55 million contract on the table—provided a psychiatrist can affirm Nebraska's mental stability.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "baseball"
    ],
    "tmdbTitle": "The Scout",
    "rated": "PG-13"
  },
  {
    "title": "Scream",
    "tmdbTitle": "Scream",
    "type": "movie",
    "tmdbId": 4232,
    "poster": "https://image.tmdb.org/t/p/w500/lr9ZIrmuwVmZhpZuTCW8D9g0ZJe.jpg",
    "year": "1996",
    "runtime": "112m",
    "genre": "Crime / Horror / Mystery",
    "director": "Wes Craven",
    "cast": "Neve Campbell, Skeet Ulrich, Rose McGowan, Matthew Lillard, David Arquette, Courteney Cox",
    "synopsis": "A year after the murder of her mother, a teenage girl is terrorized by a masked killer who targets her and her friends by using scary movies as part of a deadly game.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Scream",
    "tmdbTitle": "Scream",
    "type": "movie",
    "tmdbId": 646385,
    "poster": "https://image.tmdb.org/t/p/w500/nD4M4Bx457ryLuKYpxFwQ2IBJ5w.jpg",
    "year": "2022",
    "runtime": "114m",
    "genre": "Horror / Mystery",
    "rated": "R",
    "director": "Tyler Gillett, Matt Bettinelli-Olpin",
    "cast": "Melissa Barrera, Jenna Ortega, Mason Gooding, Jasmin Savoy Brown, Jack Quaid, Mikey Madison",
    "synopsis": "Twenty-five years after a streak of brutal murders shocked the quiet town of Woodsboro, a new killer has donned the Ghostface mask and begins targeting a group of teenagers to resurrect secrets from the town’s deadly past.",
    "physical": [],
    "digital": [
      "Fandango"
    ]
  },
  {
    "title": "Scream 2",
    "tmdbTitle": "Scream 2",
    "type": "movie",
    "tmdbId": 4233,
    "poster": "https://image.tmdb.org/t/p/w500/dORlVasiaDkJXTqt9bdH7nFNs6C.jpg",
    "year": "1997",
    "runtime": "120m",
    "genre": "Horror / Mystery",
    "director": "Wes Craven",
    "cast": "Neve Campbell, Courteney Cox, David Arquette, Jerry O'Connell, Elise Neal, Timothy Olyphant",
    "synopsis": "Two years after the Woodsboro murders, Sidney Prescott acclimates to college life while someone donning the Ghostface costume begins a new string of killings.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Scream 3",
    "tmdbTitle": "Scream 3",
    "type": "movie",
    "tmdbId": 4234,
    "poster": "https://image.tmdb.org/t/p/w500/qpH8ToZVlFD1bakL04LkEKodyDI.jpg",
    "year": "2000",
    "runtime": "116m",
    "genre": "Horror / Mystery",
    "director": "Wes Craven",
    "cast": "Neve Campbell, David Arquette, Courteney Cox, Parker Posey, Patrick Dempsey, Scott Foley",
    "synopsis": "As bodies begin dropping around the Hollywood set of STAB 3, the third film based on the gruesome Woodsboro killings, Sidney and other survivors are once again terrorized by another Ghostface killer.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [],
    "rated": "R"
  },
  {
    "title": "Scream 4",
    "tmdbTitle": "Scream 4",
    "type": "movie",
    "tmdbId": 41446,
    "poster": "https://image.tmdb.org/t/p/w500/3cf8p2qw9qnsaaFWc64AG6U05eT.jpg",
    "year": "2011",
    "runtime": "111m",
    "genre": "Horror / Mystery",
    "director": "Wes Craven",
    "cast": "Neve Campbell, David Arquette, Courteney Cox, Emma Roberts, Hayden Panettiere, Erik Knudsen",
    "synopsis": "Fifteen years after the original Woodsboro murders, Sidney Prescott returns home to promote her new book about surviving trauma, only for a new Ghostface killer to emerge, targeting a new group of teens.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Scream 7",
    "tmdbTitle": "Scream 7",
    "type": "movie",
    "tmdbId": 1159559,
    "poster": "https://image.tmdb.org/t/p/w500/jjyuk0edLiW8vOSnlfwWCCLpbh5.jpg",
    "year": "2026",
    "runtime": "114m",
    "genre": "Horror / Mystery / Crime",
    "rated": "R",
    "director": "Kevin Williamson",
    "cast": "Neve Campbell, Courteney Cox, Isabel May, Jasmin Savoy Brown, Mason Gooding, Roger L. Jackson",
    "synopsis": "When a new Ghostface killer emerges in the quiet town where Sidney Prescott has built a new life, her darkest fears are realized as her daughter becomes the next target. Determined to protect her family, Sidney must face the horrors of her past to put an end to the bloodshed once and for all.",
    "physical": [],
    "digital": [
      "Fandango"
    ]
  },
  {
    "title": "Scream VI",
    "tmdbTitle": "Scream VI",
    "type": "movie",
    "tmdbId": 934433,
    "poster": "https://image.tmdb.org/t/p/w500/wDWwtvkRRlgTiUr6TyLSMX8FCuZ.jpg",
    "year": "2023",
    "runtime": "123m",
    "genre": "Horror / Thriller / Crime",
    "rated": "R",
    "director": "Matt Bettinelli-Olpin, Tyler Gillett",
    "cast": "Melissa Barrera, Jenna Ortega, Jasmin Savoy Brown, Mason Gooding, Jack Champion, Roger L. Jackson",
    "synopsis": "Following the latest Ghostface killings, the four survivors leave Woodsboro behind and start a fresh chapter.",
    "physical": [],
    "digital": [
      "Fandango"
    ]
  },
  {
    "title": "Scrooged",
    "type": "movie",
    "tmdbId": 9647,
    "poster": "https://image.tmdb.org/t/p/w500/uO0znfB2ZzTXA1IS7jkrjNbpkYK.jpg",
    "year": "1988",
    "runtime": "101m",
    "genre": "Fantasy / Comedy / Drama",
    "director": "Richard Donner",
    "cast": "Bill Murray, Karen Allen, John Forsythe, John Glover, Bobcat Goldthwait, Robert Mitchum",
    "synopsis": "Frank Cross is a wildly successful television executive whose cold ambition and curmudgeonly nature has driven away the love of his life. But after firing a staff member on Christmas Eve, Frank is visited by a series of ghosts who give him a chance to re-evaluate his actions and right the wrongs of his past.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "christmas"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Scrooged"
  },
  {
    "title": "Scrubs - Complete Eighth Season",
    "tmdbTitle": "Scrubs",
    "type": "tv",
    "tmdbId": 4556,
    "poster": "https://image.tmdb.org/t/p/w500/w7ri7byEYLdciSZOwWHj6TUAX7j.jpg",
    "year": "2001",
    "runtime": "",
    "genre": "Comedy",
    "director": "Bill Lawrence",
    "cast": "Zach Braff, Donald Faison, John C. McGinley, Eliza Coupe, Kerry Bishé, Michael Mosley",
    "synopsis": "In the unreal world of Sacred Heart Hospital, John \"J.D.\" Dorian learns the ways of medicine, friendship and life.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Scrubs - Complete Fifth Season",
    "tmdbTitle": "Scrubs",
    "type": "tv",
    "tmdbId": 4556,
    "poster": "https://image.tmdb.org/t/p/w500/kOkYdoaxALe62y3CrTF3hLkhg75.jpg",
    "year": "2006",
    "runtime": "",
    "genre": "Comedy",
    "director": "",
    "cast": "Zach Braff, Donald Faison, John C. McGinley, Eliza Coupe, Kerry Bishé, Michael Mosley",
    "synopsis": "In the unreal world of Sacred Heart Hospital, John \"J.D.\" Dorian learns the ways of medicine, friendship and life.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Scrubs - Complete First Season",
    "tmdbTitle": "Scrubs",
    "type": "tv",
    "tmdbId": 4556,
    "poster": "https://image.tmdb.org/t/p/w500/bFJHzVUbbYYKye88OAUX625PgxY.jpg",
    "year": "2001",
    "runtime": "",
    "genre": "Comedy",
    "director": "",
    "cast": "Zach Braff, Donald Faison, John C. McGinley, Eliza Coupe, Kerry Bishé, Michael Mosley",
    "synopsis": "In the unreal world of Sacred Heart Hospital, John \"J.D.\" Dorian learns the ways of medicine, friendship and life.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Scrubs - Complete Fourth Season",
    "tmdbTitle": "Scrubs",
    "type": "tv",
    "tmdbId": 4556,
    "poster": "https://image.tmdb.org/t/p/w500/biEGWjb7HsDo3kfyuBGGKiYobrw.jpg",
    "year": "2004",
    "runtime": "",
    "genre": "Comedy",
    "director": "",
    "cast": "Zach Braff, Donald Faison, John C. McGinley, Eliza Coupe, Kerry Bishé, Michael Mosley",
    "synopsis": "In the unreal world of Sacred Heart Hospital, John \"J.D.\" Dorian learns the ways of medicine, friendship and life.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Scrubs - Complete Ninth Season",
    "tmdbTitle": "Scrubs",
    "type": "tv",
    "tmdbId": 4556,
    "poster": "https://image.tmdb.org/t/p/w500/qJPaN7GEycjVzxY6NJmfUtvQ6yZ.jpg",
    "year": "2009",
    "runtime": "",
    "genre": "Comedy",
    "director": "",
    "cast": "Zach Braff, Donald Faison, John C. McGinley, Eliza Coupe, Kerry Bishé, Michael Mosley",
    "synopsis": "In the unreal world of Sacred Heart Hospital, John \"J.D.\" Dorian learns the ways of medicine, friendship and life.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Scrubs - Complete Second Season",
    "tmdbTitle": "Scrubs",
    "type": "tv",
    "tmdbId": 4556,
    "poster": "https://image.tmdb.org/t/p/w500/57LHwV0PmscdPksuasmY2yv8Zfb.jpg",
    "year": "2002",
    "runtime": "",
    "genre": "Comedy",
    "director": "",
    "cast": "Zach Braff, Donald Faison, John C. McGinley, Eliza Coupe, Kerry Bishé, Michael Mosley",
    "synopsis": "In the unreal world of Sacred Heart Hospital, John \"J.D.\" Dorian learns the ways of medicine, friendship and life.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Scrubs - Complete Seventh Season",
    "tmdbTitle": "Scrubs",
    "type": "tv",
    "tmdbId": 4556,
    "poster": "https://image.tmdb.org/t/p/w500/snnNprjAJH5p7CXQstnBODFJfHH.jpg",
    "year": "2007",
    "runtime": "",
    "genre": "Comedy",
    "director": "",
    "cast": "Zach Braff, Donald Faison, John C. McGinley, Eliza Coupe, Kerry Bishé, Michael Mosley",
    "synopsis": "In the unreal world of Sacred Heart Hospital, John \"J.D.\" Dorian learns the ways of medicine, friendship and life.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Scrubs - Complete Sixth Season",
    "tmdbTitle": "Scrubs",
    "type": "tv",
    "tmdbId": 4556,
    "poster": "https://image.tmdb.org/t/p/w500/hnjN6Xz72PiWgzLXk6tpOpFuIK8.jpg",
    "year": "2006",
    "runtime": "",
    "genre": "Comedy",
    "director": "",
    "cast": "Zach Braff, Donald Faison, John C. McGinley, Eliza Coupe, Kerry Bishé, Michael Mosley",
    "synopsis": "In the unreal world of Sacred Heart Hospital, John \"J.D.\" Dorian learns the ways of medicine, friendship and life.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Scrubs - Complete Third Season",
    "tmdbTitle": "Scrubs",
    "type": "tv",
    "tmdbId": 4556,
    "poster": "https://image.tmdb.org/t/p/w500/ovWXWqyWfASmiJOXD1XnUD60F9B.jpg",
    "year": "2003",
    "runtime": "",
    "genre": "Comedy",
    "director": "",
    "cast": "Zach Braff, Donald Faison, John C. McGinley, Eliza Coupe, Kerry Bishé, Michael Mosley",
    "synopsis": "In the unreal world of Sacred Heart Hospital, John \"J.D.\" Dorian learns the ways of medicine, friendship and life.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Secret of NIMH, The",
    "tmdbTitle": "The Secret of NIMH",
    "type": "movie",
    "tmdbId": 11704,
    "poster": "https://image.tmdb.org/t/p/w500/prNrnOKlkV9wl5Sl3zwHu1f3t2z.jpg",
    "year": "1982",
    "runtime": "83m",
    "genre": "Adventure / Animation / Drama / Family / Fantasy / Mystery / Science Fiction",
    "director": "Don Bluth",
    "cast": "Elizabeth Hartman, Derek Jacobi, Arthur Malet, Dom DeLuise, Hermione Baddeley, Shannen Doherty",
    "synopsis": "A widowed field mouse must move her family -- including an ailing son -- to escape a farmer's plow. Aided by a crow and a pack of superintelligent, escaped lab rats, the brave mother struggles to transplant her home to firmer ground.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Secret of the Wings",
    "tmdbTitle": "Secret of the Wings",
    "type": "movie",
    "tmdbId": 75258,
    "poster": "https://image.tmdb.org/t/p/w500/aPudKEzwwmwc5lS8sdxvG3WX86t.jpg",
    "year": "2012",
    "runtime": "75m",
    "genre": "Animation / Family / Fantasy / Adventure",
    "director": "Peggy Holmes",
    "cast": "Mae Whitman, Lucy Hale, Timothy Dalton, Jeff Bennett, Lucy Liu, Raven-Symoné",
    "synopsis": "Tinkerbell wanders into the forbidden Winter woods and meets Periwinkle. Together they learn the secret of their wings and try to unite the warm fairies and the winter fairies to help Pixie Hollow.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Secret Window",
    "type": "movie",
    "tmdbId": 1586,
    "poster": "https://image.tmdb.org/t/p/w500/hvzw4wufKZkDCTPVeG71Z7pGfZh.jpg",
    "year": "2004",
    "runtime": "96m",
    "genre": "Mystery / Thriller",
    "director": "David Koepp",
    "cast": "Johnny Depp, John Turturro, Maria Bello, Timothy Hutton, Charles S. Dutton, Len Cariou",
    "synopsis": "Mort Rainey, a writer just emerging from a painful divorce with his ex-wife, is stalked at his remote lake house by a psychotic stranger and would-be scribe who claims Rainey swiped his best story idea. But as Rainey endeavors to prove his innocence, he begins to question his own sanity.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "Secret Window"
  },
  {
    "title": "Serendipity",
    "type": "movie",
    "tmdbId": 9778,
    "poster": "https://image.tmdb.org/t/p/w500/4jS66Qmq2Ru5S2YzHVknGd4xJyT.jpg",
    "year": "2001",
    "runtime": "90m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Peter Chelsom",
    "cast": "John Cusack, Kate Beckinsale, Molly Shannon, Jeremy Piven, John Corbett, Bridget Moynahan",
    "synopsis": "Although already in relationships, two strangers realize they have genuine chemistry after a chance encounter – but part company soon after. Years later, they each yearn to reunite, despite being destined for the altar. But to give true love a chance, they have to find one another again.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Serendipity"
  },
  {
    "title": "Seven",
    "tmdbTitle": "Se7en",
    "type": "movie",
    "tmdbId": 807,
    "poster": "https://image.tmdb.org/t/p/w500/191nKfP0ehp3uIvWqgPbFmI4lv9.jpg",
    "year": "1995",
    "runtime": "127m",
    "genre": "Crime / Mystery / Thriller",
    "director": "David Fincher",
    "cast": "Morgan Freeman, Brad Pitt, Gwyneth Paltrow, John Cassini, Peter Crombie, Reg E. Cathey",
    "synopsis": "Two homicide detectives are on a desperate hunt for a serial killer whose crimes are based on the \"seven deadly sins\" in this dark and haunting film that takes viewers from the tortured remains of one victim to the next. The seasoned Det. Somerset researches each sin in an effort to get inside the killer's mind, while his novice partner, Mills, scoffs at his efforts to unravel the case.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Sevendust Retrospect",
    "type": "misc",
    "tmdbId": 500074,
    "poster": "https://image.tmdb.org/t/p/w500/xTleHPZlzpURnQhLqTn2rmlMUgL.jpg",
    "year": "2011",
    "runtime": "140m",
    "genre": "",
    "director": "",
    "cast": "Lajon Witherspoon, Clint Lowery, John Connolly, Vince Hornsby, Morgan Rose",
    "synopsis": "Retrospect is a video release by alternative metal band Sevendust, featuring behind-the-scenes footage, music videos, and live performances.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "NR",
    "tmdbTitle": "Sevendust Retrospect"
  },
  {
    "title": "Sex Tape",
    "tmdbTitle": "Sex Tape",
    "type": "movie",
    "tmdbId": 225886,
    "poster": "https://image.tmdb.org/t/p/w500/u2h7UnSHrbAA5WBoKhdH1rlDZfz.jpg",
    "year": "2014",
    "runtime": "94m",
    "genre": "Comedy",
    "rated": "R",
    "director": "Jake Kasdan",
    "cast": "Cameron Diaz, Jason Segel, Rob Corddry, Ellie Kemper, Rob Lowe, Jolene Blalock",
    "synopsis": "When Jay and Annie first got together, their romantic connection was intense – but ten years and two kids later, the flame of their love needs a spark.  To kick things up a notch, they decide – why not? – to make a video of themselves trying out every position in The Joy of Sex in one marathon three-hour session.  It seems like a great idea – until they discover that their most private video is no longer private.  With their reputations on the line, they know they’re just one click away from being laid bare to the world... but as their race to reclaim their video leads to a night they'll never forget, they'll find that their video will expose even more than they bargained for.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere",
      "Prime"
    ]
  },
  {
    "title": "Shade",
    "type": "movie",
    "tmdbId": 14576,
    "poster": "https://image.tmdb.org/t/p/w500/2uK217wp1SSFgbIcwDaPrzlLd7X.jpg",
    "year": "2003",
    "runtime": "101m",
    "genre": "Action / Thriller / Crime",
    "director": "Damian Nieman",
    "cast": "Stuart Townsend, Sylvester Stallone, Jamie Foxx, Gabriel Byrne, Thandiwe Newton, Melanie Griffith",
    "synopsis": "Tiffany, Charlie and Vernon are con artists looking to up the ante from their typical scams. They figure a good way of doing this is taking down Dean \"The Dean\" Stevens, a well-known cardsharp, in a rigged game. However, they first need enough money to enter a game with Stevens, so they decide to strike a deal with fellow crook Larry Jennings to scam a local gangster -- which turns out to be a bad idea.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Shade"
  },
  {
    "title": "Shark Tale",
    "tmdbTitle": "Shark Tale",
    "type": "movie",
    "tmdbId": 10555,
    "poster": "https://image.tmdb.org/t/p/w500/r08DpyPyhXcJTfNZAICNGMzcQ8l.jpg",
    "year": "2004",
    "runtime": "90m",
    "genre": "Animation / Action / Comedy / Family",
    "director": "Vicky Jenson, Bibo Bergeron",
    "cast": "Will Smith, Robert De Niro, Renée Zellweger, Jack Black, Angelina Jolie, Ziggy Marley",
    "synopsis": "Oscar is a small fish whose big aspirations often get him into trouble. Meanwhile, Lenny is a great white shark with a surprising secret that no sea creature would guess: He's a vegetarian. When a lie turns Oscar into an improbable hero and Lenny becomes an outcast, the two form an unlikely friendship.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "PG"
  },
  {
    "title": "Shawshank Redemption, The",
    "tmdbTitle": "The Shawshank Redemption",
    "type": "movie",
    "tmdbId": 278,
    "poster": "https://image.tmdb.org/t/p/w500/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg",
    "year": "1994",
    "runtime": "142m",
    "genre": "Drama / Crime",
    "director": "Frank Darabont",
    "cast": "Tim Robbins, Morgan Freeman, Bob Gunton, William Sadler, Clancy Brown, Gil Bellows",
    "synopsis": "Imprisoned in the 1940s for the double murder of his wife and her lover, upstanding banker Andy Dufresne begins a new life at the Shawshank prison, where he puts his accounting skills to work for an amoral warden. During his long stretch in prison, Dufresne comes to be admired by the other inmates -- including an older prisoner named Red -- for his integrity and unquenchable sense of hope.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Shazam!",
    "tmdbTitle": "Shazam!",
    "type": "movie",
    "tmdbId": 287947,
    "poster": "https://image.tmdb.org/t/p/w500/xnopI5Xtky18MPhK40cZAGAOVeV.jpg",
    "year": "2019",
    "runtime": "132m",
    "genre": "Action / Comedy / Fantasy",
    "director": "David F. Sandberg",
    "cast": "Zachary Levi, Mark Strong, Asher Angel, Jack Dylan Grazer, Adam Brody, Djimon Hounsou",
    "synopsis": "A boy is given the ability to become an adult superhero in times of need with a single magic word.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere",
      "Prime"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Shelter",
    "tmdbTitle": "Shelter",
    "type": "movie",
    "tmdbId": 1290821,
    "poster": "https://image.tmdb.org/t/p/w500/buPFnHZ3xQy6vZEHxbHgL1Pc6CR.jpg",
    "year": "2026",
    "runtime": "107m",
    "genre": "Action / Crime / Thriller",
    "director": "Ric Roman Waugh",
    "cast": "Jason Statham, Bodhi Rae Breathnach, Naomi Ackie, Daniel Mays, Harriet Walter, Bill Nighy",
    "synopsis": "A man living in self-imposed exile on a remote island rescues a young girl from a violent storm, setting off a chain of events that forces him out of seclusion to protect her from enemies tied to his past.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Sherlock Holmes",
    "type": "movie",
    "tmdbId": 10528,
    "poster": "https://image.tmdb.org/t/p/w500/momkKuWburNTqKBF6ez7rvhYVhE.jpg",
    "year": "2009",
    "runtime": "129m",
    "genre": "Action / Adventure / Mystery",
    "director": "Guy Ritchie",
    "cast": "Robert Downey Jr., Jude Law, Rachel McAdams, Mark Strong, Eddie Marsan, Robert Maillet",
    "synopsis": "Eccentric consulting detective Sherlock Holmes and Doctor John Watson battle to bring down a new nemesis and unravel a deadly plot that could destroy England.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "Sherlock Holmes"
  },
  {
    "title": "Sherlock Holmes: A Game of Shadows",
    "type": "movie",
    "tmdbId": 58574,
    "poster": "https://image.tmdb.org/t/p/w500/2HsHurlnTOyU6yUS14gY6BQCyRs.jpg",
    "year": "2011",
    "runtime": "129m",
    "genre": "Action / Adventure / Mystery",
    "director": "Guy Ritchie",
    "cast": "Robert Downey Jr., Jude Law, Noomi Rapace, Jared Harris, Rachel McAdams, Eddie Marsan",
    "synopsis": "There is a new criminal mastermind at large (Professor Moriarty) and not only is he Holmes’ intellectual equal, but his capacity for evil and lack of conscience may give him an advantage over the detective.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Sherlock Holmes: A Game of Shadows"
  },
  {
    "title": "Shining, The",
    "tmdbTitle": "The Shining",
    "type": "movie",
    "tmdbId": 694,
    "poster": "https://image.tmdb.org/t/p/w500/uAR0AWqhQL1hQa69UDEbb2rE5Wx.jpg",
    "year": "1980",
    "runtime": "144m",
    "genre": "Horror / Thriller",
    "director": "Stanley Kubrick",
    "cast": "Jack Nicholson, Shelley Duvall, Danny Lloyd, Scatman Crothers, Barry Nelson, Philip Stone",
    "synopsis": "Jack Torrance accepts a caretaker job at the Overlook Hotel, where he, along with his wife Wendy and their son Danny, must live isolated from the rest of the world for the winter. But they aren't prepared for the madness that lurks within.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Shoot 'Em Up",
    "type": "movie",
    "tmdbId": 4141,
    "poster": "https://image.tmdb.org/t/p/w500/hZ4p0MvSUWnCCL0IUn47UXTVPCs.jpg",
    "year": "2007",
    "runtime": "86m",
    "genre": "Action / Thriller / Comedy / Crime",
    "director": "Michael Davis",
    "cast": "Clive Owen, Paul Giamatti, Monica Bellucci, Stephen McHattie, Greg Bryk, Daniel Pilon",
    "synopsis": "A man named Mr. Smith delivers a woman's baby during a shootout, and is then called upon to protect the newborn from the army of gunmen.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Shoot 'Em Up"
  },
  {
    "title": "Shooter",
    "tmdbTitle": "Shooter",
    "type": "movie",
    "tmdbId": 7485,
    "poster": "https://image.tmdb.org/t/p/w500/2aWGxo1E5polpBjPvtBRkWp7qaS.jpg",
    "year": "2007",
    "runtime": "124m",
    "genre": "Drama / Action / Thriller",
    "director": "Antoine Fuqua",
    "cast": "Mark Wahlberg, Michael Peña, Danny Glover, Kate Mara, Elias Koteas, Rhona Mitra",
    "synopsis": "A top Marine sniper, Bob Lee Swagger, leaves the military after a mission goes horribly awry and disappears, living in seclusion. He is coaxed back into service after a high-profile government official convinces him to help thwart a plot to kill the President of the United States. Ultimately double-crossed and framed for the attempt, Swagger becomes the target of a nationwide manhunt. He goes on the run to track the real killer and find out who exactly set him up, and why, eventually seeking revenge against some of the most powerful and corrupt leaders in the free world.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Showtime",
    "tmdbTitle": "Showtime",
    "type": "movie",
    "tmdbId": 5851,
    "poster": "https://image.tmdb.org/t/p/w500/8sIooUxXZo2blCVuAYbL2wkdUfD.jpg",
    "year": "2002",
    "runtime": "95m",
    "genre": "Action / Comedy",
    "director": "Tom Dey",
    "cast": "Robert De Niro, Eddie Murphy, Rene Russo, William Shatner, Nestor Serrano, Joy Bryant",
    "synopsis": "A spoof of buddy cop movies where two very different cops are forced to team up on a new reality based T.V. cop show.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Shrek",
    "tmdbTitle": "Shrek",
    "type": "movie",
    "tmdbId": 808,
    "poster": "https://image.tmdb.org/t/p/w500/iB64vpL3dIObOtMZgX3RqdVdQDc.jpg",
    "year": "2001",
    "runtime": "90m",
    "genre": "Animation / Comedy / Fantasy / Adventure / Family",
    "director": "Andrew Adamson, Vicky Jenson",
    "cast": "Mike Myers, Eddie Murphy, Cameron Diaz, John Lithgow, Vincent Cassel, Peter Dennis",
    "synopsis": "It ain't easy bein' green -- especially if you're a likable (albeit smelly) ogre named Shrek. On a mission to retrieve a gorgeous princess from the clutches of a fire-breathing dragon, Shrek teams up with an unlikely compatriot -- a wisecracking donkey.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "PG"
  },
  {
    "title": "Shrek 2",
    "tmdbTitle": "Shrek 2",
    "type": "movie",
    "tmdbId": 809,
    "poster": "https://image.tmdb.org/t/p/w500/2yYP0PQjG8zVqturh1BAqu2Tixl.jpg",
    "year": "2004",
    "runtime": "92m",
    "genre": "Animation / Comedy / Family / Fantasy / Romance",
    "director": "Andrew Adamson, Kelly Asbury",
    "cast": "Mike Myers, Eddie Murphy, Cameron Diaz, Julie Andrews, Antonio Banderas, John Cleese",
    "synopsis": "Happily ever after never seemed so far far away when a trip to meet the in-laws turns into a hilariously twisted adventure for Shrek and Fiona. With the help of ever-faithful Donkey, Shrek takes on the potion-brewing Fairy Godmother, pompous Prince Charming, and infamous ogre-killer Puss In Boots.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "PG"
  },
  {
    "title": "Sideways",
    "tmdbTitle": "Sideways",
    "type": "movie",
    "tmdbId": 9675,
    "poster": "https://image.tmdb.org/t/p/w500/zOsaxYLgvZVU7cJBpPn8CuE0MrP.jpg",
    "year": "2004",
    "runtime": "127m",
    "genre": "Comedy / Drama / Romance",
    "director": "Alexander Payne",
    "cast": "Paul Giamatti, Thomas Haden Church, Virginia Madsen, Sandra Oh, Marylouise Burke, Jessica Hecht",
    "synopsis": "Two middle-aged men embark on a spiritual journey through Californian wine country. One is an unpublished novelist suffering from depression, and the other is only days away from walking down the aisle.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Siege, The",
    "tmdbTitle": "The Siege",
    "type": "movie",
    "tmdbId": 9882,
    "poster": "https://image.tmdb.org/t/p/w500/gbeeWu8rYaIYMyq9ayN1AepjNxP.jpg",
    "year": "1998",
    "runtime": "116m",
    "genre": "Drama / Action / Thriller / Crime",
    "director": "Edward Zwick",
    "cast": "Denzel Washington, Annette Bening, Bruce Willis, Tony Shalhoub, Sami Bouajila, Aasif Mandvi",
    "synopsis": "The secret US abduction of a suspected terrorist from his Middle East homeland leads to a wave of terrorist attacks in New York.  An FBI senior agent and his team attempt to locate and decommission the enemy cells, but must also deal with an Army General gone rogue and a female CIA agent of uncertain loyalties.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Silence of the Lambs, The",
    "tmdbTitle": "The Silence of the Lambs",
    "type": "movie",
    "tmdbId": 274,
    "poster": "https://image.tmdb.org/t/p/w500/uS9m8OBk1A8eM9I042bx8XXpqAq.jpg",
    "year": "1991",
    "runtime": "119m",
    "genre": "Crime / Thriller / Drama",
    "director": "Jonathan Demme",
    "cast": "Jodie Foster, Anthony Hopkins, Scott Glenn, Ted Levine, Anthony Heald, Brooke Smith",
    "synopsis": "Clarice Starling is a top student at the FBI's training academy.  Jack Crawford wants Clarice to interview Dr. Hannibal Lecter, a brilliant psychiatrist who is also a violent psychopath, serving life behind bars for various acts of murder and cannibalism.  Crawford believes that Lecter may have insight into a case and that Starling, as an attractive young woman, may be just the bait to draw him out.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Simply Irresistible",
    "tmdbTitle": "Simply Irresistible",
    "type": "movie",
    "tmdbId": 16172,
    "poster": "https://image.tmdb.org/t/p/w500/zFsqqPQUz69wPaLBqQeiGbGiW7J.jpg",
    "year": "1999",
    "runtime": "95m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Mark Tarlov",
    "cast": "Sarah Michelle Gellar, Sean Patrick Flanery, Dylan Baker, Patricia Clarkson, Lawrence Gilliard Jr., Christopher Durang",
    "synopsis": "After her mother's death, mediocre chef Amanda Shelton is having trouble attracting customers to her family's restaurant. While shopping for ingredients, she is given a magical crab by mysterious Gene O'Reilly. Afterward, Amanda's dishes suddenly become excellent, inducing strong emotional reactions in everyone who eats them. Tom Bartlett, who is preparing to open his own eatery, tries her cooking and falls in love.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Simpsons - Complete Eighth Season, The",
    "tmdbTitle": "The Simpsons",
    "type": "tv",
    "tmdbId": 456,
    "poster": "https://image.tmdb.org/t/p/w500/uWpG7GqfKGQqX4YMAo3nv5OrglV.jpg",
    "year": "1989",
    "runtime": "",
    "genre": "Animation / Comedy",
    "director": "Matt Groening",
    "cast": "Dan Castellaneta, Julie Kavner, Nancy Cartwright, Yeardley Smith, Hank Azaria, Harry Shearer",
    "synopsis": "Set in Springfield, the average American town, the show focuses on the antics and everyday adventures of the Simpson family; Homer, Marge, Bart, Lisa and Maggie, as well as a virtual cast of thousands. Since the beginning, the series has been a pop culture icon, attracting hundreds of celebrities to guest star. The show has also made name for itself in its fearless satirical take on politics, media and American life in general.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated",
      "baseball"
    ],
    "rated": "TV-14"
  },
  {
    "title": "Simpsons - Season 1, The",
    "tmdbTitle": "The Simpsons",
    "type": "tv",
    "tmdbId": 456,
    "season": 1,
    "poster": "https://image.tmdb.org/t/p/w500/t544zSFUNyvmyeP4sHotlcEX3zH.jpg",
    "year": "1989",
    "runtime": "",
    "genre": "Animation / Comedy",
    "director": "Matt Groening",
    "cast": "Dan Castellaneta, Julie Kavner, Nancy Cartwright, Yeardley Smith, Hank Azaria, Harry Shearer",
    "synopsis": "Set in Springfield, the average American town, the show focuses on the antics and everyday adventures of the Simpson family; Homer, Marge, Bart, Lisa and Maggie, as well as a virtual cast of thousands. Since the beginning, the series has been a pop culture icon, attracting hundreds of celebrities to guest star. The show has also made name for itself in its fearless satirical take on politics, media and American life in general.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Simpsons - Season 2, The",
    "tmdbTitle": "The Simpsons",
    "type": "tv",
    "tmdbId": 456,
    "season": 2,
    "poster": "https://image.tmdb.org/t/p/w500/bRyDlUQQafSoIT052jpjLBMe8TH.jpg",
    "year": "1990",
    "runtime": "",
    "genre": "Animation / Comedy",
    "director": "Matt Groening",
    "cast": "Dan Castellaneta, Julie Kavner, Nancy Cartwright, Yeardley Smith, Hank Azaria, Harry Shearer",
    "synopsis": "Set in Springfield, the average American town, the show focuses on the antics and everyday adventures of the Simpson family; Homer, Marge, Bart, Lisa and Maggie, as well as a virtual cast of thousands. Since the beginning, the series has been a pop culture icon, attracting hundreds of celebrities to guest star. The show has also made name for itself in its fearless satirical take on politics, media and American life in general.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Simpsons - Season 3, The",
    "tmdbTitle": "The Simpsons",
    "type": "tv",
    "tmdbId": 456,
    "season": 3,
    "poster": "https://image.tmdb.org/t/p/w500/9ghmIhWJJuTx3UHyfVVBXQoUGvI.jpg",
    "year": "1991",
    "runtime": "",
    "genre": "Animation / Comedy",
    "director": "Matt Groening",
    "cast": "Dan Castellaneta, Julie Kavner, Nancy Cartwright, Yeardley Smith, Hank Azaria, Harry Shearer",
    "synopsis": "Set in Springfield, the average American town, the show focuses on the antics and everyday adventures of the Simpson family; Homer, Marge, Bart, Lisa and Maggie, as well as a virtual cast of thousands. Since the beginning, the series has been a pop culture icon, attracting hundreds of celebrities to guest star. The show has also made name for itself in its fearless satirical take on politics, media and American life in general.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Simpsons - Season 4, The",
    "tmdbTitle": "The Simpsons",
    "type": "tv",
    "tmdbId": 456,
    "season": 4,
    "poster": "https://image.tmdb.org/t/p/w500/voqu5a4drV1CXMjjZ0Mkw35n26l.jpg",
    "year": "1992",
    "runtime": "",
    "genre": "Animation / Comedy",
    "director": "Matt Groening",
    "cast": "Dan Castellaneta, Julie Kavner, Nancy Cartwright, Yeardley Smith, Hank Azaria, Harry Shearer",
    "synopsis": "Set in Springfield, the average American town, the show focuses on the antics and everyday adventures of the Simpson family; Homer, Marge, Bart, Lisa and Maggie, as well as a virtual cast of thousands. Since the beginning, the series has been a pop culture icon, attracting hundreds of celebrities to guest star. The show has also made name for itself in its fearless satirical take on politics, media and American life in general.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Simpsons - Season 5, The",
    "tmdbTitle": "The Simpsons",
    "type": "tv",
    "tmdbId": 456,
    "season": 5,
    "poster": "https://image.tmdb.org/t/p/w500/9O7tIcS2KZk1ukMq3aOvoj8KIJZ.jpg",
    "year": "1993",
    "runtime": "",
    "genre": "Animation / Comedy",
    "director": "Matt Groening",
    "cast": "Dan Castellaneta, Julie Kavner, Nancy Cartwright, Yeardley Smith, Hank Azaria, Harry Shearer",
    "synopsis": "Set in Springfield, the average American town, the show focuses on the antics and everyday adventures of the Simpson family; Homer, Marge, Bart, Lisa and Maggie, as well as a virtual cast of thousands. Since the beginning, the series has been a pop culture icon, attracting hundreds of celebrities to guest star. The show has also made name for itself in its fearless satirical take on politics, media and American life in general.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Simpsons - Season 6, The",
    "tmdbTitle": "The Simpsons",
    "type": "tv",
    "tmdbId": 456,
    "season": 6,
    "poster": "https://image.tmdb.org/t/p/w500/qD20BnTxIdF1rcnX4BARmFshzKA.jpg",
    "year": "1994",
    "runtime": "",
    "genre": "Animation / Comedy",
    "director": "Matt Groening",
    "cast": "Dan Castellaneta, Julie Kavner, Nancy Cartwright, Yeardley Smith, Hank Azaria, Harry Shearer",
    "synopsis": "Set in Springfield, the average American town, the show focuses on the antics and everyday adventures of the Simpson family; Homer, Marge, Bart, Lisa and Maggie, as well as a virtual cast of thousands. Since the beginning, the series has been a pop culture icon, attracting hundreds of celebrities to guest star. The show has also made name for itself in its fearless satirical take on politics, media and American life in general.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Simpsons - Season 7, The",
    "tmdbTitle": "The Simpsons",
    "type": "tv",
    "tmdbId": 456,
    "season": 7,
    "poster": "https://image.tmdb.org/t/p/w500/blCeZS6BmN3wwmF40fuCZSeFwbB.jpg",
    "year": "1995",
    "runtime": "",
    "genre": "Animation / Comedy",
    "director": "Matt Groening",
    "cast": "Dan Castellaneta, Julie Kavner, Nancy Cartwright, Yeardley Smith, Hank Azaria, Harry Shearer",
    "synopsis": "Set in Springfield, the average American town, the show focuses on the antics and everyday adventures of the Simpson family; Homer, Marge, Bart, Lisa and Maggie, as well as a virtual cast of thousands. Since the beginning, the series has been a pop culture icon, attracting hundreds of celebrities to guest star. The show has also made name for itself in its fearless satirical take on politics, media and American life in general.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-14"
  },
  {
    "title": "Simpsons Movie, The",
    "tmdbTitle": "The Simpsons Movie",
    "type": "movie",
    "tmdbId": 35,
    "poster": "https://image.tmdb.org/t/p/w500/s3b8TZWwmkYc2KoJ5zk77qB6PzY.jpg",
    "year": "2007",
    "runtime": "87m",
    "genre": "Animation / Comedy / Family",
    "director": "David Silverman",
    "cast": "Dan Castellaneta, Julie Kavner, Nancy Cartwright, Yeardley Smith, Hank Azaria, Harry Shearer",
    "synopsis": "After Homer accidentally pollutes the town's water supply, Springfield is encased in a gigantic dome by the EPA and the Simpsons are declared fugitives.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Sin City",
    "type": "movie",
    "tmdbId": 187,
    "poster": "https://image.tmdb.org/t/p/w500/i66G50wATMmPrvpP95f0XP6ZdVS.jpg",
    "year": "2005",
    "runtime": "124m",
    "genre": "Crime / Thriller",
    "director": "Robert Rodriguez, Frank Miller",
    "cast": "Bruce Willis, Jessica Alba, Clive Owen, Mickey Rourke, Rutger Hauer, Benicio del Toro",
    "synopsis": "Welcome to Sin City. This town beckons to the tough, the corrupt, the brokenhearted. Some call it dark… Hard-boiled. Then there are those who call it home — Crooked cops, sexy dames, desperate vigilantes. Some are seeking revenge, others lust after redemption, and then there are those hoping for a little of both. A universe of unlikely and reluctant heroes still trying to do the right thing in a city that refuses to care.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Sin City"
  },
  {
    "title": "Sing",
    "tmdbTitle": "Sing",
    "type": "movie",
    "tmdbId": 335797,
    "poster": "https://image.tmdb.org/t/p/w500/rwopfpHqPCYBSgBuZwkaXXqHp14.jpg",
    "year": "2016",
    "runtime": "108m",
    "genre": "Animation / Comedy / Family / Music",
    "director": "Garth Jennings",
    "cast": "Matthew McConaughey, Reese Witherspoon, Seth MacFarlane, Scarlett Johansson, John C. Reilly, Taron Egerton",
    "synopsis": "A koala named Buster recruits his best friend to help him drum up business for his theater by hosting a singing competition.",
    "physical": [
      "Blu-ray + DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "animated"
    ],
    "rated": "PG"
  },
  {
    "title": "Singles",
    "tmdbTitle": "Singles",
    "type": "movie",
    "tmdbId": 11068,
    "poster": "https://image.tmdb.org/t/p/w500/4T7OKBdkNBorRKWw7VSeuA225z1.jpg",
    "year": "1992",
    "runtime": "99m",
    "genre": "Romance / Comedy / Drama / Rom-Com",
    "director": "Cameron Crowe",
    "cast": "Bridget Fonda, Campbell Scott, Kyra Sedgwick, Matt Dillon, Sheila Kelley, Jim True-Frost",
    "synopsis": "A group of young adults in their twenties, who share an apartment in the city of Seattle, ponder on love and face all the challenges of adulthood.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Sinners",
    "tmdbTitle": "Sinners",
    "type": "movie",
    "tmdbId": 1233413,
    "poster": "https://image.tmdb.org/t/p/w500/fWPgbnt2LSqkQ6cdQc0SZN9CpLm.jpg",
    "year": "2025",
    "runtime": "138m",
    "genre": "Horror / Action / Thriller",
    "rated": "R",
    "director": "Ryan Coogler",
    "cast": "Michael B. Jordan, Hailee Steinfeld, Miles Caton, Jack O'Connell, Wunmi Mosaku, Jayme Lawson",
    "synopsis": "Trying to leave their troubled lives behind, twin brothers return to their hometown to start again, only to discover that an even greater evil is waiting to welcome them back.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Sixteen Candles",
    "tmdbTitle": "Sixteen Candles",
    "type": "movie",
    "tmdbId": 15144,
    "poster": "https://image.tmdb.org/t/p/w500/A3WGCAgJF33kZdlxUdyXHYdbYax.jpg",
    "year": "1984",
    "runtime": "93m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "John Hughes",
    "cast": "Molly Ringwald, Michael Schoeffling, Haviland Morris, Gedde Watanabe, Anthony Michael Hall, Justin Henry",
    "synopsis": "With the occasion all but overshadowed by her sister's upcoming wedding, angst-ridden Samantha faces her 16th birthday with typical adolescent dread. Samantha pines for studly older boy Jake, but worries that her chastity will be a turnoff for the popular senior. Meanwhile, she must constantly rebuff the affections of nerdy Ted, who is unfortunately the only boy in school who seems to take an interest in her.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG"
  },
  {
    "title": "Sleeping Beauty",
    "tmdbTitle": "Sleeping Beauty",
    "type": "movie",
    "tmdbId": 10882,
    "poster": "https://image.tmdb.org/t/p/w500/n3pxoMDDxp10c1smgbDzW4bwlzq.jpg",
    "year": "1959",
    "runtime": "75m",
    "genre": "Fantasy / Animation / Romance / Family",
    "director": "Clyde Geronimi",
    "cast": "Mary Costa, Bill Shirley, Eleanor Audley, Verna Felton, Barbara Luddy, Barbara Jo Allen",
    "synopsis": "Cursed to die by the evil fairy Maleficent when she was a baby, Princess Aurora is sent into hiding under protection from three good fairies. As she grows up far away, Maleficent becomes increasingly determined to seal the princess's fate.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Sleeping with the Enemy",
    "tmdbTitle": "Sleeping with the Enemy",
    "type": "movie",
    "tmdbId": 7442,
    "poster": "https://image.tmdb.org/t/p/w500/zaUkndJP8IClB1gMsbw13PoVeLS.jpg",
    "year": "1991",
    "runtime": "99m",
    "genre": "Drama / Thriller",
    "director": "Joseph Ruben",
    "cast": "Julia Roberts, Patrick Bergin, Kevin Anderson, Elizabeth Lawrence, Kyle Secor, Tony Abatemarco",
    "synopsis": "A young woman fakes her own death in an attempt to escape her nightmarish marriage, but discovers it is impossible to elude her controlling husband.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Snatch",
    "tmdbTitle": "Snatch",
    "type": "movie",
    "tmdbId": 107,
    "poster": "https://image.tmdb.org/t/p/w500/kJZoAHq1SLDdWjeNGtlHAnGpmFV.jpg",
    "year": "2000",
    "runtime": "103m",
    "genre": "Crime / Comedy",
    "director": "Guy Ritchie",
    "cast": "Jason Statham, Alan Ford, Stephen Graham, Brad Pitt, Dennis Farina, Robbie Gee",
    "synopsis": "Unscrupulous boxing promoters, violent bookies, a Russian gangster, incompetent amateur robbers, and supposedly Jewish jewellers fight to track down a priceless stolen diamond.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Sneakers",
    "tmdbTitle": "Sneakers",
    "type": "movie",
    "tmdbId": 2322,
    "poster": "https://image.tmdb.org/t/p/w500/l2pIGwCvpZEpBuMb55YBl6A04Jv.jpg",
    "year": "1992",
    "runtime": "125m",
    "genre": "Comedy / Crime / Drama",
    "director": "Phil Alden Robinson",
    "cast": "Robert Redford, Sidney Poitier, David Strathairn, Dan Aykroyd, River Phoenix, Ben Kingsley",
    "synopsis": "When shadowy U.S. intelligence agents blackmail a reformed computer hacker and his eccentric team of security experts into stealing a code-breaking 'black box' from a Soviet-funded genius, they uncover a bigger conspiracy. Now, he and his 'sneakers' must save themselves and the world economy by retrieving the box from their blackmailers.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Snow White and the Seven Dwarfs",
    "tmdbTitle": "Snow White and the Seven Dwarfs",
    "type": "movie",
    "tmdbId": 408,
    "poster": "https://image.tmdb.org/t/p/w500/3VAHfuNb6Z7UiW12iYKANSPBl8m.jpg",
    "year": "1938",
    "runtime": "83m",
    "genre": "Fantasy / Animation / Family",
    "director": "David Hand, Ben Sharpsteen",
    "cast": "Adriana Caselotti, Lucille La Verne, Harry Stockwell, Roy Atwell, Pinto Colvig, Otis Harlan",
    "synopsis": "A beautiful girl, Snow White, takes refuge in the forest in the house of seven dwarfs to hide from her stepmother, the wicked Queen. The Queen is jealous because she wants to be known as \"the fairest in the land,\" and Snow White's beauty surpasses her own.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "So I Married an Axe Murderer",
    "tmdbTitle": "So I Married an Axe Murderer",
    "type": "movie",
    "tmdbId": 10442,
    "poster": "https://image.tmdb.org/t/p/w500/zQlpQDKDADKlgqfMs1E191ofDJU.jpg",
    "year": "1993",
    "runtime": "93m",
    "genre": "Rom-Com / Comedy / Crime / Romance",
    "director": "Thomas Schlamme",
    "cast": "Mike Myers, Nancy Travis, Anthony LaPaglia, Amanda Plummer, Brenda Fricker, Matt Doherty",
    "synopsis": "Just after a bad breakup, Charlie MacKenzie falls for lovely butcher Harriet Michaels and introduces her to his parents. But, as voracious consumers of sensational tabloids, his parents soon come to suspect that Harriet is actually a notorious serial killer -- \"Mrs. X\" -- wanted in connection with a string of bizarre honeymoon killings. Thinking his parents foolish, Charlie proposes to Harriet. But while on his honeymoon with her, he begins to fear they were right.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Something's Gotta Give",
    "tmdbTitle": "Something's Gotta Give",
    "type": "movie",
    "tmdbId": 6964,
    "poster": "https://image.tmdb.org/t/p/w500/1cpdqe0SpiHzzbOLq9GDUUlZdSl.jpg",
    "year": "2003",
    "runtime": "128m",
    "genre": "Drama / Comedy / Romance / Rom-Com",
    "director": "Nancy Meyers",
    "cast": "Jack Nicholson, Diane Keaton, Keanu Reeves, Frances McDormand, Amanda Peet, Jon Favreau",
    "synopsis": "When perpetually single, aging music industry exec Harry Sanborn, and his latest trophy girlfriend, Marin, arrive at her mother's beach house in the Hamptons, they find that her mother, playwright Erica Barry, also plans to stay for the weekend. Erica is scandalized by the relationship and Harry's sexist ways. But when Harry has a heart attack while there, and the doctor prescribes bedrest, his only option is to stay at the Barry home. Left in the care of Erica and his doctor, a love triangle starts to take shape.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Son in Law",
    "tmdbTitle": "Son in Law",
    "type": "movie",
    "tmdbId": 13203,
    "poster": "https://image.tmdb.org/t/p/w500/gj4afHL9bMQ18opZzMp77tlPkAq.jpg",
    "year": "1993",
    "runtime": "95m",
    "genre": "Rom-Com / Comedy / Drama / Romance",
    "director": "Steve Rash",
    "cast": "Pauly Shore, Carla Gugino, Lane Smith, Tiffani-Amber Thiessen, Cindy Pickett, Mason Adams",
    "synopsis": "Country girl Rebecca has spent most of her life on a farm in South Dakota, and, when she goes away to college in Los Angeles, Rebecca immediately feels out of place in the daunting urban setting. She is befriended by a savvy party animal named Crawl, who convinces the ambivalent Rebecca to stay in the city. When Thanksgiving break rolls around, Rebecca, no longer an innocent farm girl, invites Crawl back to South Dakota, where he pretends to be her fiancé.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Sonic the Hedgehog",
    "type": "movie",
    "tmdbId": 454626,
    "poster": "https://image.tmdb.org/t/p/w500/aQvJ5WPzZgYVDrxLX4R6cLJCEaQ.jpg",
    "year": "2020",
    "runtime": "99m",
    "genre": "Action / Science Fiction / Comedy / Family",
    "director": "Jeff Fowler",
    "cast": "Ben Schwartz, James Marsden, Tika Sumpter, Jim Carrey, Natasha Rothwell, Adam Pally",
    "synopsis": "Powered with incredible speed, Sonic The Hedgehog embraces his new home on Earth. That is, until Sonic sparks the attention of super-uncool evil genius Dr. Robotnik. Now it’s super-villain vs. super-sonic in an all-out race across the globe to stop Robotnik from using Sonic’s unique power for world domination.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "PG",
    "tmdbTitle": "Sonic the Hedgehog"
  },
  {
    "title": "Sonic the Hedgehog 2",
    "type": "movie",
    "tmdbId": 675353,
    "poster": "https://image.tmdb.org/t/p/w500/6DrHO1jr3qVrViUO6s6kFiAGM7.jpg",
    "year": "2022",
    "runtime": "123m",
    "genre": "Action / Adventure / Family / Comedy",
    "director": "Jeff Fowler",
    "cast": "Ben Schwartz, James Marsden, Tika Sumpter, Colleen O'Shaughnessey, Idris Elba, Jim Carrey",
    "synopsis": "After settling in Green Hills, Sonic is eager to prove he has what it takes to be a true hero. His test comes when Dr. Robotnik returns, this time with a new partner, Knuckles, in search for an emerald that has the power to destroy civilizations. Sonic teams up with his own sidekick, Tails, and together they embark on a globe-trotting journey to find the emerald before it falls into the wrong hands.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "PG",
    "tmdbTitle": "Sonic the Hedgehog 2"
  },
  {
    "title": "Sonic the Hedgehog 3",
    "type": "movie",
    "tmdbId": 939243,
    "poster": "https://image.tmdb.org/t/p/w500/d8Ryb8AunYAuycVKDp5HpdWPKgC.jpg",
    "year": "2024",
    "runtime": "110m",
    "genre": "Action / Science Fiction / Comedy / Family",
    "director": "Jeff Fowler",
    "cast": "Ben Schwartz, Jim Carrey, Keanu Reeves, Idris Elba, Colleen O'Shaughnessey, James Marsden",
    "synopsis": "Sonic, Knuckles, and Tails reunite against a powerful new adversary, Shadow, a mysterious villain with powers unlike anything they have faced before. With their abilities outmatched in every way, Team Sonic must seek out an unlikely alliance in hopes of stopping Shadow and protecting the planet.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "PG",
    "tmdbTitle": "Sonic the Hedgehog 3"
  },
  {
    "title": "Soul Survivors",
    "tmdbTitle": "Soul Survivors",
    "type": "movie",
    "tmdbId": 14033,
    "poster": "https://image.tmdb.org/t/p/w500/uWmHhtuEgX7oI0FuWR2oD08HRHD.jpg",
    "year": "2001",
    "runtime": "84m",
    "genre": "Horror / Mystery / Thriller",
    "director": "Stephen Carpenter",
    "cast": "Melissa Sagemiller, Wes Bentley, Casey Affleck, Eliza Dushku, Angela Featherstone, Luke Wilson",
    "synopsis": "A college freshman involved in a fatal car crash discovers she may not have survived after all when she becomes caught between the worlds of the living and the dead.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Sound of Music, The",
    "tmdbTitle": "The Sound of Music",
    "type": "movie",
    "tmdbId": 15121,
    "poster": "https://image.tmdb.org/t/p/w500/c6CrUZypAsBCaRWX0M3RVRDbhNS.jpg",
    "year": "1965",
    "runtime": "174m",
    "genre": "Drama / Family / Music / Romance",
    "director": "Robert Wise",
    "cast": "Julie Andrews, Christopher Plummer, Eleanor Parker, Charmian Carr, Nicholas Hammond, Heather Menzies",
    "synopsis": "In the years before World War II, a tomboyish postulant at an Austrian abbey is hired as a governess in the home of a widowed naval captain with seven children and brings a new love of life and music into the home.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "G"
  },
  {
    "title": "Space Jam",
    "type": "movie",
    "tmdbId": 2300,
    "poster": "https://image.tmdb.org/t/p/w500/4RN5El3Pj2W4gpwgiAGLVfSJv2g.jpg",
    "year": "1996",
    "runtime": "87m",
    "genre": "Family / Animation / Science Fiction / Fantasy / Comedy",
    "director": "Joe Pytka",
    "cast": "Michael Jordan, Wayne Knight, Theresa Randle, Manner Washington, Eric Gordon, Penny Bae Bridges",
    "synopsis": "With their freedom on the line, the Looney Tunes seek the help of NBA superstar Michael Jordan to win a basketball game against a team of moronic aliens.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "PG",
    "tmdbTitle": "Space Jam"
  },
  {
    "title": "Specialist, The",
    "type": "movie",
    "tmdbId": 2636,
    "poster": "https://image.tmdb.org/t/p/w500/9CVAjtkSaFs9FyddGfThj11ZuQq.jpg",
    "year": "1994",
    "runtime": "110m",
    "genre": "Action / Thriller",
    "director": "Luis Llosa",
    "cast": "Sylvester Stallone, Sharon Stone, James Woods, Rod Steiger, Eric Roberts, Mario Ernesto Sánchez",
    "synopsis": "May Munro is a woman obsessed with getting revenge on the people who murdered her parents when she was still a girl. She hires Ray Quick, a retired explosives expert, to kill her parents' killers. When Ned Trent, embittered ex-partner of Quick's, is assigned to protect one of Quick's potential victims, a deadly game of cat and mouse ensues.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "The Specialist"
  },
  {
    "title": "Speed",
    "type": "movie",
    "tmdbId": 1637,
    "poster": "https://image.tmdb.org/t/p/w500/82PkCE4R95KhHICUDF7G4Ly2z3l.jpg",
    "year": "1994",
    "runtime": "116m",
    "genre": "Action / Thriller",
    "director": "Jan de Bont",
    "cast": "Keanu Reeves, Dennis Hopper, Sandra Bullock, Joe Morton, Jeff Daniels, Alan Ruck",
    "synopsis": "Tensions run high when a crazed bomber rigs a Los Angeles bus with a device that will kill everyone on board if the vehicle's speed dips below fifty miles per hour.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R",
    "tmdbTitle": "Speed"
  },
  {
    "title": "Spider-Man",
    "tmdbTitle": "Spider-Man",
    "type": "movie",
    "tmdbId": 557,
    "poster": "https://image.tmdb.org/t/p/w500/or6XJBVpcEbIkma0V9zshnbEtx4.jpg",
    "year": "2002",
    "runtime": "121m",
    "genre": "Action / Science Fiction",
    "director": "Sam Raimi",
    "cast": "Tobey Maguire, Willem Dafoe, Kirsten Dunst, James Franco, Cliff Robertson, Rosemary Harris",
    "synopsis": "After being bitten by a genetically altered spider at Oscorp, nerdy but endearing high school student Peter Parker is endowed with amazing powers to become the superhero known as Spider-Man.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Spider-Man 2",
    "tmdbTitle": "Spider-Man 2",
    "type": "movie",
    "tmdbId": 558,
    "poster": "https://image.tmdb.org/t/p/w500/aGuvNAaaZuWXYQQ6N2v7DeuP6mB.jpg",
    "year": "2004",
    "runtime": "127m",
    "genre": "Action / Adventure / Science Fiction",
    "director": "Sam Raimi",
    "cast": "Tobey Maguire, Kirsten Dunst, James Franco, Alfred Molina, Rosemary Harris, J.K. Simmons",
    "synopsis": "Peter Parker is going through a major identity crisis. Burned out from being Spider-Man, he decides to shelve his superhero alter ego, which leaves the city suffering in the wake of carnage left by the evil Doc Ock. In the meantime, Parker still can't act on his feelings for Mary Jane Watson, a girl he's loved since childhood. A certain anger begins to brew in his best friend Harry Osborn as well...",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Spider-Man 3",
    "tmdbTitle": "Spider-Man 3",
    "type": "movie",
    "tmdbId": 559,
    "poster": "https://image.tmdb.org/t/p/w500/sJMTTGjtjvrMZ7G0oP9D13wNUum.jpg",
    "year": "2007",
    "runtime": "139m",
    "genre": "Action / Adventure / Science Fiction",
    "director": "Sam Raimi",
    "cast": "Tobey Maguire, Kirsten Dunst, James Franco, Thomas Haden Church, Topher Grace, Bryce Dallas Howard",
    "synopsis": "The seemingly invincible Spider-Man goes up against an all-new crop of villains—including the shape-shifting Sandman. While Spider-Man’s superpowers are altered by an alien organism, his alter ego, Peter Parker, deals with nemesis Eddie Brock and also gets caught up in a love triangle.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Spider-Man: Homecoming",
    "tmdbTitle": "Spider-Man: Homecoming",
    "type": "movie",
    "tmdbId": 315635,
    "poster": "https://image.tmdb.org/t/p/w500/c24sv2weTHPsmDa7jEMN0m2P3RT.jpg",
    "year": "2017",
    "runtime": "133m",
    "genre": "Action / Adventure / Science Fiction",
    "director": "Jon Watts",
    "cast": "Tom Holland, Michael Keaton, Robert Downey Jr., Marisa Tomei, Jon Favreau, Gwyneth Paltrow",
    "synopsis": "Following the events of Captain America: Civil War, Peter Parker, with the help of his mentor Tony Stark, tries to balance his life as an ordinary high school student in Queens, New York City, with fighting crime as his superhero alter ego Spider-Man as a new threat, the Vulture, emerges.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Spider-Man: Into the Spider-Verse",
    "tmdbTitle": "Spider-Man: Into the Spider-Verse",
    "type": "movie",
    "tmdbId": 324857,
    "poster": "https://image.tmdb.org/t/p/w500/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg",
    "year": "2018",
    "runtime": "117m",
    "genre": "Animation / Action / Adventure / Science Fiction",
    "director": "Bob Persichetti, Peter Ramsey, Rodney Rothman",
    "cast": "Shameik Moore, Jake Johnson, Hailee Steinfeld, Mahershala Ali, Brian Tyree Henry, Lily Tomlin",
    "synopsis": "Struggling to find his place in the world while juggling school and family, Brooklyn teenager Miles Morales is unexpectedly bitten by a radioactive spider and develops unfathomable powers just like the one and only Spider-Man. While wrestling with the implications of his new abilities, Miles discovers a super collider created by the madman Wilson \"Kingpin\" Fisk, causing others from across the Spider-Verse to be inadvertently transported to his dimension.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG"
  },
  {
    "title": "Spider-Man: No Way Home",
    "tmdbTitle": "Spider-Man: No Way Home",
    "type": "movie",
    "tmdbId": 634649,
    "poster": "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
    "year": "2021",
    "runtime": "148m",
    "genre": "Action / Adventure / Science Fiction",
    "director": "Jon Watts",
    "cast": "Tom Holland, Zendaya, Benedict Cumberbatch, Jacob Batalon, Jon Favreau, Jamie Foxx",
    "synopsis": "Peter Parker is unmasked and no longer able to separate his normal life from the high-stakes of being a super-hero. When he asks for help from Doctor Strange the stakes become even more dangerous, forcing him to discover what it truly means to be Spider-Man.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Splitting Heirs",
    "tmdbTitle": "Splitting Heirs",
    "type": "movie",
    "tmdbId": 20339,
    "poster": "https://image.tmdb.org/t/p/w500/bOxCNid7ZLB9SoUkIGhWKfDqrZy.jpg",
    "year": "1993",
    "runtime": "87m",
    "genre": "Comedy",
    "director": "Robert Young",
    "cast": "Rick Moranis, Eric Idle, Barbara Hershey, Catherine Zeta-Jones, John Cleese, Sadie Frost",
    "synopsis": "A member of the English upper class dies, leaving his estate and his business to an American, whom he thinks is his son who was lost as a baby and then found again. An Englishman who thinks he is an Indian comes to believe that he is actually the heir. He comes to hate the American who is his boss, his friend, and the man who has stolen the woman after whom he lusts.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Spy",
    "type": "movie",
    "tmdbId": 238713,
    "poster": "https://image.tmdb.org/t/p/w500/vPBmfMHxQvRRNGYD5S5ko2KnX56.jpg",
    "year": "2015",
    "runtime": "120m",
    "genre": "Action / Comedy / Crime",
    "director": "Paul Feig",
    "cast": "Melissa McCarthy, Rose Byrne, Jason Statham, Jude Law, Miranda Hart, Allison Janney",
    "synopsis": "A desk-bound CIA analyst volunteers to go undercover to infiltrate the world of a deadly arms dealer, and prevent diabolical global disaster.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R",
    "tmdbTitle": "Spy"
  },
  {
    "title": "Spy Game",
    "tmdbTitle": "Spy Game",
    "type": "movie",
    "tmdbId": 1535,
    "poster": "https://image.tmdb.org/t/p/w500/6y8M1rxjKofQCRKKe6xeV91K2Fc.jpg",
    "year": "2001",
    "runtime": "126m",
    "genre": "Action / Crime / Thriller",
    "director": "Tony Scott",
    "cast": "Robert Redford, Brad Pitt, Catherine McCormack, Stephen Dillane, Larry Bryggman, Marianne Jean-Baptiste",
    "synopsis": "On the day of his retirement, a veteran CIA agent learns that his former protégé has been arrested in China, is sentenced to die the next morning in Beijing, and that the CIA is considering letting that happen to avoid an international scandal.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Star Trek",
    "tmdbTitle": "Star Trek",
    "type": "movie",
    "tmdbId": 13475,
    "poster": "https://image.tmdb.org/t/p/w500/9vaRPXj44Q2meHgt3VVfQufiHOJ.jpg",
    "year": "2009",
    "runtime": "127m",
    "genre": "Science Fiction / Action / Adventure",
    "director": "J.J. Abrams",
    "cast": "Chris Pine, Zachary Quinto, Leonard Nimoy, Eric Bana, Bruce Greenwood, Karl Urban",
    "synopsis": "The fate of the galaxy rests in the hands of bitter rivals. One, James Kirk, is a delinquent, thrill-seeking Iowa farm boy. The other, Spock, a Vulcan, was raised in a logic-based society that rejects all emotion. As fiery instinct clashes with calm reason, their unlikely but powerful partnership is the only thing capable of leading their crew through unimaginable danger, boldly going where no one has gone before. The human adventure has begun again.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Star Trek Into Darkness",
    "tmdbTitle": "Star Trek Into Darkness",
    "type": "movie",
    "tmdbId": 54138,
    "poster": "https://image.tmdb.org/t/p/w500/Aim3kVNh1MPIxPEFeJrl9e9Uf1a.jpg",
    "year": "2013",
    "runtime": "132m",
    "genre": "Action / Adventure / Science Fiction",
    "director": "J.J. Abrams",
    "cast": "Chris Pine, Zachary Quinto, Zoe Saldaña, Benedict Cumberbatch, Karl Urban, Simon Pegg",
    "synopsis": "When the crew of the Enterprise is called back home, they find an unstoppable force of terror from within their own organization has detonated the fleet and everything it stands for, leaving our world in a state of crisis.  With a personal score to settle, Captain Kirk leads a manhunt to a war-zone world to capture a one man weapon of mass destruction. As our heroes are propelled into an epic chess game of life and death, love will be challenged, friendships will be torn apart, and sacrifices must be made for the only family Kirk has left: his crew.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Stealth",
    "tmdbTitle": "Stealth",
    "type": "movie",
    "tmdbId": 10048,
    "poster": "https://image.tmdb.org/t/p/w500/cVtQHyTwaDhYFVRFXSuDthC2bXH.jpg",
    "year": "2005",
    "runtime": "121m",
    "genre": "Science Fiction",
    "director": "Rob Cohen",
    "cast": "Josh Lucas, Jessica Biel, Jamie Foxx, Sam Shepard, Joe Morton, Ebon Moss-Bachrach",
    "synopsis": "Deeply ensconced in a top-secret military program, three pilots struggle to bring an artificial intelligence program under control ... before it initiates the next world war.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Step Brothers",
    "tmdbTitle": "Step Brothers",
    "type": "movie",
    "tmdbId": 12133,
    "poster": "https://image.tmdb.org/t/p/w500/nvggBbEraUTAVR6ffP3AaBUWSHs.jpg",
    "year": "2008",
    "runtime": "98m",
    "genre": "Comedy",
    "director": "Adam McKay",
    "cast": "Will Ferrell, John C. Reilly, Richard Jenkins, Mary Steenburgen, Adam Scott, Kathryn Hahn",
    "synopsis": "Brennan Huff and Dale Doback might be grown men. But that doesn't stop them from living at home and turning into jealous, competitive stepbrothers when their single parents marry. Brennan's constant competition with Dale strains his mom's marriage to Dale's dad, leaving everyone to wonder whether they'll ever see eye to eye.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Street Fighter",
    "tmdbTitle": "Street Fighter",
    "type": "movie",
    "tmdbId": 11667,
    "poster": "https://image.tmdb.org/t/p/w500/6yh95dD2Y6uWAlPfWCZZygBM1ec.jpg",
    "year": "1994",
    "runtime": "102m",
    "genre": "Action / Comedy / Fantasy",
    "director": "Steven E. de Souza",
    "cast": "Jean-Claude Van Damme, Raúl Juliá, Kylie Minogue, Byron Mann, Damian Chapa, Ming-Na Wen",
    "synopsis": "Colonel Guile and various other martial arts heroes fight against the tyranny of dictator M. Bison and his cohorts.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Strike - Complete First Season",
    "tmdbTitle": "Strike",
    "type": "tv",
    "tmdbId": 72748,
    "poster": "https://image.tmdb.org/t/p/w500/6Gd968b5HXi4jAERCmsQZFnPC75.jpg",
    "year": "2017",
    "runtime": "",
    "genre": "Crime / Drama / Mystery",
    "rated": "TV-MA",
    "director": "",
    "cast": "Tom Burke, Holliday Grainger, Jack Greenlees, Ruth Sheen, Emma Fielding, Stephen Hagan",
    "synopsis": "A war veteran turned private detective operates out of a tiny office in London’s Denmark Street. Although wounded both physically and psychologically, his unique insight and background as a military police investigator prove crucial in solving complex crimes that have baffled the police. Based on the bestselling novels written by J.K. Rowling under the pseudonym Robert Galbraith.",
    "physical": [],
    "digital": [],
    "season": 1
  },
  {
    "title": "Strike - Complete Second Season",
    "tmdbTitle": "Strike",
    "type": "tv",
    "tmdbId": 72748,
    "poster": "https://image.tmdb.org/t/p/w500/9k8L7ZQifDte9m4gfzG5P2x1RjD.jpg",
    "year": "2017",
    "runtime": "",
    "genre": "Crime / Drama / Mystery",
    "rated": "TV-MA",
    "director": "",
    "cast": "Tom Burke, Holliday Grainger, Jack Greenlees, Ruth Sheen, Emma Fielding, Stephen Hagan",
    "synopsis": "A war veteran turned private detective operates out of a tiny office in London’s Denmark Street. Although wounded both physically and psychologically, his unique insight and background as a military police investigator prove crucial in solving complex crimes that have baffled the police. Based on the bestselling novels written by J.K. Rowling under the pseudonym Robert Galbraith.",
    "physical": [],
    "digital": [
      "Prime"
    ],
    "season": 2
  },
  {
    "title": "Strike - Complete Third Season",
    "tmdbTitle": "Strike",
    "type": "tv",
    "tmdbId": 72748,
    "poster": "https://image.tmdb.org/t/p/w500/79xVensFDRG2uiZQgaik8fbrlLo.jpg",
    "year": "2018",
    "runtime": "",
    "genre": "Crime / Drama / Mystery",
    "rated": "TV-MA",
    "director": "",
    "cast": "Tom Burke, Holliday Grainger, Jack Greenlees, Ruth Sheen, Emma Fielding, Stephen Hagan",
    "synopsis": "A war veteran turned private detective operates out of a tiny office in London’s Denmark Street. Although wounded both physically and psychologically, his unique insight and background as a military police investigator prove crucial in solving complex crimes that have baffled the police. Based on the bestselling novels written by J.K. Rowling under the pseudonym Robert Galbraith.",
    "physical": [],
    "digital": [
      "Prime"
    ],
    "season": 3
  },
  {
    "title": "Stuck on You",
    "tmdbTitle": "Stuck on You",
    "type": "movie",
    "tmdbId": 1792,
    "poster": "https://image.tmdb.org/t/p/w500/5TmPGPsOP4EgMo8X14pyywxB1j2.jpg",
    "year": "2003",
    "runtime": "119m",
    "genre": "Comedy",
    "director": "Bobby Farrelly, Peter Farrelly",
    "cast": "Matt Damon, Greg Kinnear, Eva Mendes, Wen Yann Shih, Pat Crawford Brown, Ray 'Rocket' Valliere",
    "synopsis": "In Martha's Vineyard, Mass., conjoined twins Walt and Bob Tenor make the best of their handicap by being the fastest grill cooks in town. While outgoing Walt hopes to one day become a famous actor, shy Bob prefers to stay out of the spotlight. When a fading Hollywood actress, Cher, decides to get her show \"Honey and the Beaze\" cancelled, she hires Walt -- and his brotherly appendage -- as her costars. But their addition surprisingly achieves the opposite.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [],
    "rated": "PG-13"
  },
  {
    "title": "Sudden Death",
    "tmdbTitle": "Sudden Death",
    "type": "movie",
    "tmdbId": 9091,
    "poster": "https://image.tmdb.org/t/p/w500/4Snihptli0we9I4W5QfufOdHSeV.jpg",
    "year": "1995",
    "runtime": "111m",
    "genre": "Action / Drama / Thriller / Crime",
    "director": "Peter Hyams",
    "cast": "Jean-Claude Van Damme, Powers Boothe, Raymond J. Barry, Whittni Wright, Ross Malinger, Dorian Harewood",
    "synopsis": "When a man's daughter is suddenly taken during a championship hockey game – with the captors demanding a billion dollars by game's end – he frantically sets a plan in motion to rescue her and abort an impending explosion before the final buzzer.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Suicide Kings",
    "type": "movie",
    "tmdbId": 10668,
    "poster": "https://image.tmdb.org/t/p/w500/rQ2Sidqubi7XiHDScFe1faIz3Uv.jpg",
    "year": "1997",
    "runtime": "106m",
    "genre": "Action / Comedy / Crime / Drama / Thriller",
    "director": "Peter O'Fallon",
    "cast": "Christopher Walken, Henry Thomas, Sean Patrick Flanery, Jay Mohr, Jeremy Sisto, Johnny Galecki",
    "synopsis": "Carlo, a former mobster, is abducted by five privileged young men desperate to raise a $2 million ransom to save the sister of a friend. As Carlo plays mind games, however, his captors splinter -- each wondering whether one of their own had a hand in the crime.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Suicide Kings"
  },
  {
    "title": "Suicide Squad",
    "tmdbTitle": "Suicide Squad",
    "type": "movie",
    "tmdbId": 297761,
    "poster": "https://image.tmdb.org/t/p/w500/sk3FZgh3sRrmr8vyhaitNobMcfh.jpg",
    "year": "2016",
    "runtime": "122m",
    "genre": "Action / Adventure / Fantasy",
    "director": "David Ayer",
    "cast": "Will Smith, Jared Leto, Margot Robbie, Joel Kinnaman, Viola Davis, Jai Courtney",
    "synopsis": "From DC Comics comes the Suicide Squad, an antihero team of incarcerated supervillains who act as deniable assets for the United States government, undertaking high-risk black ops missions in exchange for commuted prison sentences.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Sunset Boulevard",
    "tmdbTitle": "Sunset Boulevard",
    "type": "movie",
    "tmdbId": 599,
    "poster": "https://image.tmdb.org/t/p/w500/zt8aQ6ksqK6p1AopC5zVTDS9pKT.jpg",
    "year": "1950",
    "runtime": "110m",
    "genre": "Drama",
    "director": "Billy Wilder",
    "cast": "William Holden, Gloria Swanson, Erich von Stroheim, Nancy Olson, Fred Clark, Lloyd Gough",
    "synopsis": "A hack screenwriter writes a screenplay for a former silent film star who has faded into Hollywood obscurity.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "categories": [],
    "rated": "NR"
  },
  {
    "title": "Super Mario Bros. Movie, The",
    "tmdbTitle": "The Super Mario Bros. Movie",
    "type": "movie",
    "tmdbId": 502356,
    "poster": "https://image.tmdb.org/t/p/w500/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg",
    "year": "2023",
    "runtime": "93m",
    "genre": "Family / Comedy / Adventure / Fantasy / Animation",
    "director": "Aaron Horvath, Michael Jelenic",
    "cast": "Chris Pratt, Anya Taylor-Joy, Charlie Day, Jack Black, Keegan-Michael Key, Seth Rogen",
    "synopsis": "While working underground to fix a water main, Brooklyn plumbers—and brothers—Mario and Luigi are transported down a mysterious pipe and wander into a magical new world. But when the brothers are separated, Mario embarks on an epic quest to find Luigi.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "animated"
    ],
    "rated": "PG"
  },
  {
    "title": "Super Mario Galaxy Movie, The",
    "tmdbTitle": "The Super Mario Galaxy Movie",
    "type": "movie",
    "tmdbId": 1226863,
    "poster": "https://image.tmdb.org/t/p/w500/eJGWx219ZcEMVQJhAgMiqo8tYY.jpg",
    "year": "2026",
    "runtime": "98m",
    "genre": "Family / Comedy / Adventure / Fantasy / Animation",
    "rated": "PG",
    "director": "Aaron Horvath, Michael Jelenic",
    "cast": "Chris Pratt, Charlie Day, Anya Taylor-Joy, Jack Black, Keegan-Michael Key, Benny Safdie",
    "synopsis": "Having thwarted Bowser's previous plot to marry Princess Peach, Mario and Luigi now face a fresh threat in Bowser Jr., who is determined to liberate his father from captivity and restore the family legacy. Alongside companions new and old, the brothers travel across the stars to stop the young heir's crusade.",
    "physical": [
      "Blu-ray",
      "4K"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "animated"
    ]
  },
  {
    "title": "Super Troopers",
    "tmdbTitle": "Super Troopers",
    "type": "movie",
    "tmdbId": 39939,
    "poster": "https://image.tmdb.org/t/p/w500/yJyxPItcLNVfYr7idOphQTmQ9hK.jpg",
    "year": "2001",
    "runtime": "100m",
    "genre": "Comedy / Crime / Mystery",
    "director": "Jay Chandrasekhar",
    "cast": "Jay Chandrasekhar, Kevin Heffernan, Steve Lemme, Paul Soter, Erik Stolhanske, Brian Cox",
    "synopsis": "Five bored, occasionally high and always ineffective Vermont state troopers must prove their worth to the governor or lose their jobs. After stumbling on a drug ring, they plan to make a bust, but a rival police force is out to steal the glory.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Superman",
    "tmdbTitle": "Superman",
    "type": "movie",
    "tmdbId": 1061474,
    "poster": "https://image.tmdb.org/t/p/w500/ombsmhYUqR4qqOLOxAyr5V8hbyv.jpg",
    "year": "2025",
    "runtime": "130m",
    "genre": "Science Fiction / Adventure / Action",
    "rated": "PG-13",
    "director": "James Gunn",
    "cast": "David Corenswet, Rachel Brosnahan, Nicholas Hoult, Edi Gathegi, Nathan Fillion, Isabela Merced",
    "synopsis": "Superman, a journalist in Metropolis, embarks on a journey to reconcile his Kryptonian heritage with his human upbringing as Clark Kent.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Surviving Christmas",
    "type": "movie",
    "tmdbId": 15566,
    "poster": "https://image.tmdb.org/t/p/w500/8jHtvFpCOOqp2U2qwI3L3h10cUv.jpg",
    "year": "2004",
    "runtime": "91m",
    "genre": "Comedy / Romance",
    "director": "Mike Mitchell",
    "cast": "Ben Affleck, James Gandolfini, Christina Applegate, Catherine O'Hara, Josh Zuckerman, Bill Macy",
    "synopsis": "A wealthy executive, Drew Latham (Ben Affleck) has no close relationships and becomes nostalgic for his childhood home as Christmas approaches. When he visits the house and finds another family living there, he offers the residents, Tom Valco (James Gandolfini) and his wife, Christine (Catherine O'Hara), a large sum of money to pretend they are his parents. Soon Drew tests the couple's patience, and, when their daughter, Alicia (Christina Applegate), arrives, things get increasingly tense.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "christmas"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Surviving Christmas"
  },
  {
    "title": "Sweeney Todd: The Demon Barber of Fleet Street",
    "type": "movie",
    "tmdbId": 13885,
    "poster": "https://image.tmdb.org/t/p/w500/gAW4J1bkRjZKmFsJsIiOBASeoAp.jpg",
    "year": "2007",
    "runtime": "116m",
    "genre": "Drama / Music / Horror",
    "director": "Tim Burton",
    "cast": "Johnny Depp, Helena Bonham Carter, Alan Rickman, Timothy Spall, Sacha Baron Cohen, Jamie Campbell Bower",
    "synopsis": "The infamous story of Benjamin Barker, a.k.a Sweeney Todd, who sets up a barber shop down in London which is the basis for a sinister partnership with his fellow tenant, Mrs. Lovett. Based on the hit Broadway musical.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "R",
    "tmdbTitle": "Sweeney Todd: The Demon Barber of Fleet Street"
  },
  {
    "title": "Sweet Home Alabama",
    "type": "movie",
    "tmdbId": 11529,
    "poster": "https://image.tmdb.org/t/p/w500/698cbxq0SRwCdOPG5Bwi7JDk12d.jpg",
    "year": "2002",
    "runtime": "108m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Andy Tennant",
    "cast": "Reese Witherspoon, Josh Lucas, Patrick Dempsey, Candice Bergen, Mary Kay Place, Fred Ward",
    "synopsis": "New York fashion designer Melanie Carmichael suddenly finds herself engaged to the city's most eligible bachelor. But her past holds many secrets—including Jake, the redneck husband she married in high school, who refuses to divorce her. Bound and determined to end their contentious relationship once and for all, Melanie sneaks back home to Alabama to confront her past.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "Sweet Home Alabama"
  },
  {
    "title": "Sweetest Thing, The",
    "type": "movie",
    "tmdbId": 11812,
    "poster": "https://image.tmdb.org/t/p/w500/qLysz4B5YmiDq52Op0zq4eD75LC.jpg",
    "year": "2002",
    "runtime": "84m",
    "genre": "Romance / Comedy / Rom-Com",
    "director": "Roger Kumble",
    "cast": "Cameron Diaz, Christina Applegate, Selma Blair, Thomas Jane, Jason Bateman, Parker Posey",
    "synopsis": "Christina's love life is stuck in neutral. After years of avoiding the hazards of a meaningful relationship, one night while club-hopping with her girlfriends, she meets Peter, her perfect match. Fed up with playing games, she finally gets the courage to let her guard down and follow her heart, only to discover that Peter has suddenly left town. Accompanied by Courtney, she sets out to capture the one that got away.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "The Sweetest Thing"
  },
  {
    "title": "Swimfan",
    "type": "movie",
    "tmdbId": 20616,
    "poster": "https://image.tmdb.org/t/p/w500/mOAiqOivdVecMu0yhumN6pzDWmo.jpg",
    "year": "2002",
    "runtime": "84m",
    "genre": "Thriller / Mystery / Romance / Drama",
    "director": "John Polson",
    "cast": "Jesse Bradford, Erika Christensen, Shiri Appleby, Kate Burton, Jason Ritter, Peter Hermann",
    "synopsis": "Ben Cronin has it all: the admiration of his many friends, a terrific girlfriend, and he's on the fast-track to an athletic scholarship. Ben's rock-solid, promising future and romance are turned upside-down with the arrival of Madison Bell. Madison, the new girl in town, quickly sets her sights on the impressionable Ben. While their first few meetings are innocent enough, the obsessive and seductive Madison wants more ... much more.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "Swimfan",
    "rated": "PG-13"
  },
  {
    "title": "Swingers",
    "tmdbTitle": "Swingers",
    "type": "movie",
    "tmdbId": 10218,
    "poster": "https://image.tmdb.org/t/p/w500/rRjWk68kU3a2so4lgr3TKB7Y5vA.jpg",
    "year": "1996",
    "runtime": "96m",
    "genre": "Comedy / Drama",
    "director": "Doug Liman",
    "cast": "Jon Favreau, Vince Vaughn, Ron Livingston, Patrick Van Horn, Alex Désert, Heather Graham",
    "synopsis": "After 6 years together, Mike's girlfriend leaves him, so he travels to LA to be a star. Six months on, he's still not doing very well— so a few of his friends try to reconnect him to the social scene and hopefully help him forget his failed relationship.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Sword in the Stone, The",
    "tmdbTitle": "The Sword in the Stone",
    "type": "movie",
    "tmdbId": 9078,
    "poster": "https://image.tmdb.org/t/p/w500/7lyeeuhGAJSNXYEW34S8mJ1bwI8.jpg",
    "year": "1963",
    "runtime": "79m",
    "genre": "Animation / Family / Fantasy",
    "director": "Wolfgang Reitherman",
    "cast": "Sebastian Cabot, Karl Swenson, Junius Matthews, Martha Wentworth, Norman Alden, Rickie Sorensen",
    "synopsis": "Wart is a young boy who aspires to be a knight's squire. On a hunting trip he falls in on Merlin, a powerful but amnesiac wizard who has plans for him beyond mere squiredom. He starts by trying to give him an education, believing that once one has an education, one can go anywhere. Needless to say, it doesn't quite work out that way.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Take the Lead",
    "type": "movie",
    "tmdbId": 12763,
    "poster": "https://image.tmdb.org/t/p/w500/vkGSs0eeOOISEe9jddBZnRSkn46.jpg",
    "year": "2006",
    "runtime": "118m",
    "genre": "Drama / Music",
    "director": "Liz Friedlander",
    "cast": "Antonio Banderas, Rob Brown, Yaya DaCosta, Alfre Woodard, John Ortiz, Laura Benanti",
    "synopsis": "A former professional dancer volunteers to teach dance in the New York public school system and, while his background first clashes with his students' tastes, together they create a completely new style of dance. Based on the story of ballroom dancer, Pierre Dulane.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "Take the Lead"
  },
  {
    "title": "Taken",
    "type": "movie",
    "tmdbId": 8681,
    "poster": "https://image.tmdb.org/t/p/w500/ognkaUSNgJe1a2pjB4UNdzEo5jT.jpg",
    "year": "2008",
    "runtime": "94m",
    "genre": "Action / Thriller",
    "director": "Pierre Morel",
    "cast": "Liam Neeson, Maggie Grace, Famke Janssen, Olivier Rabourdin, Katie Cassidy, Nicolas Giraud",
    "synopsis": "Bryan Mills, a former government operative, is trying to reconnect with his teenage daughter Kim. After reluctantly agreeing with his ex-wife to let Kim go to Paris on vacation with a friend, his worst nightmare comes true. While on the phone with his daughter shortly after she arrives in Paris, she and her friend are abducted by a gang of human traffickers. Working against the clock, Bryan relies on his extensive training and skills to track down the ruthless gang that abducted her and launch a one-man war to rescue his daughter.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "Taken"
  },
  {
    "title": "Talladega Nights: The Ballad of Ricky Bobby",
    "type": "movie",
    "tmdbId": 9718,
    "poster": "https://image.tmdb.org/t/p/w500/3iCiTqsmJz1mO85AHzTiHNkRmb6.jpg",
    "year": "2006",
    "runtime": "108m",
    "genre": "Comedy",
    "director": "Adam McKay",
    "cast": "Will Ferrell, John C. Reilly, Sacha Baron Cohen, Gary Cole, Leslie Bibb, Michael Clarke Duncan",
    "synopsis": "The fastest man on four wheels, Ricky Bobby, is one of the greatest drivers in NASCAR history. A big, hairy American winning machine, Ricky has everything a dimwitted daredevil could want, a luxurious mansion, a smokin' hot wife, and all the fast food he can eat. But Ricky's turbo-charged lifestyle hits an unexpected speed bump when he's bested by flamboyant Euro-idiot Jean Girard and reduced to a fear-ridden wreck.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "Talladega Nights: The Ballad of Ricky Bobby"
  },
  {
    "title": "Tangled",
    "tmdbTitle": "Tangled",
    "type": "movie",
    "tmdbId": 38757,
    "poster": "https://image.tmdb.org/t/p/w500/ym7Kst6a4uodryxqbGOxmewF235.jpg",
    "year": "2010",
    "runtime": "100m",
    "genre": "Animation / Family / Adventure",
    "director": "Byron Howard, Nathan Greno",
    "cast": "Mandy Moore, Zachary Levi, Donna Murphy, Ron Perlman, M.C. Gainey, Jeffrey Tambor",
    "synopsis": "Feisty teenager Rapunzel, who has long and magical hair, wants to go and see sky lanterns on her eighteenth birthday, but she's bound to a tower by her overprotective mother. She strikes a deal with Flynn Rider, a charming wanted thief, and the duo set off on an action-packed escapade.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "PG"
  },
  {
    "title": "Tango & Cash",
    "type": "movie",
    "tmdbId": 9618,
    "poster": "https://image.tmdb.org/t/p/w500/jxxxjTu87OSmQYkMFF7MgOEDXRn.jpg",
    "year": "1989",
    "runtime": "104m",
    "genre": "Action / Crime / Comedy / Thriller",
    "director": "Andrei Konchalovsky",
    "cast": "Sylvester Stallone, Kurt Russell, Teri Hatcher, Jack Palance, Brion James, James Hong",
    "synopsis": "Ray Tango and Gabriel Cash are two successful narcotics detectives who can't stand each other. Crime lord Yves Perret, furious at the loss of income they have caused him, plots an elaborate revenge against them.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R",
    "tmdbTitle": "Tango & Cash"
  },
  {
    "title": "Tarzan",
    "tmdbTitle": "Tarzan",
    "type": "movie",
    "tmdbId": 37135,
    "poster": "https://image.tmdb.org/t/p/w500/bTvHlcqiOjGa3lFtbrTLTM3zasY.jpg",
    "year": "1999",
    "runtime": "88m",
    "genre": "Animation / Family / Adventure",
    "director": "Chris Buck, Kevin Lima",
    "cast": "Tony Goldwyn, Minnie Driver, Glenn Close, Alex D. Linz, Rosie O'Donnell, Brian Blessed",
    "synopsis": "Tarzan was a small orphan who was raised by an ape named Kala since he was a child. He believed that this was his family, but on an expedition Jane Porter is rescued by Tarzan. He then finds out that he's human. Now Tarzan must make the decision as to which family he should belong to...",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Ted Lasso - Complete First Season",
    "tmdbTitle": "Ted Lasso",
    "type": "tv",
    "tmdbId": 97546,
    "poster": "https://image.tmdb.org/t/p/w500/oX7QdfiQEbyvIvpKgJHRCgbrLdK.jpg",
    "year": "2020",
    "runtime": "",
    "genre": "Drama / Comedy",
    "rated": "TV-MA",
    "director": "",
    "cast": "Jason Sudeikis, Hannah Waddingham, Jeremy Swift, Brett Goldstein, Brendan Hunt, Juno Temple",
    "synopsis": "Ted Lasso, an American football coach, moves to England when he's hired to manage a soccer team—despite having no experience. With cynical players and a doubtful town, will he get them to see the Ted Lasso Way?",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "season": 1
  },
  {
    "title": "Ted Lasso - Complete Second Season",
    "tmdbTitle": "Ted Lasso",
    "type": "tv",
    "tmdbId": 97546,
    "poster": "https://image.tmdb.org/t/p/w500/a3tL7vRFN63zE8IrpjLHtheAcBM.jpg",
    "year": "2021",
    "runtime": "",
    "genre": "Drama / Comedy",
    "rated": "TV-MA",
    "director": "",
    "cast": "Jason Sudeikis, Hannah Waddingham, Jeremy Swift, Brett Goldstein, Brendan Hunt, Juno Temple",
    "synopsis": "Ted Lasso, an American football coach, moves to England when he's hired to manage a soccer team—despite having no experience. With cynical players and a doubtful town, will he get them to see the Ted Lasso Way?",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "season": 2
  },
  {
    "title": "Ted Lasso - Complete Third Season",
    "tmdbTitle": "Ted Lasso",
    "type": "tv",
    "tmdbId": 97546,
    "poster": "https://image.tmdb.org/t/p/w500/7NS4VYNTm2J1XQk5OVUwImbV4vZ.jpg",
    "year": "2023",
    "runtime": "",
    "genre": "Drama / Comedy",
    "rated": "TV-MA",
    "director": "",
    "cast": "Jason Sudeikis, Hannah Waddingham, Jeremy Swift, Brett Goldstein, Brendan Hunt, Juno Temple",
    "synopsis": "Ted Lasso, an American football coach, moves to England when he's hired to manage a soccer team—despite having no experience. With cynical players and a doubtful town, will he get them to see the Ted Lasso Way?",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "season": 3
  },
  {
    "title": "Ted Lasso - The Richmond Way",
    "tmdbTitle": "Ted Lasso",
    "type": "tv",
    "tmdbId": 97546,
    "poster": "https://image.tmdb.org/t/p/w500/uRHsiw1wLxPHFXkkv4Ix1s0O6f4.jpg",
    "year": "2020",
    "runtime": "",
    "genre": "Drama / Comedy",
    "director": "Jason Sudeikis, Bill Lawrence",
    "cast": "Jason Sudeikis, Hannah Waddingham, Jeremy Swift, Brett Goldstein, Brendan Hunt, Juno Temple",
    "synopsis": "Ted Lasso, an American football coach, moves to England when he's hired to manage a soccer team—despite having no experience. With cynical players and a doubtful town, will he get them to see the Ted Lasso Way?",
    "physical": [
      "Blu-ray"
    ],
    "digital": [],
    "rated": "TV-MA"
  },
  {
    "title": "Teen Witch",
    "tmdbTitle": "Teen Witch",
    "type": "movie",
    "tmdbId": 25199,
    "poster": "https://image.tmdb.org/t/p/w500/8UNA7PZ9gpoIgELB13bKCwOuICp.jpg",
    "year": "1989",
    "runtime": "94m",
    "genre": "Comedy / Fantasy / Romance",
    "director": "Dorian Walker",
    "cast": "Robyn Lively, Dan Gauthier, Joshua John Miller, Caren Kaye, Dick Sargent, Lisa Fuller",
    "synopsis": "Louise is not very popular at her highschool. Then she learns that she's descended from the witches of Salem and has inherited their powers. At first she uses them to get back at the girls and teachers who teased her and to win the heart of the handsome footballer's captain. But soon she has doubts if it's right to 'cheat' her way to popularity.",
    "physical": [],
    "digital": [
      "Prime"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Teen Wolf",
    "type": "movie",
    "tmdbId": 11824,
    "poster": "https://image.tmdb.org/t/p/w500/bv9rY9eoue2Hat6tcvrKVQ0ow8v.jpg",
    "year": "1985",
    "runtime": "92m",
    "genre": "Comedy / Fantasy / Romance",
    "director": "Rod Daniel",
    "cast": "Michael J. Fox, James Hampton, Susan Ursitti, Jerry Levine, Matt Adler, Lorie Griffin",
    "synopsis": "When a shy teenager's new-found powers help him score at basketball - and with the popular girls - he has some pretty hairy decisions to make.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG",
    "tmdbTitle": "Teen Wolf"
  },
  {
    "title": "Teen Wolf Too",
    "type": "movie",
    "tmdbId": 15582,
    "poster": "https://image.tmdb.org/t/p/w500/unfbmoUTIsQzQF09RJZVN1GKr6b.jpg",
    "year": "1987",
    "runtime": "95m",
    "genre": "Comedy / Fantasy / Family",
    "director": "Christopher Leitch",
    "cast": "Jason Bateman, Kim Darby, John Astin, Paul Sand, Mark Holton, James Hampton",
    "synopsis": "Although awkward college student Todd Howard is particularly adept at science, he's paying for school with an athletic scholarship that he will lose should he not fare well in an upcoming boxing tournament. Luckily for Todd, he has inherited the same family curse that once turned his cousin into a werewolf. As he transforms into the hairy, fanged, howling monster, he finds both his physical agility and his popularity skyrocketing -- but at what cost?",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG",
    "tmdbTitle": "Teen Wolf Too"
  },
  {
    "title": "Teenage Mutant Ninja Turtles",
    "tmdbTitle": "Teenage Mutant Ninja Turtles",
    "type": "movie",
    "tmdbId": 1498,
    "poster": "https://image.tmdb.org/t/p/w500/shfAU6xIIEAEtsloIT3n9Fscz2E.jpg",
    "year": "1990",
    "runtime": "93m",
    "genre": "Science Fiction / Action / Adventure / Comedy / Family",
    "director": "Steve Barron",
    "cast": "Brian Tochi, Josh Pais, Corey Feldman, Robbie Rist, Judith Hoag, Elias Koteas",
    "synopsis": "A quartet of humanoid turtles, trained by their mentor in Ninjutsu, must learn to work together to face the menace of Shredder and the Foot Clan.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG"
  },
  {
    "title": "Terminator 2: Judgment Day",
    "type": "movie",
    "tmdbId": 280,
    "poster": "https://image.tmdb.org/t/p/w500/jFTVD4XoWQTcg7wdyJKa8PEds5q.jpg",
    "year": "1991",
    "runtime": "137m",
    "genre": "Action / Thriller / Science Fiction",
    "director": "James Cameron",
    "cast": "Arnold Schwarzenegger, Linda Hamilton, Edward Furlong, Robert Patrick, Earl Boen, Joe Morton",
    "synopsis": "Ten years after the events of the original, a reprogrammed T-800 is sent back in time to protect young John Connor from the shape-shifting T-1000. Together with his mother Sarah, he fights to stop Skynet from triggering a nuclear apocalypse.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Terminator 2: Judgment Day"
  },
  {
    "title": "Terminator Salvation",
    "type": "movie",
    "tmdbId": 534,
    "poster": "https://image.tmdb.org/t/p/w500/gw6JhlekZgtKUFlDTezq3j5JEPK.jpg",
    "year": "2009",
    "runtime": "115m",
    "genre": "Action / Science Fiction / Thriller",
    "director": "McG",
    "cast": "Christian Bale, Sam Worthington, Moon Bloodgood, Helena Bonham Carter, Anton Yelchin, Common",
    "synopsis": "All grown up in post-apocalyptic 2018, John Connor must lead the resistance of humans against the increasingly dominating militaristic robots. But when Marcus Wright appears, his existence confuses the mission as Connor tries to determine whether Wright has come from the future or the past -- and whether he's friend or foe.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "Terminator Salvation"
  },
  {
    "title": "Terminator, The",
    "type": "movie",
    "tmdbId": 218,
    "poster": "https://image.tmdb.org/t/p/w500/qvktm0BHcnmDpul4Hz01GIazWPr.jpg",
    "year": "1984",
    "runtime": "108m",
    "genre": "Action / Thriller / Science Fiction",
    "director": "James Cameron",
    "cast": "Arnold Schwarzenegger, Michael Biehn, Linda Hamilton, Paul Winfield, Lance Henriksen, Rick Rossovich",
    "synopsis": "In the post-apocalyptic future, reigning tyrannical supercomputers teleport a cyborg assassin known as the \"Terminator\" back to 1984 to kill Sarah Connor, whose unborn son is destined to lead insurgents against 21st century mechanical hegemony. Meanwhile, the human-resistance movement dispatches a lone warrior to safeguard Sarah. Can he stop the virtually indestructible killing machine?",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "The Terminator"
  },
  {
    "title": "Thank You for Smoking",
    "type": "movie",
    "tmdbId": 9388,
    "poster": "https://image.tmdb.org/t/p/w500/41bMmglWT72OaRXrMROEyksOf3J.jpg",
    "year": "2005",
    "runtime": "92m",
    "genre": "Comedy / Drama",
    "director": "Jason Reitman",
    "cast": "Aaron Eckhart, Maria Bello, Cameron Bright, Adam Brody, Sam Elliott, Katie Holmes",
    "synopsis": "Nick Naylor is a charismatic spin-doctor for Big Tobacco who'll fight to protect America's right to smoke -- even if it kills him -- while still remaining a role model for his 12-year old son. When he incurs the wrath of a senator bent on snuffing out cigarettes, Nick's powers of \"filtering the truth\" will be put to the test.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Thank You for Smoking"
  },
  {
    "title": "That Touch of Mink",
    "tmdbTitle": "That Touch of Mink",
    "type": "movie",
    "tmdbId": 12708,
    "poster": "https://image.tmdb.org/t/p/w500/eEG29x9cljGKL2GPmRK9IByyL9e.jpg",
    "year": "1962",
    "runtime": "99m",
    "genre": "Rom-Com / Comedy / Romance",
    "director": "Delbert Mann",
    "cast": "Cary Grant, Doris Day, Gig Young, Audrey Meadows, Alan Hewitt, John Astin",
    "synopsis": "Cathy Timberlake is en route to a job interview when a car transporting businessman Philip Shayne covers her in mud. He sends his assistant, Roger, to apologize, but upon meeting Cathy, Roger knows that she would be a suitable match for his boss. Despite their mutual attraction, Cathy and Philip want different things. Philip wants a fling, while Cathy wants a marriage. As they travel to exotic locales, their differing motivations are put to the test.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "rated": "NR"
  },
  {
    "title": "That's My Boy",
    "type": "movie",
    "tmdbId": 87428,
    "poster": "https://image.tmdb.org/t/p/w500/oaLhdRsZ5Mq8VfZtA4Wlvjzzn0X.jpg",
    "year": "2012",
    "runtime": "116m",
    "genre": "Comedy",
    "director": "Sean Anders",
    "cast": "Adam Sandler, Andy Samberg, Leighton Meester, Vanilla Ice, Tony Orlando, Will Forte",
    "synopsis": "While in his teens, Donny fathered a son, Todd, and raised him as a single parent up until Todd's 18th birthday. Now, after not seeing each other for years, Todd's world comes crashing down when Donny resurfaces just before Todd's wedding.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R",
    "tmdbTitle": "That's My Boy"
  },
  {
    "title": "Thelma & Louise",
    "tmdbTitle": "Thelma & Louise",
    "type": "movie",
    "tmdbId": 1541,
    "poster": "https://image.tmdb.org/t/p/w500/vbRAGLzbC75QfiKD1lKjmnQGuph.jpg",
    "year": "1991",
    "runtime": "130m",
    "genre": "Drama / Crime / Adventure",
    "director": "Ridley Scott",
    "cast": "Susan Sarandon, Geena Davis, Harvey Keitel, Michael Madsen, Christopher McDonald, Stephen Tobolowsky",
    "synopsis": "Taking a break from their dreary lives, close friends Thelma and Louise embark on a short weekend trip that ends in unforeseen incriminating circumstances. As fugitives, both women rediscover the strength of their bond and their newfound resilience.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "There's Something About Mary",
    "tmdbTitle": "There's Something About Mary",
    "type": "movie",
    "tmdbId": 544,
    "poster": "https://image.tmdb.org/t/p/w500/slJD1Dvnsf15LoeqhERsyzisAdn.jpg",
    "year": "1998",
    "runtime": "120m",
    "genre": "Romance / Comedy / Rom-Com",
    "director": "Peter Farrelly, Bobby Farrelly",
    "cast": "Cameron Diaz, Matt Dillon, Ben Stiller, Lee Evans, Chris Elliott, Lin Shaye",
    "synopsis": "For Ted, prom night went about as bad as it’s possible for any night to go. Thirteen years later, he finally gets another chance with his old prom date, only to run up against other suitors including the sleazy detective he hired to find her.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "This Old Cub",
    "type": "misc",
    "tmdbId": 59906,
    "poster": "https://image.tmdb.org/t/p/w500/kvSrWSJajSIuuBWj6pzcD8v0E22.jpg",
    "year": "2004",
    "runtime": "86m",
    "genre": "Documentary",
    "director": "Jeff Santo",
    "cast": "Ron Santo, Joe Mantegna, Dennis Farina, Dennis Franz, Pat Hughes, Bill Murray",
    "synopsis": "Jeff Santo explores the life and career of his father, Chicago Cub great Ron Santo.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "NR",
    "tmdbTitle": "This Old Cub"
  },
  {
    "title": "Thor",
    "tmdbTitle": "Thor",
    "type": "movie",
    "tmdbId": 10195,
    "poster": "https://image.tmdb.org/t/p/w500/prSfAi1xGrhLQNxVSUFh61xQ4Qy.jpg",
    "year": "2011",
    "runtime": "115m",
    "genre": "Adventure / Fantasy / Action",
    "director": "Kenneth Branagh",
    "cast": "Chris Hemsworth, Natalie Portman, Tom Hiddleston, Anthony Hopkins, Stellan Skarsgård, Kat Dennings",
    "synopsis": "Against his father Odin's will, The Mighty Thor - a powerful but arrogant warrior god - recklessly reignites an ancient war. Thor is cast down to Earth and forced to live among humans as punishment. Once here, Thor learns what it takes to be a true hero when the most dangerous villain of his world sends the darkest forces of Asgard to invade Earth.",
    "physical": [
      "Blu-ray",
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Thor: The Dark World",
    "type": "movie",
    "tmdbId": 76338,
    "poster": "https://image.tmdb.org/t/p/w500/wp6OxE4poJ4G7c0U2ZIXasTSMR7.jpg",
    "year": "2013",
    "runtime": "112m",
    "genre": "Action / Adventure / Fantasy",
    "director": "Alan Taylor",
    "cast": "Chris Hemsworth, Natalie Portman, Tom Hiddleston, Christopher Eccleston, Anthony Hopkins, Jaimie Alexander",
    "synopsis": "Thor fights to restore order across the cosmos… but an ancient race led by the vengeful Malekith returns to plunge the universe back into darkness. Faced with an enemy that even Odin and Asgard cannot withstand, Thor must embark on his most perilous and personal journey yet, one that will reunite him with Jane Foster and force him to sacrifice everything to save us all.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Thor: The Dark World"
  },
  {
    "title": "Three to Tango",
    "type": "movie",
    "tmdbId": 10563,
    "poster": "https://image.tmdb.org/t/p/w500/z2EhRgWvzNa2NgoX0uModV6mEb2.jpg",
    "year": "1999",
    "runtime": "98m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Damon Santostefano",
    "cast": "Matthew Perry, Neve Campbell, Dylan McDermott, Oliver Platt, Cylk Cozart, John C. McGinley",
    "synopsis": "Oscar and Peter land a career-making opportunity when a Chicago tycoon chooses them to compete for the design of a cultural center. The tycoon mistakenly believes that Oscar is gay and has him spy on his mistress Amy. Oscar goes along with it and ends up falling in love with Amy.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "Three to Tango",
    "rated": "PG-13"
  },
  {
    "title": "Tick, The",
    "tmdbTitle": "The Tick",
    "type": "tv",
    "tmdbId": 14651,
    "poster": "https://image.tmdb.org/t/p/w500/oy2Wr3XtH0UybnnQPjJUjU5Jsyf.jpg",
    "year": "2001",
    "runtime": "22m",
    "genre": "Comedy",
    "director": "",
    "cast": "Patrick Warburton, David Burke, Liz Vassey, Nestor Carbonell",
    "synopsis": "Based on Ben Edlund's cult comic, a mysterious blue avenger teams up with an odd group of superheroes to fight crime.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "TV-PG"
  },
  {
    "title": "Ticket to Paradise",
    "tmdbTitle": "Ticket to Paradise",
    "type": "movie",
    "tmdbId": 800939,
    "poster": "https://image.tmdb.org/t/p/w500/1tzERH50P5c2mFWtLbgixzLZS1L.jpg",
    "year": "2022",
    "runtime": "104m",
    "genre": "Drama / Comedy / Romance / Rom-Com",
    "rated": "PG-13",
    "director": "Ol Parker",
    "cast": "Julia Roberts, George Clooney, Kaitlyn Dever, Billie Lourd, Maxime Bouttier, Lucas Bravo",
    "synopsis": "Divorced couple Georgia and David find themselves on a shared mission: they team up and travel to Bali to stop their daughter Lily from making the same mistake they once made 25 years ago.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Tin Cup",
    "tmdbTitle": "Tin Cup",
    "type": "movie",
    "tmdbId": 10478,
    "poster": "https://image.tmdb.org/t/p/w500/rB7OvMmjcBFoogleORaUqrRgp8g.jpg",
    "year": "1996",
    "runtime": "135m",
    "genre": "Romance / Comedy / Rom-Com",
    "rated": "R",
    "director": "Ron Shelton",
    "cast": "Kevin Costner, Rene Russo, Don Johnson, Cheech Marin, Linda Hart, Dennis Burkley",
    "synopsis": "A washed up golf pro working at a driving range tries to qualify for the US Open in order to win the heart of his succesful rival's girlfriend.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Titanic",
    "tmdbTitle": "Titanic",
    "type": "movie",
    "tmdbId": 597,
    "poster": "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    "year": "1997",
    "runtime": "194m",
    "genre": "Drama / Romance",
    "rated": "PG-13",
    "director": "James Cameron",
    "cast": "Leonardo DiCaprio, Kate Winslet, Billy Zane, Kathy Bates, Frances Fisher, Gloria Stuart",
    "synopsis": "101-year-old Rose DeWitt Bukater tells the story of her life aboard the Titanic, 84 years later. A young Rose boards the ship with her mother and fiancé. Meanwhile, Jack Dawson and Fabrizio De Rossi win third-class tickets aboard the ship. Rose tells the whole story from Titanic's departure through to its death—on its first and last voyage—on April 15, 1912.",
    "physical": [],
    "digital": [
      "Fandango"
    ]
  },
  {
    "title": "To Catch a Thief",
    "tmdbTitle": "To Catch a Thief",
    "type": "movie",
    "tmdbId": 381,
    "poster": "https://image.tmdb.org/t/p/w500/cbMRkBGBgo3aLJK2M4MyicvkPLQ.jpg",
    "year": "1955",
    "runtime": "106m",
    "genre": "Mystery / Romance / Thriller",
    "director": "Alfred Hitchcock",
    "cast": "Cary Grant, Grace Kelly, Jessie Royce Landis, John Williams, Charles Vanel, Brigitte Auber",
    "synopsis": "When a string of jewel robberies hits the French Riviera, suspicion falls on retired thief John “The Cat” Robie. To clear his name, he sets out to trap the copycat himself—entangling a wealthy widow and her beguiling daughter in a seductive game of pursuit, deception, and desire.",
    "physical": [],
    "digital": [
      "Fandango"
    ],
    "rated": "PG"
  },
  {
    "title": "Tombstone",
    "type": "movie",
    "tmdbId": 11969,
    "poster": "https://image.tmdb.org/t/p/w500/wGFCvylul8iEQhJOKfwZGGvXMzA.jpg",
    "year": "1993",
    "runtime": "130m",
    "genre": "Western / Action",
    "director": "George P. Cosmatos",
    "cast": "Kurt Russell, Val Kilmer, Michael Biehn, Powers Boothe, Robert John Burke, Dana Delany",
    "synopsis": "Legendary marshal Wyatt Earp, now a weary gunfighter, joins his brothers Morgan and Virgil to pursue their collective fortune in the thriving mining town of Tombstone. But Earp is forced to don a badge again and get help from his notorious pal Doc Holliday when a gang of renegade brigands and rustlers begins terrorizing the town.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Tombstone"
  },
  {
    "title": "Tommy Boy",
    "type": "movie",
    "tmdbId": 11381,
    "poster": "https://image.tmdb.org/t/p/w500/jeEM8v1OA9u6F5NC2lzXD04Ls1U.jpg",
    "year": "1995",
    "runtime": "98m",
    "genre": "Comedy",
    "director": "Peter Segal",
    "cast": "Chris Farley, David Spade, Brian Dennehy, Julie Warner, Bo Derek, Rob Lowe",
    "synopsis": "To save the family business, two ne’er-do-well traveling salesmen hit the road with disastrously funny consequences.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Tommy Boy"
  },
  {
    "title": "Top Gun",
    "type": "movie",
    "tmdbId": 744,
    "poster": "https://image.tmdb.org/t/p/w500/xUuHj3CgmZQ9P2cMaqQs4J0d4Zc.jpg",
    "year": "1986",
    "runtime": "110m",
    "genre": "Action / Drama / Romance",
    "director": "Tony Scott",
    "cast": "Tom Cruise, Kelly McGillis, Val Kilmer, Anthony Edwards, Tom Skerritt, Michael Ironside",
    "synopsis": "For Lieutenant Pete 'Maverick' Mitchell and his friend and co-pilot Nick 'Goose' Bradshaw, being accepted into an elite training school for fighter pilots is a dream come true. But a tragedy, as well as personal demons, will threaten Pete's dreams of becoming an ace pilot.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG",
    "tmdbTitle": "Top Gun"
  },
  {
    "title": "Top Gun: Maverick",
    "type": "movie",
    "tmdbId": 361743,
    "poster": "https://image.tmdb.org/t/p/w500/n0YuM4f5lvGAP6MAW2kBIzugXnc.jpg",
    "year": "2022",
    "runtime": "131m",
    "genre": "Action / Drama",
    "director": "Joseph Kosinski",
    "cast": "Tom Cruise, Miles Teller, Jennifer Connelly, Bashir Salahuddin, Jon Hamm, Charles Parnell",
    "synopsis": "After more than thirty years of service as one of the Navy’s top aviators, and dodging the advancement in rank that would ground him, Pete “Maverick” Mitchell finds himself training a detachment of TOP GUN graduates for a specialized mission the likes of which no living pilot has ever seen.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Top Gun: Maverick"
  },
  {
    "title": "Total Recall",
    "type": "movie",
    "tmdbId": 861,
    "poster": "https://image.tmdb.org/t/p/w500/wVbeL6fkbTKSmNfalj4VoAUUqJv.jpg",
    "year": "1990",
    "runtime": "113m",
    "genre": "Action / Adventure / Science Fiction",
    "director": "Paul Verhoeven",
    "cast": "Arnold Schwarzenegger, Rachel Ticotin, Sharon Stone, Michael Ironside, Marshall Bell, Michael Champion",
    "synopsis": "Construction worker Douglas Quaid's obsession with the planet Mars leads him to visit Rekall, a virtual vacation company that manufactures memories. When something goes wrong during Quaid's memory implant procedure, his life turns upside down, leading him to question what is reality and what isn't.",
    "physical": [
      "DVD",
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R",
    "tmdbTitle": "Total Recall"
  },
  {
    "title": "Town, The",
    "tmdbTitle": "The Town",
    "type": "movie",
    "tmdbId": 23168,
    "poster": "https://image.tmdb.org/t/p/w500/3NIzyXkfylsjflRKSz8Fts3lXzm.jpg",
    "year": "2010",
    "runtime": "125m",
    "genre": "Crime / Drama / Thriller",
    "director": "Ben Affleck",
    "cast": "Ben Affleck, Jeremy Renner, Rebecca Hall, Jon Hamm, Blake Lively, George Carroll",
    "synopsis": "A proficient group of thieves rob a bank and hold the manager hostage. Things begin to get complicated when one of the crew members falls in love with her.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Toy Story",
    "tmdbTitle": "Toy Story",
    "type": "movie",
    "tmdbId": 862,
    "poster": "https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg",
    "year": "1995",
    "runtime": "81m",
    "genre": "Family / Comedy / Animation / Adventure",
    "director": "John Lasseter",
    "cast": "Tom Hanks, Tim Allen, Don Rickles, Jim Varney, Wallace Shawn, John Ratzenberger",
    "synopsis": "Led by Woody, Andy's toys live happily in his room until Andy's birthday brings Buzz Lightyear onto the scene. Afraid of losing his place in Andy's heart, Woody plots against Buzz. But when circumstances separate Buzz and Woody from their owner, the duo eventually learns to put aside their differences.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Toy Story 2",
    "tmdbTitle": "Toy Story 2",
    "type": "movie",
    "tmdbId": 863,
    "poster": "https://image.tmdb.org/t/p/w500/4rbcp3ng8n1MKHjpeqW0L7Fnpzz.jpg",
    "year": "1999",
    "runtime": "92m",
    "genre": "Animation / Comedy / Family",
    "director": "John Lasseter",
    "cast": "Tom Hanks, Tim Allen, Joan Cusack, Kelsey Grammer, Don Rickles, Jim Varney",
    "synopsis": "Andy heads off to Cowboy Camp, leaving his toys to their own devices. Things shift into high gear when an obsessive toy collector named Al McWhiggen, owner of Al's Toy Barn kidnaps Woody. Andy's toys mount a daring rescue mission, Buzz Lightyear meets his match and Woody has to decide where he and his heart truly belong.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Toy Story 3",
    "tmdbTitle": "Toy Story 3",
    "type": "movie",
    "tmdbId": 10193,
    "poster": "https://image.tmdb.org/t/p/w500/AbbXspMOwdvwWZgVN0nabZq03Ec.jpg",
    "year": "2010",
    "runtime": "103m",
    "genre": "Animation / Family / Comedy",
    "director": "Lee Unkrich",
    "cast": "Tom Hanks, Tim Allen, Joan Cusack, Don Rickles, Wallace Shawn, John Ratzenberger",
    "synopsis": "Woody, Buzz, and the rest of Andy's toys haven't been played with in years. With Andy about to go to college, the gang find themselves accidentally left at a nefarious day care center. The toys must band together to escape and return home to Andy.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "G"
  },
  {
    "title": "Toys",
    "type": "movie",
    "tmdbId": 11597,
    "poster": "https://image.tmdb.org/t/p/w500/l0YBVvOvOxoOkggTZ70tNGvGQo4.jpg",
    "year": "1992",
    "runtime": "122m",
    "genre": "Comedy / Drama / Science Fiction",
    "director": "Barry Levinson",
    "cast": "Robin Williams, Michael Gambon, Joan Cusack, Robin Wright, LL Cool J, Donald O'Connor",
    "synopsis": "Leslie Zevo is a fun-loving inventor who must save his late father's toy factory from his evil uncle, Leland, a war-mongering general who rules the operation with an iron fist and builds weapons disguised as toys.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "Toys",
    "rated": "PG-13"
  },
  {
    "title": "Trading Places",
    "tmdbTitle": "Trading Places",
    "type": "movie",
    "tmdbId": 1621,
    "poster": "https://image.tmdb.org/t/p/w500/8mBuLCOcpWnmYtZc4aqtvDXslv6.jpg",
    "year": "1983",
    "runtime": "116m",
    "genre": "Comedy",
    "director": "John Landis",
    "cast": "Dan Aykroyd, Eddie Murphy, Ralph Bellamy, Don Ameche, Denholm Elliott, Jamie Lee Curtis",
    "synopsis": "A snobbish investor and a wily street con-artist find their positions reversed as part of a bet by two callous millionaires.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Transformers",
    "tmdbTitle": "Transformers",
    "type": "movie",
    "tmdbId": 1858,
    "poster": "https://image.tmdb.org/t/p/w500/lkZ9gqCEjzX85lKR6Jjd1uGAXNp.jpg",
    "year": "2007",
    "runtime": "144m",
    "genre": "Adventure / Science Fiction / Action",
    "director": "Michael Bay",
    "cast": "Shia LaBeouf, Megan Fox, Mark Ryan, Peter Cullen, Hugo Weaving, Josh Duhamel",
    "synopsis": "Young teenager Sam Witwicky becomes involved in the ancient struggle between two extraterrestrial factions of transforming robots – the heroic Autobots and the evil Decepticons. Sam holds the clue to unimaginable power and the Decepticons will stop at nothing to retrieve it.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Transformers",
    "type": "tv",
    "tmdbId": 4269,
    "poster": "https://image.tmdb.org/t/p/w500/h4DvodvcLWh7xdpj872Bq0V2DKS.jpg",
    "year": "1984",
    "runtime": "22m",
    "genre": "Animation / Kids / Action & Adventure / Sci-Fi & Fantasy",
    "director": "",
    "cast": "Peter Cullen, Frank Welker, Richard Gautier, Jack Angel, Susan Blu, Corey Burton",
    "synopsis": "The Transformers is the first animated television series in the Transformers franchise. The series depicts a war among giant robots that can transform into vehicles and other objects.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "TV-Y7",
    "tmdbTitle": "The Transformers"
  },
  {
    "title": "Transformers: Age of Extinction",
    "tmdbTitle": "Transformers: Age of Extinction",
    "type": "movie",
    "tmdbId": 91314,
    "poster": "https://image.tmdb.org/t/p/w500/jyzrfx2WaeY60kYZpPYepSjGz4S.jpg",
    "year": "2014",
    "runtime": "165m",
    "genre": "Science Fiction / Action / Adventure",
    "director": "Michael Bay",
    "cast": "Mark Wahlberg, Peter Cullen, Stanley Tucci, Kelsey Grammer, Nicola Peltz, Jack Reynor",
    "synopsis": "As humanity picks up the pieces after the battle of Chicago, a shadowy group reveals itself in an attempt to control the direction of history…while an ancient, powerful new menace sets Earth in its crosshairs. With help from Cade Yeager, Optimus Prime and the Autobots rise to meet their most fearsome challenge yet.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Transformers: Dark of the Moon",
    "tmdbTitle": "Transformers: Dark of the Moon",
    "type": "movie",
    "tmdbId": 38356,
    "poster": "https://image.tmdb.org/t/p/w500/28YlCLrFhONteYSs9hKjD1Km0Cj.jpg",
    "year": "2011",
    "runtime": "154m",
    "genre": "Action / Science Fiction / Adventure",
    "director": "Michael Bay",
    "cast": "Shia LaBeouf, Rosie Huntington-Whiteley, Peter Cullen, Leonard Nimoy, John Turturro, Frances McDormand",
    "synopsis": "The Autobots continue to work for NEST, now no longer in secret. But after discovering a strange artifact during a mission in Chernobyl, it becomes apparent to Optimus Prime that the United States government has been less than forthright with them.",
    "physical": [
      "Blu-ray + DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Transformers: Revenge of the Fallen",
    "tmdbTitle": "Transformers: Revenge of the Fallen",
    "type": "movie",
    "tmdbId": 8373,
    "poster": "https://image.tmdb.org/t/p/w500/pLBb0whOzVDtJvyD4DPeQyQNOqp.jpg",
    "year": "2009",
    "runtime": "150m",
    "genre": "Science Fiction / Action / Adventure",
    "director": "Michael Bay",
    "cast": "Shia LaBeouf, Megan Fox, Peter Cullen, Hugo Weaving, Tony Todd, Josh Duhamel",
    "synopsis": "Sam Witwicky leaves the Autobots behind for a normal life. But when his mind is filled with cryptic symbols, the Decepticons target him and he is dragged back into the Transformers' war.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Transformers: The Last Knight",
    "tmdbTitle": "Transformers: The Last Knight",
    "type": "movie",
    "tmdbId": 335988,
    "poster": "https://image.tmdb.org/t/p/w500/s5HQf2Gb3lIO2cRcFwNL9sn1o1o.jpg",
    "year": "2017",
    "runtime": "154m",
    "genre": "Action / Adventure / Science Fiction",
    "director": "Michael Bay",
    "cast": "Mark Wahlberg, Laura Haddock, Peter Cullen, Anthony Hopkins, Erik Aadahl, Josh Duhamel",
    "synopsis": "Humans and Transformers are at war. Optimus Prime is gone. The key to saving our future lies buried in the secrets of the past, in the hidden history of Transformers on Earth. Saving our world falls upon the shoulders of an unlikely alliance: Cade Yeager; Bumblebee; an English Lord; and an Oxford Professor.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Transporter",
    "tmdbTitle": "The Transporter",
    "type": "movie",
    "tmdbId": 4108,
    "poster": "https://image.tmdb.org/t/p/w500/dncJ81z1BahrT3ogLvlxOUC5n4u.jpg",
    "year": "2002",
    "runtime": "92m",
    "genre": "Action / Crime / Thriller",
    "director": "Corey Yuen, Louis Leterrier",
    "cast": "Jason Statham, Shu Qi, François Berléand, Matt Schulze, Ric Young, Doug Rand",
    "synopsis": "Former Special Forces officer Frank Martin will deliver anything to anyone for the right price, and his no-questions-asked policy puts him in high demand. But when he realizes his latest cargo is alive, it sets in motion a dangerous chain of events. The bound and gagged Lai is being smuggled to France by a shady American businessman, and Frank works to save her as his own illegal activities are uncovered by a French detective.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Transporter 2",
    "tmdbTitle": "Transporter 2",
    "type": "movie",
    "tmdbId": 9335,
    "poster": "https://image.tmdb.org/t/p/w500/cdm17vK8PxHfTi7ayZf6WKbOgUO.jpg",
    "year": "2005",
    "runtime": "88m",
    "genre": "Action / Thriller / Crime",
    "director": "Louis Leterrier",
    "cast": "Jason Statham, Amber Valletta, Alessandro Gassmann, Kate Nauta, Matthew Modine, Jason Flemyng",
    "synopsis": "Professional driver, and former Special Forces officer, Frank Martin is living in Miami, where he is temporarily filling in for a friend as the chauffeur for a government narcotics control policy director and his family. The young boy in the family is targeted for kidnapping, and Frank immediately becomes involved in protecting the child and exposing the kidnappers.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Transporter 3",
    "tmdbTitle": "Transporter 3",
    "type": "movie",
    "tmdbId": 13387,
    "poster": "https://image.tmdb.org/t/p/w500/o4w9VF3GRZuXe9NHHvZ07pJespl.jpg",
    "year": "2008",
    "runtime": "104m",
    "genre": "Action / Thriller / Crime",
    "director": "Olivier Megaton",
    "cast": "Jason Statham, Natalya Rudakova, François Berléand, Robert Knepper, Jeroen Krabbé, Alex Kobold",
    "synopsis": "Frank Martin puts the driving gloves on to deliver Valentina, the kidnapped daughter of a Ukrainian government official, from Marseilles to Odessa on the Black Sea. En route, he has to contend with thugs who want to intercept Valentina's safe delivery and not let his personal feelings get in the way of his dangerous objective.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Trapped in Paradise",
    "tmdbTitle": "Trapped in Paradise",
    "type": "movie",
    "tmdbId": 23719,
    "poster": "https://image.tmdb.org/t/p/w500/dK4yUlzV2pG1p8oBZP6CuIUO6yg.jpg",
    "year": "1994",
    "runtime": "111m",
    "genre": "Comedy / Crime / Adventure / Romance",
    "director": "George Gallo",
    "cast": "Nicolas Cage, Jon Lovitz, Dana Carvey, Mädchen Amick, Florence Stanley, Donald Moffat",
    "synopsis": "Residents of a friendly Pennsylvania town foil three brothers' plan to rob a bank on Christmas Eve.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "christmas"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Trolls",
    "tmdbTitle": "Trolls",
    "type": "movie",
    "tmdbId": 136799,
    "poster": "https://image.tmdb.org/t/p/w500/9VlK2j0THZWzhQPq0W3Oc0IIdBB.jpg",
    "year": "2016",
    "runtime": "92m",
    "genre": "Adventure / Animation / Comedy / Family / Fantasy",
    "director": "Mike Mitchell",
    "cast": "Anna Kendrick, Justin Timberlake, Zooey Deschanel, Christopher Mintz-Plasse, Christine Baranski, Russell Brand",
    "synopsis": "After the monstrous Bergens invade Troll Village, Princess Poppy, the happiest Troll ever born, and overly-cautious, curmudgeonly outcast Branch set off on a journey to rescue her friends. Their mission is full of adventure and mishaps, as this mismatched duo try to tolerate each other long enough to get the job done.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "animated"
    ],
    "rated": "PG"
  },
  {
    "title": "Tropic Thunder",
    "tmdbTitle": "Tropic Thunder",
    "type": "movie",
    "tmdbId": 7446,
    "poster": "https://image.tmdb.org/t/p/w500/zAurB9mNxfYRoVrVjAJJwGV3sPg.jpg",
    "year": "2008",
    "runtime": "107m",
    "genre": "Action / Comedy / War",
    "director": "Ben Stiller",
    "cast": "Ben Stiller, Robert Downey Jr., Jack Black, Jay Baruchel, Brandon T. Jackson, Brandon Soo Hoo",
    "synopsis": "A group of self-absorbed actors set out to make the most expensive war film ever. After ballooning costs force the studio to cancel the movie, the frustrated director refuses to stop shooting, leading his cast into the jungles of Southeast Asia, where they encounter real bad guys.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Trouble with the Curve",
    "tmdbTitle": "Trouble with the Curve",
    "type": "movie",
    "tmdbId": 87825,
    "poster": "https://image.tmdb.org/t/p/w500/zLZQVmxOj5kICbS5Pq7rB1cbPvP.jpg",
    "year": "2012",
    "runtime": "111m",
    "genre": "Drama / Romance",
    "director": "Robert Lorenz",
    "cast": "Clint Eastwood, Amy Adams, Justin Timberlake, Matthew Lillard, Jack Gilpin, John Goodman",
    "synopsis": "Slowed by age and failing eyesight, crack baseball scout Gus Lobel takes his grown daughter along as he checks out the final prospect of his career. Along the way, the two renew their bond, and she catches the eye of a young player-turned-scout.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "baseball"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Troy",
    "tmdbTitle": "Troy",
    "type": "movie",
    "tmdbId": 652,
    "poster": "https://image.tmdb.org/t/p/w500/a07wLy4ONfpsjnBqMwhlWTJTcm.jpg",
    "year": "2004",
    "runtime": "163m",
    "genre": "War / Action / History / Adventure",
    "director": "Wolfgang Petersen",
    "cast": "Brad Pitt, Orlando Bloom, Eric Bana, Brian Cox, Sean Bean, Brendan Gleeson",
    "synopsis": "In year 1250 B.C. during the late Bronze age, two emerging nations begin to clash. Paris, the Trojan prince, convinces Helen, Queen of Sparta, to leave her husband Menelaus, and sail with him back to Troy. After Menelaus finds out that his wife was taken by the Trojans, he asks his brother Agamemnon to help him get her back. Agamemnon sees this as an opportunity for power. They set off with 1,000 ships holding 50,000 Greeks to Troy.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "True Lies",
    "type": "movie",
    "tmdbId": 36955,
    "poster": "https://image.tmdb.org/t/p/w500/pqdvCBDThAOjlA0XBzbNm7GvwpU.jpg",
    "year": "1994",
    "runtime": "141m",
    "genre": "Action / Thriller",
    "director": "James Cameron",
    "cast": "Arnold Schwarzenegger, Jamie Lee Curtis, Tom Arnold, Bill Paxton, Tia Carrere, Art Malik",
    "synopsis": "A fearless, globe-trotting, terrorist-battling secret agent has his life turned upside down when he discovers his wife might be having an affair with a used car salesman while terrorists smuggle nuclear war heads into the United States.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R",
    "tmdbTitle": "True Lies"
  },
  {
    "title": "Truman Show, The",
    "tmdbTitle": "The Truman Show",
    "type": "movie",
    "tmdbId": 37165,
    "poster": "https://image.tmdb.org/t/p/w500/vuza0WqY239yBXOadKlGwJsZJFE.jpg",
    "year": "1998",
    "runtime": "103m",
    "genre": "Comedy / Drama",
    "director": "Peter Weir",
    "cast": "Jim Carrey, Laura Linney, Noah Emmerich, Natascha McElhone, Holland Taylor, Ed Harris",
    "synopsis": "In a picture-perfect seaside town, an insurance salesman begins to realize that his entire existence may be staged and observed by a vast unseen audience as part of a long-running real-time reality TV show.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG"
  },
  {
    "title": "Twelve Monkeys",
    "tmdbTitle": "Twelve Monkeys",
    "type": "movie",
    "tmdbId": 63,
    "poster": "https://image.tmdb.org/t/p/w500/gt3iyguaCIw8DpQZI1LIN5TohM2.jpg",
    "year": "1995",
    "runtime": "129m",
    "genre": "Science Fiction / Thriller / Mystery",
    "director": "Terry Gilliam",
    "cast": "Bruce Willis, Madeleine Stowe, Brad Pitt, Christopher Plummer, David Morse, Jon Seda",
    "synopsis": "In the year 2035, convict James Cole reluctantly volunteers to be sent back in time to discover the origin of a deadly virus that wiped out nearly all of the earth's population and forced the survivors into underground communities. But when Cole is mistakenly sent to 1990 instead of 1996, he's arrested and locked up in a mental hospital. There he meets psychiatrist Dr. Kathryn Railly and the son of a famous virus expert who may hold the key to the Army of the 12 Monkeys; thought to be responsible for unleashing the killer disease.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Twilight",
    "tmdbTitle": "Twilight",
    "type": "movie",
    "tmdbId": 8966,
    "poster": "https://image.tmdb.org/t/p/w500/3Gkb6jm6962ADUPaCBqzz9CTbn9.jpg",
    "year": "2008",
    "runtime": "122m",
    "genre": "Fantasy / Drama / Romance",
    "director": "Catherine Hardwicke",
    "cast": "Kristen Stewart, Robert Pattinson, Billy Burke, Peter Facinelli, Ashley Greene, Jackson Rathbone",
    "synopsis": "When Bella Swan moves to a small town in the Pacific Northwest, she falls in love with Edward Cullen, a mysterious classmate who reveals himself to be a 108-year-old vampire. Despite Edward's repeated cautions, Bella can't stay away from him, a fatal move that endangers her own life.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Twilight Saga: Breaking Dawn - Part 1, The",
    "tmdbTitle": "The Twilight Saga: Breaking Dawn - Part 1",
    "type": "movie",
    "tmdbId": 50619,
    "poster": "https://image.tmdb.org/t/p/w500/qs8LsHKYlVRmJbFUiSUhhRAygwj.jpg",
    "year": "2011",
    "runtime": "117m",
    "genre": "Adventure / Fantasy / Romance",
    "director": "Bill Condon",
    "cast": "Kristen Stewart, Robert Pattinson, Taylor Lautner, Billy Burke, Peter Facinelli, Michael Sheen",
    "synopsis": "Bella Swan and Edward Cullen's honeymoon phase is abruptly disrupted by betrayals and unforeseen tragedies that endanger their world.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Twilight Saga: Breaking Dawn - Part 2, The",
    "tmdbTitle": "The Twilight Saga: Breaking Dawn - Part 2",
    "type": "movie",
    "tmdbId": 50620,
    "poster": "https://image.tmdb.org/t/p/w500/7IGdPaKujv0BjI0Zd0m0a4CzEjJ.jpg",
    "year": "2012",
    "runtime": "115m",
    "genre": "Fantasy / Drama / Romance",
    "director": "Bill Condon",
    "cast": "Kristen Stewart, Robert Pattinson, Taylor Lautner, Peter Facinelli, Elizabeth Reaser, Ashley Greene",
    "synopsis": "After the birth of Renesmee, the Cullens gather other vampire clans in order to protect the child from a false allegation that puts the family in front of the Volturi.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Twilight Saga: Eclipse, The",
    "tmdbTitle": "The Twilight Saga: Eclipse",
    "type": "movie",
    "tmdbId": 24021,
    "poster": "https://image.tmdb.org/t/p/w500/dK4Gi1UdMiHzHc7r7CZQG4IQ9Sr.jpg",
    "year": "2010",
    "runtime": "124m",
    "genre": "Adventure / Fantasy / Drama / Romance",
    "director": "David Slade",
    "cast": "Kristen Stewart, Robert Pattinson, Taylor Lautner, Bryce Dallas Howard, Dakota Fanning, Billy Burke",
    "synopsis": "Bella once again finds herself surrounded by danger as Seattle is ravaged by a string of mysterious killings and a malicious vampire continues her quest for revenge. In the midst of it all, she is forced to choose between her love for Edward and her friendship with Jacob, knowing that her decision has the potential to ignite the ageless struggle between vampire and werewolf. With her graduation quickly approaching, Bella is confronted with the most important decision of her life.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Twilight Saga: New Moon, The",
    "tmdbTitle": "The Twilight Saga: New Moon",
    "type": "movie",
    "tmdbId": 18239,
    "poster": "https://image.tmdb.org/t/p/w500/k2qTooPlHffgNABNWxeJdGMglPK.jpg",
    "year": "2009",
    "runtime": "131m",
    "genre": "Adventure / Fantasy / Drama / Romance",
    "director": "Chris Weitz",
    "cast": "Kristen Stewart, Robert Pattinson, Taylor Lautner, Dakota Fanning, Michael Sheen, Ashley Greene",
    "synopsis": "Forks, Washington resident Bella Swan is reeling from the departure of her vampire love, Edward Cullen, and finds comfort in her friendship with Jacob Black, a werewolf. But before she knows it, she's thrust into a centuries-old conflict, and her desire to be with Edward at any cost leads her to take greater and greater risks.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Twister",
    "tmdbTitle": "Twister",
    "type": "movie",
    "tmdbId": 664,
    "poster": "https://image.tmdb.org/t/p/w500/d4ie3f6QTvNw40V770Uzo87SDZn.jpg",
    "year": "1996",
    "runtime": "113m",
    "genre": "Action / Adventure / Drama",
    "director": "Jan de Bont",
    "cast": "Helen Hunt, Bill Paxton, Jami Gertz, Cary Elwes, Lois Smith, Philip Seymour Hoffman",
    "synopsis": "An unprecedented series of violent tornadoes is sweeping across Oklahoma. Tornado chasers, headed by Dr. Jo Harding, attempt to release a groundbreaking device that will allow them to track them and create a more advanced warning system. They are joined by Jo's soon to be ex-husband Bill, a former tornado chaser himself, and his girlfriend Melissa.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Twisters",
    "tmdbTitle": "Twisters",
    "type": "movie",
    "tmdbId": 718821,
    "poster": "https://image.tmdb.org/t/p/w500/pjnD08FlMAIXsfOLKQbvmO0f0MD.jpg",
    "year": "2024",
    "runtime": "123m",
    "genre": "Action / Thriller",
    "director": "Lee Isaac Chung",
    "cast": "Daisy Edgar-Jones, Glen Powell, Anthony Ramos, Brandon Perea, Maura Tierney, Harry Hadden-Paton",
    "synopsis": "As storm season intensifies, the paths of former storm chaser Kate Carter and reckless social-media superstar Tyler Owens collide when terrifying phenomena never seen before are unleashed. The pair and their competing teams find themselves squarely in the paths of multiple storm systems converging over central Oklahoma in the fight of their lives.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Two Weeks Notice",
    "tmdbTitle": "Two Weeks Notice",
    "type": "movie",
    "tmdbId": 2642,
    "poster": "https://image.tmdb.org/t/p/w500/r18hSGAcxWiUysbX6nFShIZyjjP.jpg",
    "year": "2002",
    "runtime": "101m",
    "genre": "Romance / Comedy / Rom-Com",
    "director": "Marc Lawrence",
    "cast": "Sandra Bullock, Hugh Grant, Dana Ivey, Robert Klein, Alicia Witt, Heather Burns",
    "synopsis": "Dedicated environmental lawyer Lucy Kelson goes to work for billionaire George Wade as part of a deal to preserve a community center. Indecisive and weak-willed George grows dependent on Lucy's guidance on everything from legal matters to clothing. Exasperated, Lucy gives notice and picks Harvard graduate June Carter as her replacement. As Lucy's time at the firm nears an end, she grows jealous of June and has second thoughts about leaving George.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "UHF",
    "tmdbTitle": "UHF",
    "type": "movie",
    "tmdbId": 11959,
    "poster": "https://image.tmdb.org/t/p/w500/wxx5YQLKVH1WMSRXQAUnC76r4iY.jpg",
    "year": "1989",
    "runtime": "97m",
    "genre": "Comedy",
    "director": "Jay Levey",
    "cast": "'Weird Al' Yankovic, Kevin McCarthy, Michael Richards, David Bowe, Stanley Brock, Anthony Geary",
    "synopsis": "The eccentric new manager of a UHF television channel tries to save the station from financial ruin with an odd array of programming.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Unbearable Weight of Massive Talent, The",
    "tmdbTitle": "The Unbearable Weight of Massive Talent",
    "type": "movie",
    "tmdbId": 648579,
    "poster": "https://image.tmdb.org/t/p/w500/aqhLeieyTpTUKPOfZ3jzo2La0Mq.jpg",
    "year": "2022",
    "runtime": "107m",
    "genre": "Action / Comedy / Crime",
    "director": "Tom Gormican",
    "cast": "Nicolas Cage, Pedro Pascal, Sharon Horgan, Ike Barinholtz, Alessandra Mastronardi, Jacob Scipio",
    "synopsis": "Creatively unfulfilled and facing financial ruin, Nick Cage must accept a $1 million offer to attend the birthday of a dangerous superfan. Things take a wildly unexpected turn when Cage is recruited by a CIA operative and forced to live up to his own legend, channeling his most iconic and beloved on-screen characters in order to save himself and his loved ones.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Uncle Buck",
    "tmdbTitle": "Uncle Buck",
    "type": "movie",
    "tmdbId": 2616,
    "poster": "https://image.tmdb.org/t/p/w500/euWPWqpujKQg2KnfBUVkBSZ6kf4.jpg",
    "year": "1989",
    "runtime": "100m",
    "genre": "Comedy / Drama / Family",
    "director": "John Hughes",
    "cast": "John Candy, Jean Louisa Kelly, Gaby Hoffmann, Macaulay Culkin, Amy Madigan, Elaine Bromka",
    "synopsis": "Buck Russell, a lovable but slovenly bachelor, suddenly becomes the temporary caretaker of his nephew and nieces after a family emergency. His freewheeling attitude soon causes tension with his older niece Tia, loyal girlfriend Chanice, and just about everyone else who crosses his path.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG"
  },
  {
    "title": "Under Siege",
    "tmdbTitle": "Under Siege",
    "type": "movie",
    "tmdbId": 8845,
    "poster": "https://image.tmdb.org/t/p/w500/7tzVzgGKhLsQoiyDh2tiGcPeTpH.jpg",
    "year": "1992",
    "runtime": "102m",
    "genre": "Action / Thriller",
    "director": "Andrew Davis",
    "cast": "Steven Seagal, Tommy Lee Jones, Gary Busey, Erika Eleniak, Colm Meaney, Damian Chapa",
    "synopsis": "A disgruntled ex-CIA operative, his assistant and their assembled group of terrorists seize a battleship with nuclear blackmail in mind. They've planned for every contingency but ignore the ship's cook, former Navy SEAL Casey Ryback—an error that could be fatal.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Under Siege 2: Dark Territory",
    "tmdbTitle": "Under Siege 2: Dark Territory",
    "type": "movie",
    "tmdbId": 3512,
    "poster": "https://image.tmdb.org/t/p/w500/gElwFCQTbSK5hdK0PVyia547nst.jpg",
    "year": "1995",
    "runtime": "99m",
    "genre": "Action / Thriller",
    "director": "Geoff Murphy",
    "cast": "Steven Seagal, Eric Bogosian, Katherine Heigl, Morris Chestnut, Everett McGill, Brenda Bakke",
    "synopsis": "A passenger train has been hijacked by an electronics expert and turned into an untraceable command center for a weapons satellite. He has planned to blow up Washington DC and only one man can stop him, former Navy SEAL Casey Ryback.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Under Suspicion",
    "type": "movie",
    "tmdbId": 10562,
    "poster": "https://image.tmdb.org/t/p/w500/2snkCKKthT5S8Ua0aMZkeaXkmBi.jpg",
    "year": "2000",
    "runtime": "110m",
    "genre": "Thriller / Crime / Drama",
    "director": "Stephen Hopkins",
    "cast": "Gene Hackman, Morgan Freeman, Thomas Jane, Monica Bellucci, Nydia Caro, Miguel Ángel Suárez",
    "synopsis": "A lawyer is asked to come to the police station to clear up a few loose ends in his witness report of a foul murder. \"This will only take ten minutes\", they say, but it turns out to be one loose end after another, and the ten minutes he is away from his speech become longer and longer.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "Under Suspicion",
    "rated": "R"
  },
  {
    "title": "Underworld",
    "tmdbTitle": "Underworld",
    "type": "movie",
    "tmdbId": 277,
    "poster": "https://image.tmdb.org/t/p/w500/zsnQ41UZ3jo1wEeemF0eA9cAIU0.jpg",
    "year": "2003",
    "runtime": "122m",
    "genre": "Fantasy / Action / Thriller",
    "director": "Len Wiseman",
    "cast": "Kate Beckinsale, Scott Speedman, Michael Sheen, Shane Brolly, Bill Nighy, Erwin Leder",
    "synopsis": "Vampires and werewolves have waged a nocturnal war against each other for centuries. But all bets are off when a female vampire warrior named Selene, who's famous for her strength and werewolf-hunting prowess, becomes smitten with a peace-loving male werewolf, Michael, who wants to end the war.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Underworld: Awakening",
    "type": "movie",
    "tmdbId": 52520,
    "poster": "https://image.tmdb.org/t/p/w500/jN0uuc8U6M3sTg9zEaliJV60Stf.jpg",
    "year": "2012",
    "runtime": "88m",
    "genre": "Fantasy / Action / Horror",
    "director": "Björn Stein, Måns Mårlind",
    "cast": "Kate Beckinsale, Stephen Rea, Michael Ealy, Theo James, India Eisley, Charles Dance",
    "synopsis": "Having escaped years of imprisonment, vampire warrioress Selene finds herself in a changed world where humans have discovered the existence of both Vampire and Lycan clans and are conducting an all-out war to eradicate both immortal species. Now Selene must battle the humans and a frightening new breed of super Lycans to ensure the death dealers' survival.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R",
    "tmdbTitle": "Underworld: Awakening"
  },
  {
    "title": "Underworld: Evolution",
    "tmdbTitle": "Underworld: Evolution",
    "type": "movie",
    "tmdbId": 834,
    "poster": "https://image.tmdb.org/t/p/w500/oJaQG353uOzOqffQ5K2hg03k4Vp.jpg",
    "year": "2006",
    "runtime": "106m",
    "genre": "Fantasy / Action / Thriller",
    "director": "Len Wiseman",
    "cast": "Kate Beckinsale, Scott Speedman, Tony Curran, Shane Brolly, Derek Jacobi, Bill Nighy",
    "synopsis": "As the war between the vampires and the Lycans rages on, Selene, a former member of the Death Dealers (an elite vampire special forces unit that hunts werewolves), and Michael, the werewolf hybrid, work together in an effort to unlock the secrets of their respective bloodlines.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Underworld: Rise of the Lycans",
    "tmdbTitle": "Underworld: Rise of the Lycans",
    "type": "movie",
    "tmdbId": 12437,
    "poster": "https://image.tmdb.org/t/p/w500/yW9gF7rGn8EoV8B8rxOx1xjxVZf.jpg",
    "year": "2009",
    "runtime": "92m",
    "genre": "Fantasy / Action / Thriller",
    "director": "Patrick Tatopoulos",
    "cast": "Rhona Mitra, Bill Nighy, Michael Sheen, Shane Brolly, Steven Mackintosh, Kevin Grevioux",
    "synopsis": "A prequel to the first two Underworld films, this fantasy explains the origins of the feud between the Vampires and the Lycans. Aided by his secret love, Sonja, courageous Lucian leads the Lycans in battle against brutal Vampire king Viktor. Determined to break the king's enslavement of his people, Lucian faces off against the Death Dealer army in a bid for Lycan independence.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Up",
    "tmdbTitle": "Up",
    "type": "movie",
    "tmdbId": 14160,
    "poster": "https://image.tmdb.org/t/p/w500/mFvoEwSfLqbcWwFsDjQebn9bzFe.jpg",
    "year": "2009",
    "runtime": "96m",
    "genre": "Animation / Comedy / Family / Adventure",
    "director": "Pete Docter",
    "cast": "Ed Asner, Christopher Plummer, Jordan Nagai, Bob Peterson, Delroy Lindo, Jerome Ranft",
    "synopsis": "Carl Fredricksen spent his entire life dreaming of exploring the globe and experiencing life to its fullest. But at age 78, life seems to have passed him by, until a twist of fate (and a persistent 8-year old Wilderness Explorer named Russell) gives him a new lease on life.",
    "physical": [
      "Blu-ray + DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "PG"
  },
  {
    "title": "Usual Suspects, The",
    "tmdbTitle": "The Usual Suspects",
    "type": "movie",
    "tmdbId": 629,
    "poster": "https://image.tmdb.org/t/p/w500/99X2SgyFunJFXGAYnDv3sb9pnUD.jpg",
    "year": "1995",
    "runtime": "106m",
    "genre": "Drama / Crime / Thriller",
    "director": "Bryan Singer",
    "cast": "Stephen Baldwin, Gabriel Byrne, Benicio del Toro, Kevin Pollak, Kevin Spacey, Chazz Palminteri",
    "synopsis": "Held in an L.A. interrogation room, Verbal Kint attempts to convince the feds that a mythic crime lord, Keyser Soze, not only exists, but was also responsible for drawing him and his four partners into a multi-million dollar heist that ended with an explosion in San Pedro harbor – leaving few survivors. Verbal lures his interrogators with an incredible story of the crime lord's almost supernatural prowess.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "V for Vendetta",
    "tmdbTitle": "V for Vendetta",
    "type": "movie",
    "tmdbId": 752,
    "poster": "https://image.tmdb.org/t/p/w500/1avD1JeaRiJX5M4ahPdZPypGoGN.jpg",
    "year": "2006",
    "runtime": "132m",
    "genre": "Action / Thriller / Science Fiction",
    "director": "James McTeigue",
    "cast": "Natalie Portman, Hugo Weaving, Stephen Rea, Stephen Fry, John Hurt, Tim Pigott-Smith",
    "synopsis": "In a world in which Great Britain has become a fascist state, a masked vigilante known only as “V” conducts guerrilla warfare against the oppressive British government. When V rescues a young woman from the secret police, he finds in her an ally with whom he can continue his fight to free the people of Britain.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Vacation",
    "type": "movie",
    "tmdbId": 296099,
    "poster": "https://image.tmdb.org/t/p/w500/fYDALvoCt3DBlSWN6pSAnGQ9ld7.jpg",
    "year": "2015",
    "runtime": "99m",
    "genre": "Comedy / Adventure",
    "director": "John Francis Daley, Jonathan Goldstein",
    "cast": "Ed Helms, Christina Applegate, Skyler Gisondo, Steele Stebbins, Chris Hemsworth, Leslie Mann",
    "synopsis": "Hoping to bring his family closer together and to recreate his childhood vacation for his own kids, a grown up Rusty Griswold takes his wife and their two sons on a cross-country road trip to the coolest theme park in America, Walley World. Needless to say, things don't go quite as planned.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "Vacation"
  },
  {
    "title": "Valentine's Day",
    "tmdbTitle": "Valentine's Day",
    "type": "movie",
    "tmdbId": 32856,
    "poster": "https://image.tmdb.org/t/p/w500/qOTcfD2DdnOTmhH0r1TOE09VvNh.jpg",
    "year": "2010",
    "runtime": "125m",
    "genre": "Rom-Com / Comedy / Romance",
    "director": "Garry Marshall",
    "cast": "Jessica Alba, Kathy Bates, Jessica Biel, Bradley Cooper, Eric Dane, Patrick Dempsey",
    "synopsis": "Intertwining couples and singles in Los Angeles break-up and make-up based on the pressures and expectations of Valentine's Day.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Vanilla Sky",
    "tmdbTitle": "Vanilla Sky",
    "type": "movie",
    "tmdbId": 1903,
    "poster": "https://image.tmdb.org/t/p/w500/cAh2pCiNPftsY3aSqJuIOde7uWr.jpg",
    "year": "2001",
    "runtime": "136m",
    "genre": "Mystery / Romance / Science Fiction",
    "director": "Cameron Crowe",
    "cast": "Tom Cruise, Penélope Cruz, Cameron Diaz, Kurt Russell, Jason Lee, Noah Taylor",
    "synopsis": "David Aames has it all: wealth, good looks and gorgeous women on his arm. But just as he begins falling for the warmhearted Sofia, his face is horribly disfigured in a car accident. That's just the beginning of his troubles as the lines between illusion and reality, between life and death, are blurred.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Vantage Point",
    "tmdbTitle": "Vantage Point",
    "type": "movie",
    "tmdbId": 7461,
    "poster": "https://image.tmdb.org/t/p/w500/9xA1KaGoYQJveY3C87J41Au5Kkn.jpg",
    "year": "2008",
    "runtime": "90m",
    "genre": "Drama / Action / Thriller / Crime",
    "director": "Pete Travis",
    "cast": "Dennis Quaid, Matthew Fox, Forest Whitaker, Sigourney Weaver, William Hurt, Ayelet Zurer",
    "synopsis": "During an historic counter-terrorism summit in Spain, the President of the United States is struck down by an assassin's bullet. Eight strangers have a perfect view of the kill, but what did they really see? As the minutes leading up to the fatal shot are replayed through the eyes of each eyewitness, the reality of the assassination takes shape.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [],
    "rated": "PG-13"
  },
  {
    "title": "Varsity Blues",
    "tmdbTitle": "Varsity Blues",
    "type": "movie",
    "tmdbId": 14709,
    "poster": "https://image.tmdb.org/t/p/w500/g2jX2Xmx7drbc6J9MLJEBghR7Mg.jpg",
    "year": "1999",
    "runtime": "106m",
    "genre": "Comedy / Drama / Romance",
    "director": "Brian Robbins",
    "cast": "James Van Der Beek, Amy Smart, Jon Voight, Paul Walker, Ron Lester, Scott Caan",
    "synopsis": "In small-town Texas, high school football is a religion, 17-year-old schoolboys carry the hopes of an entire community onto the gridiron every Friday night. When star quarterback Lance Harbor suffers an injury, the Coyotes are forced to regroup under the questionable leadership of John Moxon, a second-string quarterback with a slightly irreverent approach to the game.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "R"
  },
  {
    "title": "Venom",
    "tmdbTitle": "Venom",
    "type": "movie",
    "tmdbId": 335983,
    "poster": "https://image.tmdb.org/t/p/w500/2uNW4WbgBXL25BAbXGLnLqX71Sw.jpg",
    "year": "2018",
    "runtime": "112m",
    "genre": "Science Fiction / Action",
    "director": "Ruben Fleischer",
    "cast": "Tom Hardy, Michelle Williams, Riz Ahmed, Scott Haze, Reid Scott, Jenny Slate",
    "synopsis": "Investigative journalist Eddie Brock attempts a comeback following a scandal, but accidentally becomes the host of Venom, a violent, super powerful alien symbiote. Soon, he must rely on his newfound powers to protect the world from a shadowy organization looking for a symbiote of their own.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Venom: Let There Be Carnage",
    "tmdbTitle": "Venom: Let There Be Carnage",
    "type": "movie",
    "tmdbId": 580489,
    "poster": "https://image.tmdb.org/t/p/w500/pzKsRuKLFmYrW5Q0q8E8G78Tcgo.jpg",
    "year": "2021",
    "runtime": "97m",
    "genre": "Science Fiction / Action / Adventure",
    "director": "Andy Serkis",
    "cast": "Tom Hardy, Woody Harrelson, Michelle Williams, Naomie Harris, Reid Scott, Stephen Graham",
    "synopsis": "After finding a host body in investigative reporter Eddie Brock, the alien symbiote must face a new enemy, Carnage, the alter ego of serial killer Cletus Kasady.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Vertigo",
    "tmdbTitle": "Vertigo",
    "type": "movie",
    "tmdbId": 426,
    "poster": "https://image.tmdb.org/t/p/w500/15uOEfqBNTVtDUT7hGBVCka0rZz.jpg",
    "year": "1958",
    "runtime": "128m",
    "genre": "Mystery / Romance / Thriller",
    "director": "Alfred Hitchcock",
    "cast": "James Stewart, Kim Novak, Barbara Bel Geddes, Tom Helmore, Henry Jones, Raymond Bailey",
    "synopsis": "A retired San Francisco detective suffering from acrophobia investigates the strange activities of an old friend's wife, all the while becoming dangerously obsessed with her.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG"
  },
  {
    "title": "Violent Night",
    "type": "movie",
    "tmdbId": 899112,
    "poster": "https://image.tmdb.org/t/p/w500/e8CpMgdyihz9Td7amQDqubPuzfN.jpg",
    "year": "2022",
    "runtime": "112m",
    "genre": "Action / Comedy / Fantasy",
    "director": "Tommy Wirkola",
    "cast": "David Harbour, John Leguizamo, Beverly D'Angelo, Alex Hassell, Alexis Louder, Edi Patterson",
    "synopsis": "When a team of mercenaries breaks into a wealthy family compound on Christmas Eve, taking everyone inside hostage, the team isn’t prepared for a surprise combatant: Santa Claus is on the grounds, and he’s about to show why this Nick is no saint.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "categories": [
      "christmas"
    ],
    "rated": "R",
    "tmdbTitle": "Violent Night"
  },
  {
    "title": "Walk the Line",
    "tmdbTitle": "Walk the Line",
    "type": "movie",
    "tmdbId": 69,
    "poster": "https://image.tmdb.org/t/p/w500/iIXy2T3fIxfKCBCJqkAnVBFPO8o.jpg",
    "year": "2005",
    "runtime": "136m",
    "genre": "Drama / Music / Romance",
    "director": "James Mangold",
    "cast": "Joaquin Phoenix, Reese Witherspoon, Ginnifer Goodwin, Robert Patrick, Dallas Roberts, Dan John Miller",
    "synopsis": "A chronicle of country music legend Johnny Cash's life, from his early days on an Arkansas cotton farm to his rise to fame with Sun Records in Memphis, where he recorded alongside Elvis Presley, Jerry Lee Lewis and Carl Perkins.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Walking Tall",
    "tmdbTitle": "Walking Tall",
    "type": "movie",
    "tmdbId": 11358,
    "poster": "https://image.tmdb.org/t/p/w500/2sdmKtRz2SlGSLxxZDePKm5zxus.jpg",
    "year": "2004",
    "runtime": "86m",
    "genre": "Adventure / Drama / Action / Thriller",
    "director": "Kevin Bray",
    "cast": "Dwayne Johnson, Johnny Knoxville, Neal McDonough, Kristen Wilson, Ashley Scott, Khleo Thomas",
    "synopsis": "A former U.S. soldier returns to his hometown to find it overrun by crime and corruption, which prompts him to clean house.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Wall Street",
    "tmdbTitle": "Wall Street",
    "type": "movie",
    "tmdbId": 10673,
    "poster": "https://image.tmdb.org/t/p/w500/2tQYq9ntzn2dEwDIGLBSipYPenv.jpg",
    "year": "1987",
    "runtime": "126m",
    "genre": "Crime / Drama",
    "director": "Oliver Stone",
    "cast": "Michael Douglas, Charlie Sheen, Martin Sheen, Daryl Hannah, John C. McGinley, Hal Holbrook",
    "synopsis": "A young and impatient stockbroker is willing to do anything to get to the top, including trading on illegal inside information taken through a ruthless and greedy corporate raider, who takes the youth under his wing.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "War",
    "tmdbTitle": "War",
    "type": "movie",
    "tmdbId": 10431,
    "poster": "https://image.tmdb.org/t/p/w500/scFc8RD4sFxB2x0eIOaymphMnYh.jpg",
    "year": "2007",
    "runtime": "103m",
    "genre": "Action / Crime / Thriller",
    "director": "Philip G. Atwell",
    "cast": "Jet Li, Jason Statham, John Lone, Devon Aoki, Luis Guzmán, Saul Rubinek",
    "synopsis": "FBI agent Jack Crawford is out for revenge when his partner is killed and all clues point to the mysterious assassin Rogue. But when Rogue turns up years later to take care of some unfinished business, he triggers a violent clash of rival gangs. Will the truth come out before it's too late? And when the dust settles, who will remain standing?",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "R"
  },
  {
    "title": "War and Peace",
    "tmdbTitle": "War and Peace",
    "type": "movie",
    "tmdbId": 11706,
    "poster": "https://image.tmdb.org/t/p/w500/f3a1MyH12PSl3LFDahnooGy6mv8.jpg",
    "year": "1956",
    "runtime": "208m",
    "genre": "War / Romance / Drama / History",
    "rated": "PG",
    "director": "King Vidor",
    "cast": "Audrey Hepburn, Henry Fonda, Mel Ferrer, Vittorio Gassman, Herbert Lom, Oskar Homolka",
    "synopsis": "The love story of young Countess Natasha Rostova and Count Pierre Bezukhov is interwoven with the Great Patriotic War of 1812 against Napoleon's invading army.",
    "physical": [],
    "digital": [
      "Fandango"
    ]
  },
  {
    "title": "War of the Roses, The",
    "tmdbTitle": "The War of the Roses",
    "type": "movie",
    "tmdbId": 249,
    "poster": "https://image.tmdb.org/t/p/w500/9VWwYsuXhRImUtrJGvN6bYJB2He.jpg",
    "year": "1989",
    "runtime": "116m",
    "genre": "Comedy / Drama",
    "director": "Danny DeVito",
    "cast": "Michael Douglas, Kathleen Turner, Danny DeVito, Marianne Sägebrecht, Sean Astin, Heather Fairfield",
    "synopsis": "Barbara and Oliver Rose live happily as a married couple. When Barbara starts to wonder what life would be like without Oliver and likes what she sees, the two begin a campaign to force each other to leave their house, with their divorce lawyer D'Amato caught in the middle.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Warrior",
    "type": "movie",
    "tmdbId": 59440,
    "poster": "https://image.tmdb.org/t/p/w500/iM8n4nZJPR2abpnyZ36FUgHiRjr.jpg",
    "year": "2011",
    "runtime": "140m",
    "genre": "Drama / Action",
    "director": "Gavin O'Connor",
    "cast": "Joel Edgerton, Tom Hardy, Nick Nolte, Jennifer Morrison, Frank Grillo, Kevin Dunn",
    "synopsis": "The youngest son of an alcoholic former boxer returns home, where he's trained by his father for competition in a mixed martial arts tournament – a path that puts the fighter on a collision course with his estranged, older brother.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13",
    "tmdbTitle": "Warrior"
  },
  {
    "title": "Watchmen",
    "tmdbTitle": "Watchmen",
    "type": "movie",
    "tmdbId": 13183,
    "poster": "https://image.tmdb.org/t/p/w500/aVURelN3pM56lFM7Dgfs5TixcIf.jpg",
    "year": "2009",
    "runtime": "163m",
    "genre": "Mystery / Action / Science Fiction",
    "director": "Zack Snyder",
    "cast": "Malin Akerman, Patrick Wilson, Billy Crudup, Matthew Goode, Jackie Earle Haley, Jeffrey Dean Morgan",
    "synopsis": "In a gritty and alternate 1985, the glory days of costumed vigilantes have been brought to a close by a government crackdown. But after one of the masked veterans is brutally murdered, an investigation into the killer is initiated. The reunited heroes set out to prevent their own destruction, but in doing so they uncover a sinister plot that puts all of humanity in grave danger.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Way of the Gun, The",
    "type": "movie",
    "tmdbId": 1619,
    "poster": "https://image.tmdb.org/t/p/w500/wrjMMdgn1a4ChlaBmlzKnb78nr6.jpg",
    "year": "2000",
    "runtime": "119m",
    "genre": "Action / Crime / Drama / Thriller",
    "director": "Christopher McQuarrie",
    "cast": "Ryan Phillippe, Benicio del Toro, Juliette Lewis, Taye Diggs, Nicky Katt, Geoffrey Lewis",
    "synopsis": "Two criminal drifters without sympathy get more than they bargained for after kidnapping and holding for ransom the surrogate mother of a powerful and shady man.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R",
    "tmdbTitle": "The Way of the Gun"
  },
  {
    "title": "Wayne's World",
    "tmdbTitle": "Wayne's World",
    "type": "movie",
    "tmdbId": 8872,
    "poster": "https://image.tmdb.org/t/p/w500/fHwZnFNWR7PaS9t5EBwTvGPeoYQ.jpg",
    "year": "1992",
    "runtime": "94m",
    "genre": "Comedy / Music",
    "director": "Penelope Spheeris",
    "cast": "Mike Myers, Dana Carvey, Rob Lowe, Tia Carrere, Lara Flynn Boyle, Donna Dixon",
    "synopsis": "The adventures of two amiably aimless metal-head friends, Wayne and Garth. From Wayne's basement, the pair broadcast a talk-show called \"Wayne's World\" on local public access television. The show comes to the attention of a sleazy network executive who wants to produce a big-budget version of \"Wayne's World\"—and he also wants Wayne's girlfriend, a rock singer named Cassandra. Wayne and Garth have to battle the executive not only to save their show, but also Cassandra.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Wayne's World 2",
    "tmdbTitle": "Wayne's World 2",
    "type": "movie",
    "tmdbId": 8873,
    "poster": "https://image.tmdb.org/t/p/w500/72TBNPN06oo1myHqihwcCQVDl48.jpg",
    "year": "1993",
    "runtime": "95m",
    "genre": "Comedy / Music",
    "director": "Stephen Surjik",
    "cast": "Mike Myers, Dana Carvey, Christopher Walken, Tia Carrere, Chris Farley, James Hong",
    "synopsis": "A message from Jim Morrison in a dream prompts cable access TV stars Wayne and Garth to put on a rock concert, \"Waynestock,\" with Aerosmith as headliners. But amid the preparations, Wayne frets that a record producer is putting the moves on his girlfriend, Cassandra, while Garth handles the advances of mega-babe Honey Hornée.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "PG-13"
  },
  {
    "title": "We're the Millers",
    "tmdbTitle": "We're the Millers",
    "type": "movie",
    "tmdbId": 138832,
    "poster": "https://image.tmdb.org/t/p/w500/qF2LJ0jwWrtXSuT4AFD5OS2IqaT.jpg",
    "year": "2013",
    "runtime": "110m",
    "genre": "Comedy / Crime",
    "director": "Rawson Marshall Thurber",
    "cast": "Jennifer Aniston, Jason Sudeikis, Emma Roberts, Will Poulter, Ed Helms, Nick Offerman",
    "synopsis": "A veteran pot dealer creates a fake family as part of his plan to move a huge shipment of weed into the U.S. from Mexico.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "R"
  },
  {
    "title": "Wedding Crashers",
    "tmdbTitle": "Wedding Crashers",
    "type": "movie",
    "tmdbId": 9522,
    "poster": "https://image.tmdb.org/t/p/w500/lFM3lk2zVzC1YFnKm0r6LbFPyRu.jpg",
    "year": "2005",
    "runtime": "119m",
    "genre": "Comedy / Romance",
    "director": "David Dobkin",
    "cast": "Owen Wilson, Vince Vaughn, Christopher Walken, Rachel McAdams, Isla Fisher, Jane Seymour",
    "synopsis": "John and his buddy Jeremy are emotional criminals who know how to use a woman's hopes and dreams for their own carnal gain. Their modus operandi: crashing weddings. Normally, they meet guests who want to toast the romantic day with a random hook-up. But when John meets Claire, he discovers what true love – and heartache – feels like.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Wedding Singer, The",
    "tmdbTitle": "The Wedding Singer",
    "type": "movie",
    "tmdbId": 11003,
    "poster": "https://image.tmdb.org/t/p/w500/zVvyTrcZQb7kC2DPDzyo25WcxXp.jpg",
    "year": "1998",
    "runtime": "97m",
    "genre": "Romance / Comedy / Rom-Com",
    "director": "Frank Coraci",
    "cast": "Adam Sandler, Drew Barrymore, Christine Taylor, Allen Covert, Matthew Glave, Ellen Albertini Dow",
    "synopsis": "Robbie, a local rock star turned wedding singer, is dumped on the day of his wedding. Meanwhile, waitress Julia finally sets a wedding date with her fiancée Glenn. When Julia and Robbie meet and hit it off, they find that things are more complicated than anybody thought.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Weird: The Al Yankovic Story",
    "tmdbTitle": "Weird: The Al Yankovic Story",
    "type": "movie",
    "tmdbId": 928344,
    "poster": "https://image.tmdb.org/t/p/w500/qcj2z13G0KjaIgc01ifiUKu7W07.jpg",
    "year": "2022",
    "runtime": "108m",
    "genre": "Music / Comedy",
    "director": "Eric Appel",
    "cast": "Daniel Radcliffe, Evan Rachel Wood, Rainn Wilson, Toby Huss, Jack Lancaster, Spencer Treat Clark",
    "synopsis": "Exploring every facet of ‘Weird Al’ Yankovic’s life, from his meteoric rise to fame with early hits like ‘Eat It’ and ‘Like a Surgeon’ to his torrid celebrity love affairs and famously depraved lifestyle, this biopic takes audiences on a truly unbelievable journey through Yankovic’s life and career, from gifted child prodigy to the greatest musical legend of all time.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "What Happens in Vegas",
    "type": "movie",
    "tmdbId": 9029,
    "poster": "https://image.tmdb.org/t/p/w500/n7bQ7Lj6UhArgnx49wmkaTxM4iU.jpg",
    "year": "2008",
    "runtime": "99m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Tom Vaughan",
    "cast": "Cameron Diaz, Ashton Kutcher, Rob Corddry, Lake Bell, Jason Sudeikis, Treat Williams",
    "synopsis": "During a wild vacation in Las Vegas, career woman Joy McNally and playboy Jack Fuller come to the sober realization that they have married each other after a night of drunken abandon. They are then compelled, for legal reasons, to live life as a couple for a limited period of time. At stake is a large amount of money.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [],
    "tmdbTitle": "What Happens in Vegas",
    "rated": "PG-13"
  },
  {
    "title": "What Happens Later",
    "tmdbTitle": "What Happens Later",
    "type": "movie",
    "tmdbId": 970948,
    "poster": "https://image.tmdb.org/t/p/w500/oSAdS03j8zbjv35gKdjrIL5snw1.jpg",
    "year": "2023",
    "runtime": "104m",
    "genre": "Rom-Com / Romance / Comedy",
    "director": "Meg Ryan",
    "cast": "Meg Ryan, David Duchovny, Rob Gilchrist, Will Reed, Patricia Rouse, Hal Liggett",
    "synopsis": "Two ex-lovers get snowed in at a regional airport overnight. Indefinitely delayed, Willa, a magical thinker, and Bill, a catastrophic one, find themselves just as attracted to and annoyed by one another as they did decades earlier. But as they unpack the riddle of their mutual past and compare their lives to the dreams they once shared, they begin to wonder if their reunion is mere coincidence, or something more enchanted.",
    "physical": [],
    "digital": [
      "Prime"
    ],
    "rated": "R"
  },
  {
    "title": "What Lies Beneath",
    "tmdbTitle": "What Lies Beneath",
    "type": "movie",
    "tmdbId": 2655,
    "poster": "https://image.tmdb.org/t/p/w500/2L3Cn0CizbSy2E9KJt1SiOSyb6p.jpg",
    "year": "2000",
    "runtime": "130m",
    "genre": "Drama / Horror / Mystery / Thriller",
    "director": "Robert Zemeckis",
    "cast": "Michelle Pfeiffer, Harrison Ford, Diana Scarwid, James Remar, Miranda Otto, Ray Baker",
    "synopsis": "Norman and Claire Spencer are a seemingly happily married couple who uncover a terrible secret… a secret so disturbing it threatens to destroy them.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "What Women Want",
    "tmdbTitle": "What Women Want",
    "type": "movie",
    "tmdbId": 3981,
    "poster": "https://image.tmdb.org/t/p/w500/eqkBEMDk1316Yx5wVoabWY07JAi.jpg",
    "year": "2000",
    "runtime": "127m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Nancy Meyers",
    "cast": "Mel Gibson, Helen Hunt, Marisa Tomei, Alan Alda, Ashley Johnson, Mark Feuerstein",
    "synopsis": "Advertising executive Nick Marshall is as cocky as they come, but what happens to a chauvinistic guy when he can suddenly hear what women are thinking? Nick gets passed over for a promotion, but after an accident enables him to hear women's thoughts, he puts his newfound talent to work against Darcy, his new boss, who seems to be infatuated with him.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "When a Man Loves a Woman",
    "type": "movie",
    "tmdbId": 10449,
    "poster": "https://image.tmdb.org/t/p/w500/cA1uMNX3sdWAWfMZbsgm1VIJYSY.jpg",
    "year": "1994",
    "runtime": "126m",
    "genre": "Drama / Romance",
    "director": "Luis Mandoki",
    "cast": "Andy Garcia, Meg Ryan, Ellen Burstyn, Tina Majorino, Mae Whitman, Lauren Tom",
    "synopsis": "An airline pilot and his wife are forced to face the consequences of her alcoholism when her addictions threaten her life and their daughter's safety. While the woman enters detox, her husband must face the truth of his enabling behavior.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "tmdbTitle": "When a Man Loves a Woman",
    "rated": "R"
  },
  {
    "title": "Where the Heart Is",
    "tmdbTitle": "Where the Heart Is",
    "type": "movie",
    "tmdbId": 10564,
    "poster": "https://image.tmdb.org/t/p/w500/rFzsuA5i1Cysth1gJQb3SBd4KMU.jpg",
    "year": "2000",
    "runtime": "120m",
    "genre": "Comedy / Drama / Romance / Rom-Com",
    "director": "Matt Williams",
    "cast": "Natalie Portman, Ashley Judd, Stockard Channing, Joan Cusack, Sally Field, James Frain",
    "synopsis": "Novalee Nation is a 17-year-old Tennessee transient who has to grow up in a hurry when she's left pregnant and abandoned by her boyfriend on a roadside, and takes refuge in the friendly aisles of Wal-Mart. Eventually, some eccentric but kindly strangers 'adopt' Novalee and her infant daughter, helping them buck the odds and build a new life.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "While You Were Sleeping",
    "type": "movie",
    "tmdbId": 2064,
    "poster": "https://image.tmdb.org/t/p/w500/qNGO3ETcNwlWqK2kNRpbJSJRlos.jpg",
    "year": "1995",
    "runtime": "103m",
    "genre": "Romance / Comedy / Rom-Com",
    "director": "Jon Turteltaub",
    "cast": "Sandra Bullock, Bill Pullman, Peter Gallagher, Peter Boyle, Jack Warden, Glynis Johns",
    "synopsis": "A transit worker pulls commuter Peter off railway tracks after he's mugged, but—while he's in a coma—his family mistakenly thinks she's Peter's fiancée, and she doesn't correct them. Things get more complicated when she falls for his brother, who's not quite sure that she's who she claims to be.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG",
    "tmdbTitle": "While You Were Sleeping"
  },
  {
    "title": "White Christmas",
    "type": "movie",
    "tmdbId": 13368,
    "poster": "https://image.tmdb.org/t/p/w500/A5kBQsHKbIptxJyELEpHQJROCRj.jpg",
    "year": "1954",
    "runtime": "120m",
    "genre": "Comedy / Music / Romance",
    "director": "Michael Curtiz",
    "cast": "Bing Crosby, Danny Kaye, Rosemary Clooney, Vera-Ellen, Dean Jagger, Mary Wickes",
    "synopsis": "Two talented song-and-dance men team up after the war to become one of the hottest acts in show business. In time they befriend and become romantically involved with the beautiful Haynes sisters who comprise a sister act.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "christmas"
    ],
    "rated": "NR",
    "tmdbTitle": "White Christmas"
  },
  {
    "title": "White Men Can't Jump",
    "tmdbTitle": "White Men Can't Jump",
    "type": "movie",
    "tmdbId": 10158,
    "poster": "https://image.tmdb.org/t/p/w500/jnI05Z2Cm9ACEJo8FGen7tdHKLl.jpg",
    "year": "1992",
    "runtime": "115m",
    "genre": "Comedy / Drama",
    "director": "Ron Shelton",
    "cast": "Woody Harrelson, Wesley Snipes, Rosie Perez, Tyra Ferrell, Cylk Cozart, Marques Johnson",
    "synopsis": "Two street basketball hustlers try to con each other, then team up for a bigger score.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Who Framed Roger Rabbit",
    "type": "movie",
    "tmdbId": 856,
    "poster": "https://image.tmdb.org/t/p/w500/lYfRc57Kx9VgLZ48iulu0HKnM15.jpg",
    "year": "1988",
    "runtime": "104m",
    "genre": "Fantasy / Animation / Comedy / Crime",
    "director": "Robert Zemeckis",
    "cast": "Bob Hoskins, Christopher Lloyd, Joanna Cassidy, Charles Fleischer, Kathleen Turner, Stubby Kaye",
    "synopsis": "Toon star Roger is worried that his wife Jessica is playing pattycake with someone else, so the studio hires detective Eddie Valiant to snoop on her. But the stakes are quickly raised when Marvin Acme is found dead and Roger is the prime suspect.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "PG",
    "tmdbTitle": "Who Framed Roger Rabbit"
  },
  {
    "title": "Whole Nine Yards, The",
    "tmdbTitle": "The Whole Nine Yards",
    "type": "movie",
    "tmdbId": 2069,
    "poster": "https://image.tmdb.org/t/p/w500/rDV7ntPLY0ZDBT722Odsi80nFrn.jpg",
    "year": "2000",
    "runtime": "98m",
    "genre": "Comedy / Crime",
    "director": "Jonathan Lynn",
    "cast": "Matthew Perry, Bruce Willis, Natasha Henstridge, Amanda Peet, Michael Clarke Duncan, Rosanna Arquette",
    "synopsis": "After a mobster agrees to cooperate with an FBI investigation in order to stay out of prison, he's relocated by the authorities to a life of suburban anonymity as part of a witness protection program. It's not long before a couple of his new neighbours figure out his true identity and come knocking to see if he'd be up for one more hit—suburban style.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Whole Ten Yards, The",
    "type": "movie",
    "tmdbId": 2122,
    "poster": "https://image.tmdb.org/t/p/w500/4fbglyCpPqK1u40fhncLXKAF74A.jpg",
    "year": "2004",
    "runtime": "98m",
    "genre": "Comedy / Thriller / Crime",
    "director": "Howard Deutch",
    "cast": "Bruce Willis, Matthew Perry, Amanda Peet, Natasha Henstridge, Kevin Pollak, Frank Collison",
    "synopsis": "Jimmy \"The Tulip\" Tudeski now spends his days compulsively cleaning his house and perfecting his culinary skills with his wife, Jill, a purported assassin who has yet to pull off a clean hit. Suddenly, an uninvited and unwelcome connection to their past unexpectedly shows up on Jimmy and Jill's doorstep; it's Oz, and he's begging them to help him rescue his wife, Cynthia.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "The Whole Ten Yards"
  },
  {
    "title": "Wicked",
    "type": "movie",
    "tmdbId": 402431,
    "poster": "https://image.tmdb.org/t/p/w500/xDGbZ0JJ3mYaGKy4Nzd9Kph6M9L.jpg",
    "year": "2024",
    "runtime": "162m",
    "genre": "Drama / Romance / Music / Fantasy",
    "director": "Jon M. Chu",
    "cast": "Cynthia Erivo, Ariana Grande, Michelle Yeoh, Jonathan Bailey, Ethan Slater, Marissa Bode",
    "synopsis": "In the land of Oz, ostracized and misunderstood green-skinned Elphaba is forced to share a room with the popular aristocrat Glinda at Shiz University, and the two's unlikely friendship is tested as they begin to fulfill their respective destinies as Glinda the Good and the Wicked Witch of the West.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG",
    "tmdbTitle": "Wicked"
  },
  {
    "title": "Wicked: For Good",
    "type": "movie",
    "tmdbId": 967941,
    "poster": "https://image.tmdb.org/t/p/w500/si9tolnefLSUKaqQEGz1bWArOaL.jpg",
    "year": "2025",
    "runtime": "137m",
    "genre": "Fantasy / Adventure / Music / Romance",
    "director": "Jon M. Chu",
    "cast": "Cynthia Erivo, Ariana Grande, Jeff Goldblum, Michelle Yeoh, Jonathan Bailey, Ethan Slater",
    "synopsis": "As an angry mob rises against the Wicked Witch, Glinda and Elphaba will need to come together one final time. With their singular friendship now the fulcrum of their futures, they will need to truly see each other, with honesty and empathy, if they are to change themselves, and all of Oz, for good.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG",
    "tmdbTitle": "Wicked: For Good"
  },
  {
    "title": "Wild Card",
    "tmdbTitle": "Wild Card",
    "type": "movie",
    "tmdbId": 265208,
    "poster": "https://image.tmdb.org/t/p/w500/zN80Tlly8oMpKbVJv2TfRIj8dHG.jpg",
    "year": "2015",
    "runtime": "92m",
    "genre": "Thriller / Crime / Action",
    "rated": "R",
    "director": "Simon West",
    "cast": "Jason Statham, Michael Angarano, Dominik Garcia, Milo Ventimiglia, Hope Davis, Max Casella",
    "synopsis": "When a Las Vegas bodyguard with lethal skills and a gambling problem gets in trouble with the mob, he has one last play… and it's all or nothing.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Willy Wonka & the Chocolate Factory",
    "tmdbTitle": "Willy Wonka & the Chocolate Factory",
    "type": "movie",
    "tmdbId": 252,
    "poster": "https://image.tmdb.org/t/p/w500/vmpsZkrs4Uvkp9r1atL8B3frA63.jpg",
    "year": "1971",
    "runtime": "100m",
    "genre": "Family / Fantasy / Comedy",
    "director": "Mel Stuart",
    "cast": "Peter Ostrum, Gene Wilder, Jack Albertson, Diana Sowle, Roy Kinnear, Julie Dawn Cole",
    "synopsis": "When eccentric candy man Willy Wonka promises a lifetime supply of sweets and a tour of his chocolate factory to five lucky kids, penniless Charlie Bucket seeks the golden ticket that will make him a winner.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "G"
  },
  {
    "title": "Wonder Woman",
    "tmdbTitle": "Wonder Woman",
    "type": "movie",
    "tmdbId": 297762,
    "poster": "https://image.tmdb.org/t/p/w500/v4ncgZjG2Zu8ZW5al1vIZTsSjqX.jpg",
    "year": "2017",
    "runtime": "141m",
    "genre": "Action / Adventure / Fantasy",
    "director": "Patty Jenkins",
    "cast": "Gal Gadot, Chris Pine, Connie Nielsen, Robin Wright, Danny Huston, David Thewlis",
    "synopsis": "An Amazon princess comes to the world of Man in the grips of the First World War to confront the forces of evil and bring an end to human conflict.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "Wonka",
    "type": "movie",
    "tmdbId": 787699,
    "poster": "https://image.tmdb.org/t/p/w500/qhb1qOilapbapxWQn9jtRCMwXJF.jpg",
    "year": "2023",
    "runtime": "117m",
    "genre": "Comedy / Family / Fantasy",
    "director": "Paul King",
    "cast": "Timothée Chalamet, Calah Lane, Keegan-Michael Key, Hugh Grant, Paterson Joseph, Olivia Colman",
    "synopsis": "Willy Wonka – chock-full of ideas and determined to change the world one delectable bite at a time – is proof that the best things in life begin with a dream, and if you’re lucky enough to meet Willy Wonka, anything is possible.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG",
    "tmdbTitle": "Wonka"
  },
  {
    "title": "Wrath of Man",
    "type": "movie",
    "tmdbId": 637649,
    "poster": "https://image.tmdb.org/t/p/w500/M7SUK85sKjaStg4TKhlAVyGlz3.jpg",
    "year": "2021",
    "runtime": "119m",
    "genre": "Thriller / Crime / Drama",
    "director": "Guy Ritchie",
    "cast": "Jason Statham, Holt McCallany, Rocci Williams, Josh Hartnett, Jeffrey Donovan, Scott Eastwood",
    "synopsis": "A cold and mysterious new security guard for a Los Angeles cash truck company surprises his co-workers when he unleashes precision skills during a heist. The crew is left wondering who he is and where he came from. Soon, the marksman's ultimate motive becomes clear as he takes dramatic and irrevocable steps to settle a score.",
    "physical": [
      "DVD"
    ],
    "digital": [
      "Fandango"
    ],
    "rated": "R",
    "tmdbTitle": "Wrath of Man"
  },
  {
    "title": "Wreck-It Ralph",
    "tmdbTitle": "Wreck-It Ralph",
    "type": "movie",
    "tmdbId": 82690,
    "poster": "https://image.tmdb.org/t/p/w500/nrEupcBwf4O1zihCM34NoXusZDq.jpg",
    "year": "2012",
    "runtime": "101m",
    "genre": "Family / Animation / Comedy / Adventure",
    "director": "Rich Moore",
    "cast": "John C. Reilly, Sarah Silverman, Jack McBrayer, Jane Lynch, Alan Tudyk, Rich Moore",
    "synopsis": "Wreck-It Ralph is the 9-foot-tall, 643-pound villain of an arcade video game named Fix-It Felix Jr., in which the game's titular hero fixes buildings that Ralph destroys. Wanting to prove he can be a good guy and not just a villain, Ralph escapes his game and lands in Hero's Duty, a first-person shooter where he helps the game's hero battle against alien invaders. He later enters Sugar Rush, a kart racing game set on tracks made of candies, cookies and other sweets. There, Ralph meets Vanellope von Schweetz who has learned that her game is faced with a dire threat that could affect the entire arcade, and one that Ralph may have inadvertently started.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "animated"
    ],
    "rated": "PG"
  },
  {
    "title": "Wrestler, The",
    "tmdbTitle": "The Wrestler",
    "type": "movie",
    "tmdbId": 12163,
    "poster": "https://image.tmdb.org/t/p/w500/7QH5p5BF582k6qHufCKjftfkqWH.jpg",
    "year": "2008",
    "runtime": "109m",
    "genre": "Drama / Romance",
    "director": "Darren Aronofsky",
    "cast": "Mickey Rourke, Marisa Tomei, Evan Rachel Wood, Mark Margolis, Todd Barry, Wass Stevens",
    "synopsis": "Aging wrestler Randy \"The Ram\" Robinson is long past his prime but still ready and rarin' to go on the pro-wrestling circuit. After a particularly brutal beating, however, Randy hangs up his tights, pursues a serious relationship with a long-in-the-tooth stripper, and tries to reconnect with his estranged daughter. But he can't resist the lure of the ring and readies himself for a comeback.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "WWE WrestleMania X-Seven",
    "tmdbTitle": "WWE WrestleMania X-Seven",
    "type": "misc",
    "tmdbId": 209740,
    "poster": "https://image.tmdb.org/t/p/w500/pn7Ko3G2gVJLZOgLqmD97NuR6Xj.jpg",
    "year": "2001",
    "runtime": "227m",
    "genre": "Action / Drama",
    "director": "Vince McMahon",
    "cast": "Dwayne Johnson, Steve Austin, Mark Calaway, Paul Levesque, Mark LoMonaco, Devon Hughes",
    "synopsis": "WrestleMania X-Seven was the seventeenth annual WrestleMania PPV and was presented by Snickers Cruncher. It took place on April 1, 2001 at the Reliant Astrodome in Houston, Texas. The event was the first WrestleMania held in the state of Texas. A record-breaking attendance for the Reliant Astrodome of 67,925 grossed US$3.5 million.  The main event was a No Disqualification match between Steve Austin and The Rock for the WWF Championship. The main matches on the undercard featured Triple H versus The Undertaker, the second Tables, Ladders, and Chairs match for the WWF Tag Team Championship, and Vince McMahon versus Shane McMahon in a Street Fight. With WWE's acquisition of long-time competitor WCW and \"Stone Cold\" Steve Austin joining forces with storied rival Mr. McMahon.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "WWE: From the Vault: Shawn Michaels",
    "type": "misc",
    "tmdbId": 330960,
    "poster": "https://image.tmdb.org/t/p/w500/yfOn4kss62OZ2iDyU64vfXWfTYD.jpg",
    "year": "2003",
    "runtime": "401m",
    "genre": "",
    "director": "Kevin Dunn",
    "cast": "Michael Hickenbottom, Doug Somerson, Paul Perschmann, Scott Hall, Bret Hart, Kevin Nash",
    "synopsis": "Classic matches from Shawn Michael's career up to his return from injury, with added comments and reflections from the Heartbreak Kid himself.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "NR",
    "tmdbTitle": "WWE: From the Vault: Shawn Michaels"
  },
  {
    "title": "X-Men",
    "tmdbTitle": "X-Men",
    "type": "movie",
    "tmdbId": 36657,
    "poster": "https://image.tmdb.org/t/p/w500/bRDAc4GogyS9ci3ow7UnInOcriN.jpg",
    "year": "2000",
    "runtime": "104m",
    "genre": "Adventure / Action / Science Fiction",
    "director": "Bryan Singer",
    "cast": "Hugh Jackman, Patrick Stewart, Ian McKellen, Famke Janssen, James Marsden, Halle Berry",
    "synopsis": "Two mutants, Rogue and Wolverine, come to a private academy for their kind whose resident superhero team, the X-Men, must oppose a terrorist organization with similar powers.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "X-Men Origins: Wolverine",
    "tmdbTitle": "X-Men Origins: Wolverine",
    "type": "movie",
    "tmdbId": 2080,
    "poster": "https://image.tmdb.org/t/p/w500/yj8LbTju1p7CUJg7US2unSBk33s.jpg",
    "year": "2009",
    "runtime": "107m",
    "genre": "Adventure / Action / Science Fiction",
    "director": "Gavin Hood",
    "cast": "Hugh Jackman, Liev Schreiber, Danny Huston, Lynn Collins, Kevin Durand, Dominic Monaghan",
    "synopsis": "After seeking to live a normal life after 200 years, Logan sets out to avenge a death by undergoing the mutant Weapon X program and becoming Wolverine.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "X-Men: Days of Future Past",
    "tmdbTitle": "X-Men: Days of Future Past",
    "type": "movie",
    "tmdbId": 127585,
    "poster": "https://image.tmdb.org/t/p/w500/tYfijzolzgoMOtegh1Y7j2Enorg.jpg",
    "year": "2014",
    "runtime": "132m",
    "genre": "Action / Adventure / Science Fiction",
    "director": "Bryan Singer",
    "cast": "Hugh Jackman, James McAvoy, Michael Fassbender, Patrick Stewart, Ian McKellen, Jennifer Lawrence",
    "synopsis": "The ultimate X-Men ensemble fights a war for the survival of the species across two time periods as they join forces with their younger selves in an epic battle that must change the past – to save our future.",
    "physical": [
      "Blu-ray"
    ],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ],
    "rated": "PG-13"
  },
  {
    "title": "X-Men: First Class",
    "tmdbTitle": "X-Men: First Class",
    "type": "movie",
    "tmdbId": 49538,
    "poster": "https://image.tmdb.org/t/p/w500/hNEokmUke0dazoBhttFN0o3L7Xv.jpg",
    "year": "2011",
    "runtime": "132m",
    "genre": "Action / Science Fiction / Adventure",
    "director": "Matthew Vaughn",
    "cast": "James McAvoy, Michael Fassbender, Jennifer Lawrence, Rose Byrne, Kevin Bacon, January Jones",
    "synopsis": "Before Charles Xavier and Erik Lensherr took the names Professor X and Magneto, they were two young men discovering their powers for the first time. Before they were arch-enemies, they were closest of friends, working together with other mutants (some familiar, some new), to stop the greatest threat the world has ever known.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "X-Men: The Last Stand",
    "tmdbTitle": "X-Men: The Last Stand",
    "type": "movie",
    "tmdbId": 36668,
    "poster": "https://image.tmdb.org/t/p/w500/a2xicU8DpKtRizOHjQLC1JyCSRS.jpg",
    "year": "2006",
    "runtime": "104m",
    "genre": "Adventure / Action / Science Fiction",
    "director": "Brett Ratner",
    "cast": "Hugh Jackman, Halle Berry, Ian McKellen, Patrick Stewart, Famke Janssen, Anna Paquin",
    "synopsis": "When a cure is found to treat mutations, lines are drawn amongst the X-Men led by Professor Charles Xavier, and Magneto's Brotherhood of Mutants.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "X2: X-Men United",
    "type": "movie",
    "tmdbId": 36658,
    "poster": "https://image.tmdb.org/t/p/w500/bst4alFUXCxISwdRUKSMhhkrX1M.jpg",
    "year": "2003",
    "runtime": "133m",
    "genre": "Adventure / Action / Science Fiction",
    "director": "Bryan Singer",
    "cast": "Hugh Jackman, Patrick Stewart, Ian McKellen, James Marsden, Brian Cox, Famke Janssen",
    "synopsis": "Professor Charles Xavier and his team of genetically gifted superheroes face a rising tide of anti-mutant sentiment led by Col. William Stryker. Storm, Wolverine and Jean Grey must join Magneto and Mystique to unhinge Stryker's scheme to exterminate all mutants.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13",
    "tmdbTitle": "X2"
  },
  {
    "title": "xXx",
    "tmdbTitle": "xXx",
    "type": "movie",
    "tmdbId": 7451,
    "poster": "https://image.tmdb.org/t/p/w500/xeEw3eLeSFmJgXZzmF2Efww0q3s.jpg",
    "year": "2002",
    "runtime": "124m",
    "genre": "Action / Adventure / Thriller / Crime / Drama",
    "director": "Rob Cohen",
    "cast": "Vin Diesel, Asia Argento, Marton Csokas, Samuel L. Jackson, Michael Roof, Richy Müller",
    "synopsis": "Xander Cage is your standard adrenaline junkie with no fear and a lousy attitude. When the US Government \"recruits\" him to go on a mission, he's not exactly thrilled. His mission: to gather information on an organization that may just be planning the destruction of the world, led by the nihilistic Yorgi.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Year Without a Santa Claus, The",
    "type": "movie",
    "tmdbId": 13397,
    "poster": "https://image.tmdb.org/t/p/w500/gc5vz1sZXk1DilIzkQLZ2ujuiWQ.jpg",
    "year": "1974",
    "runtime": "51m",
    "genre": "Animation / Family / TV Movie / Fantasy",
    "director": "Arthur Rankin Jr., Jules Bass",
    "cast": "Shirley Booth, Mickey Rooney, Dick Shawn, George S. Irving, Bob McFadden, Rhoda Mann",
    "synopsis": "Feeling forgotten by the children of the world, old St. Nick decides to skip his gift-giving journey and take a vacation. Mrs. Claus and two spunky little elves, Jingle and Jangle, set out to see to where all the season's cheer has disappeared. Aided by a magical snowfall, they reawaken the spirit of Christmas in children's hearts and put Santa back in action.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "categories": [
      "christmas",
      "animated"
    ],
    "rated": "G",
    "tmdbTitle": "The Year Without a Santa Claus"
  },
  {
    "title": "Yes Man",
    "tmdbTitle": "Yes Man",
    "type": "movie",
    "tmdbId": 10201,
    "poster": "https://image.tmdb.org/t/p/w500/8Vk2nQF1kY34x53YnWd5zDaTht.jpg",
    "year": "2008",
    "runtime": "104m",
    "genre": "Comedy / Romance / Rom-Com",
    "director": "Peyton Reed",
    "cast": "Jim Carrey, Zooey Deschanel, Bradley Cooper, John Michael Higgins, Rhys Darby, Danny Masterson",
    "synopsis": "Carl Allen, a guy whose life is going nowhere, signs up for a self-help program based on one simple covenant: say yes to everything…and anything.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "You Don't Mess with the Zohan",
    "tmdbTitle": "You Don't Mess with the Zohan",
    "type": "movie",
    "tmdbId": 10661,
    "poster": "https://image.tmdb.org/t/p/w500/gBhLQmpCPoKFMCGsulMbIFzrBID.jpg",
    "year": "2008",
    "runtime": "113m",
    "genre": "Comedy / Action",
    "director": "Dennis Dugan",
    "cast": "Adam Sandler, Emmanuelle Chriqui, John Turturro, Nick Swardson, Lainie Kazan, Rob Schneider",
    "synopsis": "An Israeli counterterrorism soldier with a secretly fabulous ambition to become a Manhattan hairstylist. Zohan's desire runs so deep that he'll do anything -- including faking his own death and going head-to-head with an Arab cab driver -- to make his dreams come true.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "You, Me and Dupree",
    "tmdbTitle": "You, Me and Dupree",
    "type": "movie",
    "tmdbId": 1819,
    "poster": "https://image.tmdb.org/t/p/w500/rtqbg1CKR4dFdmHxmsiM3u9n71I.jpg",
    "year": "2006",
    "runtime": "108m",
    "genre": "Comedy / Romance",
    "director": "Anthony Russo, Joe Russo",
    "cast": "Owen Wilson, Kate Hudson, Matt Dillon, Michael Douglas, Seth Rogen, Amanda Detmer",
    "synopsis": "After standing in as best man for his longtime friend Carl Petersen, Randy Dupree loses his job, becomes a barfly and attaches himself to the newlywed couple almost permanently -- as their houseguest. But the longer Dupree camps out on their couch, the closer he gets to Carl's bride, Molly, leaving the frustrated groom wondering when his pal will be moving out.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  },
  {
    "title": "Zack and Miri Make a Porno",
    "tmdbTitle": "Zack and Miri Make a Porno",
    "type": "movie",
    "tmdbId": 10358,
    "poster": "https://image.tmdb.org/t/p/w500/ipePhKf87FixwfAVJ8MMWK53caI.jpg",
    "year": "2008",
    "runtime": "102m",
    "genre": "Comedy / Romance",
    "director": "Kevin Smith",
    "cast": "Seth Rogen, Elizabeth Banks, Craig Robinson, Gerry Bednob, Edward Janda, Nicholas Lombardi",
    "synopsis": "Lifelong platonic friends Zack and Miri look to solve their respective cash-flow problems by making an adult film together. As the cameras roll, however, the duo begin to sense that they may have more feelings for each other than they previously thought.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Zack Snyder's Justice League",
    "tmdbTitle": "Zack Snyder's Justice League",
    "type": "movie",
    "tmdbId": 791373,
    "poster": "https://image.tmdb.org/t/p/w500/tnAuB8q5vv7Ax9UAEje5Xi4BXik.jpg",
    "year": "2021",
    "runtime": "242m",
    "genre": "Action / Adventure / Fantasy",
    "rated": "R",
    "director": "Zack Snyder",
    "cast": "Ben Affleck, Henry Cavill, Gal Gadot, Ray Fisher, Jason Momoa, Ezra Miller",
    "synopsis": "Determined to ensure Superman's ultimate sacrifice was not in vain, Bruce Wayne aligns forces with Diana Prince with plans to recruit a team of metahumans to protect the world from an approaching threat of catastrophic proportions.",
    "physical": [],
    "digital": [
      "Fandango",
      "Movies Anywhere"
    ]
  },
  {
    "title": "Zodiac",
    "tmdbTitle": "Zodiac",
    "type": "movie",
    "tmdbId": 1949,
    "poster": "https://image.tmdb.org/t/p/w500/6YmeO4pB7XTh8P8F960O1uA14JO.jpg",
    "year": "2007",
    "runtime": "157m",
    "genre": "Crime / Mystery / Thriller",
    "director": "David Fincher",
    "cast": "Jake Gyllenhaal, Mark Ruffalo, Anthony Edwards, Robert Downey Jr., Chloë Sevigny, Elias Koteas",
    "synopsis": "Over the course of a decade, editors of the San Francisco Chronicle entice themselves in the murders of the Zodiac Killer. However, as time runs its course, interest in the case dwindles in the eyes of the professionals. The Killer stops interacting with the public. However, believing he has the answers, an amateur cartoonist from the initial sightings races against time to prevent what he believes is another murder.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Zombieland",
    "tmdbTitle": "Zombieland",
    "type": "movie",
    "tmdbId": 19908,
    "poster": "https://image.tmdb.org/t/p/w500/dUkAmAyPVqubSBNRjRqCgHggZcK.jpg",
    "year": "2009",
    "runtime": "88m",
    "genre": "Comedy / Horror",
    "director": "Ruben Fleischer",
    "cast": "Jesse Eisenberg, Woody Harrelson, Emma Stone, Abigail Breslin, Amber Heard, Bill Murray",
    "synopsis": "Columbus has made a habit of running from what scares him. Tallahassee doesn't have fears. If he did, he'd kick their ever-living ass. In a world overrun by zombies, these two are perfectly evolved survivors. But now, they're about to stare down the most terrifying prospect of all: each other.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "R"
  },
  {
    "title": "Zoolander",
    "tmdbTitle": "Zoolander",
    "type": "movie",
    "tmdbId": 9398,
    "poster": "https://image.tmdb.org/t/p/w500/qdrbSneHZjJG2Dj0hhBxzzAo4HB.jpg",
    "year": "2001",
    "runtime": "89m",
    "genre": "Comedy",
    "director": "Ben Stiller",
    "cast": "Ben Stiller, Owen Wilson, Christine Taylor, Will Ferrell, Milla Jovovich, Jerry Stiller",
    "synopsis": "Clear the runway for Derek Zoolander, VH1's three-time male model of the year. His face falls when hippie-chic Hansel scooters in to steal this year's award. The evil fashion guru Mugatu seizes the opportunity to turn Derek into a killing machine. It's a well-designed conspiracy and only with the help of Hansel and a few well-chosen accessories like Matilda can Derek make the world safe for male models everywhere.",
    "physical": [
      "DVD"
    ],
    "digital": [],
    "rated": "PG-13"
  }
];
