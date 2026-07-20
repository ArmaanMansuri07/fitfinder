const gyms = [
  {
    id: 1,
    featured: true,

    name: "WTF Gym",
    location: "mayur-vihar-phase-3",
    rating: 4,
    address: "New Kondli, Mayur Vihar Phase 3",
    price: 2000,
    phone: "+91 90906 39005",
    timing: "5:30 AM - 10:30 PM",

    image: "/images/gyms/wtf.jpg",

    description:
      "WTF Gym provides modern fitness equipment, experienced trainers and specialized strength programs for beginners and professionals.",

    tag1: "CrossFit",
    tag2: "Yoga",
    tag3: "Locker",

    facilities: [
      "CrossFit",
      "Yoga",
      "Locker",
      "Parking",
      "Personal Trainer",
      "Cardio",
      "Strength Training",
    ],

    gallery: [

      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",

      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&q=80",

      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1200&q=80"

    ],
    map: "https://www.google.com/maps/embed?pb=REAL_EMBED_LINK",

direction: "https://www.google.com/maps/search/?api=1&query=WTF+Gym+Mayur+Vihar+Phase+3+Delhi",
    plans: [
      {
        duration: "1 Month",
        price: "₹2000",
        tag: "Starter",
      },

      {
        duration: "3 Months",
        price: "₹4500",
        tag: "Popular",
      },

      {
        duration: "6 Months",
        price: "₹6500",
        tag: "Best Value",
      },

      {
        duration: "12 Months",
        price: "₹9000",
        tag: "Premium",
      },
    ],
  },

  {

    id: 2,
    featured: false,

    name: "Absolute Fit Gym",
    location: "mayur-vihar-phase-3",
    rating: 4.8,
    address: "Pocket A, Mayur Vihar Phase 3",
    price: 1499,
    phone: "+91 9876543210",
    timing: "5:00 AM - 11:00 PM",

    image: "/images/gyms/absolute-fit.jpg",

    gallery: [
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80"],
    description:
      "Absolute Fit Gym offers premium workout equipment, certified trainers, cardio zone, strength training, personal coaching and a motivating fitness environment.",

    tag1: "Cardio",
    tag2: "Weights",
    tag3: "Steam",

    facilities: [
      "Cardio",
      "Strength Training",
      "Steam Bath",
      "Personal Trainer",
      "Parking",
      "Locker",
      "Zumba",
      "CrossFit",
      "WiFi",
    ],



    map:
      "https://www.google.com/maps/embed?pb=YOUR_EMBED_LINK",
    plans: [
      {
        duration: "1 Month",
        price: "₹1499",
        tag: "Starter",
      },

      {
        duration: "3 Months",
        price: "₹3999",
        tag: "Popular",
      },

      {
        duration: "6 Months",
        price: "₹6999",
        tag: "Best Value",
      },

      {
        duration: "12 Months",
        price: "₹11999",
        tag: "Premium",
      },
    ],


  },

  {
    id: 3,
    featured: false,

    name: "Power House Gym",
    location: "mayur-vihar-phase-3",
    rating: 4.7,
    address: "Pocket C, Mayur Vihar Phase 3",
    price: 1799,
    phone: "+91 9876543211",
    timing: "5:30 AM - 10:30 PM",

    image: "/images/gyms/power-house.jpg",

    description:
      "Power House Gym provides modern fitness equipment, experienced trainers and specialized strength programs for beginners and professionals.",

    tag1: "CrossFit",
    tag2: "Yoga",
    tag3: "Locker",

    facilities: [
      "CrossFit",
      "Yoga",
      "Locker",
      "Parking",
      "Personal Trainer",
      "Cardio",
      "Strength Training",
    ],

    gallery: [
      "https://images.unsplash.com/photo-1518459031867-a89b944bffe4?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80"
    ],
    map:
      "https://www.google.com/maps/embed?pb=YOUR_EMBED_LINK",
    plans: [
      {
        duration: "1 Month",
        price: "₹1499",
        tag: "Starter",
      },

      {
        duration: "3 Months",
        price: "₹3999",
        tag: "Popular",
      },

      {
        duration: "6 Months",
        price: "₹6999",
        tag: "Best Value",
      },

      {
        duration: "12 Months",
        price: "₹11999",
        tag: "Premium",
      },
    ],
  },

  {
    id: 4,
    featured: true,

    name: "Fit Zone",
    location: "noida-sector-62",
    rating: 4.9,
    address: "Sector 62, Noida",
    price: 1999,
    phone: "+91 9876543212",
    timing: "24 Hours",

    image: "/images/gyms/fit-zone.jpg",
    description:
      "Fit Zone is known for premium equipment, functional training, certified coaches and a clean workout environment.",

    tag1: "Cardio",
    tag2: "Zumba",
    tag3: "Parking",

    facilities: [
      "Cardio",
      "Zumba",
      "Parking",
      "Steam",
      "Locker",
      "WiFi",
    ],

    gallery: [

      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",

      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&q=80",

      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1200&q=80"

    ],
    map:
      "https://www.google.com/maps/embed?pb=YOUR_EMBED_LINK",
    plans: [
      {
        duration: "1 Month",
        price: "₹1499",
        tag: "Starter",
      },

      {
        duration: "3 Months",
        price: "₹3999",
        tag: "Popular",
      },

      {
        duration: "6 Months",
        price: "₹6999",
        tag: "Best Value",
      },

      {
        duration: "12 Months",
        price: "₹11999",
        tag: "Premium",
      },
    ],
  },

  {
    id: 5,
    featured: false,

    name: "Fitness Villa",

    location: "noida-sector-62",

    rating: 4.9,

    address: "RN 73, Rasoolpur Nawada, Industrial Area, Sector 62, Noida",

    price: 1999,

    phone: "+91 92894 18131",

    timing: "4:00 AM - 10:00 PM",

    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=80",

    description:
      "Fitness Villa is one of the highest-rated gyms in Sector 62, offering premium strength equipment, functional training, cardio machines and certified personal trainers in a spacious workout environment.",

    tag1: "Strength",

    tag2: "Cardio",

    tag3: "Functional",

    facilities: [
      "Cardio",
      "Strength Training",
      "Functional Training",
      "Personal Trainer",
      "Locker",
      "Parking",
      "WiFi",
      "Nutrition Guidance",
      "Changing Room"
    ],

    gallery: [

      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",

      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&q=80",

      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1200&q=80"

    ],

    map:
      "https://www.google.com/maps?q=Fitness+Villa+Sector+62+Noida&output=embed",

    plans: [
      {
        duration: "1 Month",
        price: "₹1999",
        tag: "Starter",
      },
      {
        duration: "3 Months",
        price: "₹5499",
        tag: "Popular",
      },
      {
        duration: "6 Months",
        price: "₹9999",
        tag: "Best Value",
      },
      {
        duration: "12 Months",
        price: "₹17999",
        tag: "Premium",
      },
    ],
  },


  {
    id: 6,

    featured: true,

    name: "Talwalkars HIFI",

    location: "noida-sector-62",

    rating: 4.7,

    address: "B-23/A, Behind Fortis Hospital, Sector 62, Noida",

    price: 2499,

    phone: "+91 95998 24240",

    timing: "6:00 AM - 10:00 PM",

    image: "/images/gyms/talwalkars.jpg",
    description:
      "Talwalkars HIFI is a premium fitness club featuring international standard equipment, group classes, steam facilities, certified trainers and personalized fitness programs.",

    tag1: "Premium",

    tag2: "Steam",

    tag3: "Yoga",

    facilities: [
      "Steam Bath",
      "Yoga",
      "Strength Training",
      "Cardio",
      "Locker",
      "Parking",
      "Shower",
      "Personal Trainer",
      "Diet Consultation"
    ],

    gallery: [

      "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=1200&q=80",

      "https://images.unsplash.com/photo-1518611012118-36d6a8f2c11b?auto=format&fit=crop&w=1200&q=80",

      "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=1200&q=80"

    ],

    map:
      "https://www.google.com/maps?q=Talwalkars+Sector+62+Noida&output=embed",

    plans: [
      {
        duration: "1 Month",
        price: "₹2499",
        tag: "Starter",
      },
      {
        duration: "3 Months",
        price: "₹6999",
        tag: "Popular",
      },
      {
        duration: "6 Months",
        price: "₹12999",
        tag: "Best Value",
      },
      {
        duration: "12 Months",
        price: "₹19999",
        tag: "Premium",
      },
    ],
  },


  {
    id: 7,

    featured: true,

    name: "Spartan Gym",

    location: "noida-sector-62",

    rating: 4.6,

    address: "RN 39, Block B, Industrial Area, Sector 62, Noida",

    price: 1699,

    phone: "+91 88827 70000",

    timing: "Open 24 Hours",

    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1400&q=80",

    description:
      "Spartan Gym offers modern strength equipment, functional workout area, cardio machines and certified trainers for beginners and athletes.",

    tag1: "Strength",
    tag2: "Cardio",
    tag3: "24x7",

    facilities: [
      "Strength Training",
      "Cardio",
      "CrossFit",
      "Locker",
      "Parking",
      "WiFi",
      "Personal Trainer",
      "Functional Training"
    ],

    gallery: [
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518459031867-a89b944bffe4?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1200&q=80"
    ],

    map: "https://www.google.com/maps?q=Spartan+Gym+Sector+62+Noida&output=embed",

    plans: [
      { duration: "1 Month", price: "₹1699", tag: "Starter" },
      { duration: "3 Months", price: "₹4599", tag: "Popular" },
      { duration: "6 Months", price: "₹8499", tag: "Best Value" },
      { duration: "12 Months", price: "₹14999", tag: "Premium" },
    ],
  },



  {
    id: 8,

    featured: false,

    name: "Fitness Hub Gym",

    location: "noida-sector-62",

    rating: 4.4,

    address: "Industrial Area, Sector 62, Noida",

    price: 1499,

    phone: "+91 9876543208",

    timing: "6:00 AM - 10:00 PM",

    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1400&q=80",

    description:
      "Fitness Hub Gym provides affordable memberships, modern cardio equipment, weight training and experienced trainers.",

    tag1: "Weights",
    tag2: "Cardio",
    tag3: "Locker",

    facilities: [
      "Cardio",
      "Strength Training",
      "Locker",
      "Parking",
      "WiFi",
      "Personal Trainer",
      "Stretching Area"
    ],

    gallery: [
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=1200&q=80"
    ],

    map: "https://www.google.com/maps?q=Fitness+Hub+Gym+Sector+62+Noida&output=embed",

    plans: [
      { duration: "1 Month", price: "₹1499", tag: "Starter" },
      { duration: "3 Months", price: "₹3999", tag: "Popular" },
      { duration: "6 Months", price: "₹6999", tag: "Best Value" },
      { duration: "12 Months", price: "₹12999", tag: "Premium" },
    ],
  },

  {
    id: 9,

    featured: false,

    name: "THE POWER HOUSE GYM",

    location: "noida-sector-62",

    rating: 4.3,

    address: "RN 27, Rasoolpur Nawada, Industrial Area, Sector 62, Noida",

    price: 1599,

    phone: "+91 99104 11145",

    timing: "Open 24 Hours",

    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=80",

    description:
      "A complete strength and bodybuilding gym with advanced equipment, personal coaching and 24-hour access.",

    tag1: "Powerlifting",
    tag2: "Strength",
    tag3: "24x7",

    facilities: [
      "Powerlifting",
      "Strength Training",
      "Cardio",
      "Locker",
      "Parking",
      "WiFi",
      "Supplement Store"
    ],

    gallery: [
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518459031867-a89b944bffe4?auto=format&fit=crop&w=1200&q=80"
    ],

    map: "https://www.google.com/maps?q=The+Power+House+Gym+Sector+62+Noida&output=embed",

    plans: [
      { duration: "1 Month", price: "₹1599", tag: "Starter" },
      { duration: "3 Months", price: "₹4299", tag: "Popular" },
      { duration: "6 Months", price: "₹7699", tag: "Best Value" },
      { duration: "12 Months", price: "₹13999", tag: "Premium" },
    ],
  },

  {
    id: 10,

    featured: false,

    name: "Temple Fitness Gym",

    location: "noida-sector-62",

    rating: 4.9,

    address: "RN-46, Rasoolpur Nawada, Industrial Area, Sector 62, Noida",

    price: 1799,

    phone: "+91 96546 38892",

    timing: "5:00 AM - 10:00 PM",

    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1400&q=80",

    description:
      "Temple Fitness Gym offers premium workout experience with cardio, weight training, functional fitness and experienced trainers.",

    tag1: "HIIT",
    tag2: "Cardio",
    tag3: "Strength",

    facilities: [
      "HIIT",
      "Cardio",
      "Strength Training",
      "Locker",
      "Parking",
      "WiFi",
      "Personal Trainer",
      "Nutrition Guidance"
    ],

    gallery: [
      "https://images.unsplash.com/photo-1549476464-37392f717541?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1598971639058-a5d70b1a4d5d?auto=format&fit=crop&w=1200&q=80"
    ],

    map: "https://www.google.com/maps?q=Temple+Fitness+Gym+Sector+62+Noida&output=embed",

    plans: [
      { duration: "1 Month", price: "₹1799", tag: "Starter" },
      { duration: "3 Months", price: "₹4799", tag: "Popular" },
      { duration: "6 Months", price: "₹8599", tag: "Best Value" },
      { duration: "12 Months", price: "₹15999", tag: "Premium" },
    ],
  },



  {
    id: 11,

    featured: true,

    name: "La Fitnesse Select",

    location: "noida-sector-18",

    rating: 4.1,

    address: "3rd Floor, Dharam Palace, Above ICICI Bank, Sector 18, Noida",

    price: 2299,

    phone: "+91 8287715938",

    timing: "6:00 AM - 10:00 PM",

    image: "/images/gyms/la-fitness.jpg",

    description:
      "La Fitnesse Select is a premium fitness club offering strength training, cardio equipment, personal coaching and modern workout facilities.",

    tag1: "Premium",
    tag2: "Cardio",
    tag3: "Strength",

    facilities: [
      "Cardio",
      "Strength Training",
      "Locker",
      "Parking",
      "Steam Bath",
      "Personal Trainer",
      "WiFi",
      "Functional Training"
    ],

    gallery: [
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1200&q=80"
    ],

    map: "https://www.google.com/maps?q=La+Fitnesse+Select+Sector+18+Noida&output=embed",

    plans: [
      { duration: "1 Month", price: "₹2299", tag: "Starter" },
      { duration: "3 Months", price: "₹6299", tag: "Popular" },
      { duration: "6 Months", price: "₹11499", tag: "Best Value" },
      { duration: "12 Months", price: "₹19999", tag: "Premium" }
    ]
  },



  {
    id: 12,

    featured: false,

    name: "Cult Gym Wave One",

    location: "noida-sector-18",

    rating: 3.7,

    address: "Wave One, Pocket G, Sector 18, Noida",

    price: 2499,

    phone: "+91 7042229335",

    timing: "6:00 AM - 10:00 PM",

    image: "/images/gyms/cult.jpg",

    description:
      "Cult Gym Wave One offers group workouts, yoga, boxing, strength training and functional fitness in a modern studio.",

    tag1: "Cult",
    tag2: "HIIT",
    tag3: "Yoga",

    facilities: [
      "Strength Training",
      "Yoga",
      "Boxing",
      "Cardio",
      "Locker",
      "Parking",
      "Shower",
      "Personal Trainer"
    ],

    gallery: [
      "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=1200&q=80"
    ],

    map: "https://www.google.com/maps?q=Cult+Gym+Wave+One+Sector+18+Noida&output=embed",

    plans: [
      { duration: "1 Month", price: "₹2499", tag: "Starter" },
      { duration: "3 Months", price: "₹6999", tag: "Popular" },
      { duration: "6 Months", price: "₹12999", tag: "Best Value" },
      { duration: "12 Months", price: "₹21999", tag: "Premium" }
    ]
  },



  {
    id: 13,

    featured: true,

    name: "THE POWER FITNESS 18",

    location: "noida-sector-18",

    rating: 4.8,

    address: "Atta Market, Pocket E, Sector 27, Noida (Near Sector 18)",

    price: 1499,

    phone: "+91 97181 21519",

    timing: "5:00 AM - 10:00 PM",

    image:
      "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1400&q=80",

    description:
      "THE POWER FITNESS 18 offers modern workout equipment, strength training, cardio zone, personal trainers and affordable memberships.",

    tag1: "Strength",
    tag2: "Cardio",
    tag3: "Personal Trainer",

    facilities: [
      "Strength Training",
      "Cardio",
      "Locker",
      "Parking",
      "WiFi",
      "CrossFit",
      "Personal Trainer",
      "Changing Room"
    ],

    gallery: [
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1200&q=80"
    ],

    map: "https://www.google.com/maps?q=THE+POWER+FITNESS+18+Noida&output=embed",

    plans: [
      { duration: "1 Month", price: "₹1499", tag: "Starter" },
      { duration: "3 Months", price: "₹3999", tag: "Popular" },
      { duration: "6 Months", price: "₹6999", tag: "Best Value" },
      { duration: "12 Months", price: "₹11999", tag: "Premium" }
    ]
  },



  {
    id: 14,

    featured: false,

    name: "Fitness Zone",

    location: "noida-sector-18",

    rating: 4.8,

    address: "Bhoja Market, Atta Market, Sector 27, Noida",

    price: 1599,

    phone: "+91 97111 79138",

    timing: "6:00 AM - 11:00 AM & 5:00 PM - 9:00 PM",

    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1400&q=80",

    description:
      "Fitness Zone provides strength training, cardio workouts, personal coaching and functional fitness in a friendly environment.",

    tag1: "Weights",
    tag2: "Cardio",
    tag3: "Locker",

    facilities: [
      "Strength Training",
      "Cardio",
      "Locker",
      "Parking",
      "WiFi",
      "Personal Trainer",
      "Functional Training"
    ],

    gallery: [
      "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=1200&q=80"
    ],

    map: "https://www.google.com/maps?q=Fitness+Zone+Sector+27+Noida&output=embed",

    plans: [
      { duration: "1 Month", price: "₹1599", tag: "Starter" },
      { duration: "3 Months", price: "₹4299", tag: "Popular" },
      { duration: "6 Months", price: "₹7699", tag: "Best Value" },
      { duration: "12 Months", price: "₹13999", tag: "Premium" }
    ]
  },



  {
    id: 15,

    featured: false,

    name: "Knockout Fight Club",

    location: "noida-sector-18",

    rating: 4.6,

    address: "P-21 Basement, Below KFC, Sector 18, Noida",

    price: 2499,

    phone: "+91 98100 21011",

    timing: "7:00 AM - 9:00 PM",

    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1400&q=80",

    description:
      "Knockout Fight Club specializes in Boxing, MMA, Kickboxing, Functional Fitness and Strength Training with experienced coaches.",

    tag1: "Boxing",
    tag2: "MMA",
    tag3: "HIIT",

    facilities: [
      "Boxing",
      "Kickboxing",
      "MMA",
      "HIIT",
      "Strength Training",
      "Locker",
      "Parking",
      "Personal Trainer"
    ],

    gallery: [
      "https://images.unsplash.com/photo-1549476464-37392f717541?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1598971639058-a5d70b1a4d5d?auto=format&fit=crop&w=1200&q=80"
    ],

    map: "https://www.google.com/maps?q=Knockout+Fight+Club+Sector+18+Noida&output=embed",

    plans: [
      { duration: "1 Month", price: "₹2499", tag: "Starter" },
      { duration: "3 Months", price: "₹6999", tag: "Popular" },
      { duration: "6 Months", price: "₹12999", tag: "Best Value" },
      { duration: "12 Months", price: "₹21999", tag: "Premium" }
    ]
  },






  {
    id: 16,

    featured: false,

    name: "Peak Pulse Fitness",

    location: "noida-sector-18",

    rating: 5.0,

    address: "Atta Market, Pocket E, Sector 27, Noida",

    price: 1899,

    phone: "+91 98765 43210",

    timing: "7:00 AM - 8:30 PM",

    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=80",

    description:
      "Peak Pulse Fitness focuses on functional workouts, strength training, cardio and personalized fitness programs.",

    tag1: "HIIT",
    tag2: "Strength",
    tag3: "Cardio",

    facilities: [
      "HIIT",
      "Strength Training",
      "Cardio",
      "Locker",
      "Parking",
      "WiFi",
      "Personal Trainer",
      "Functional Training"
    ],

    gallery: [
      "https://images.unsplash.com/photo-1518459031867-a89b944bffe4?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80"
    ],

    map: "https://www.google.com/maps?q=Peak+Pulse+Fitness+Sector+18+Noida&output=embed",

    plans: [
      { duration: "1 Month", price: "₹1899", tag: "Starter" },
      { duration: "3 Months", price: "₹5299", tag: "Popular" },
      { duration: "6 Months", price: "₹9499", tag: "Best Value" },
      { duration: "12 Months", price: "₹16999", tag: "Premium" }
    ]
  },


  {
    id: 17,

    featured: false,

    name: "Health Villa Gym",

    location: "noida-sector-56",

    rating: 5.0,

    address: "B-10, near HDFC Bank, B Block, ESIC Panchdeep Colony, Sector 56, Noida",

    price: 1699,

    phone: "+91 81303 62637",

    timing: "5:30 AM - 12:00 PM & 5:00 PM - 10:00 PM",

    image:
      "/images/gyms/health-villa.jpg",
    description:
      "Health Villa Gym offers premium strength training, cardio equipment, functional workouts and certified trainers in Sector 56.",

    tag1: "Strength",
    tag2: "Cardio",
    tag3: "HIIT",

    facilities: [
      "Strength Training",
      "Cardio",
      "HIIT",
      "Locker",
      "Parking",
      "Personal Trainer",
      "Changing Room",
      "WiFi"
    ],

    gallery: [
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1200&q=80"
    ],

    map: "https://www.google.com/maps?q=Health+Villa+Gym+Sector+56+Noida&output=embed",

    plans: [
      { duration: "1 Month", price: "₹1699", tag: "Starter" },
      { duration: "3 Months", price: "₹4499", tag: "Popular" },
      { duration: "6 Months", price: "₹7999", tag: "Best Value" },
      { duration: "12 Months", price: "₹14999", tag: "Premium" }
    ]
  },






  {
    id: 18,

    featured: false,

    name: "Hector's Gym",

    location: "noida-sector-56",

    rating: 4.5,

    address: "G-11, G Block, Sector 56, Noida",

    price: 1799,

    phone: "+91 99537 66588",

    timing: "6:00 AM - 2:00 PM & 5:00 PM - 10:00 PM",

    image:
      "/images/gyms/hector.jpg",
    description:
      "Hector's Gym provides bodybuilding, cardio, strength training and functional fitness with experienced trainers.",

    tag1: "Weights",
    tag2: "Strength",
    tag3: "Cardio",

    facilities: [
      "Strength Training",
      "Cardio",
      "CrossFit",
      "Locker",
      "Parking",
      "WiFi",
      "Personal Trainer"
    ],

    gallery: [
      "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=1200&q=80"
    ],

    map: "https://www.google.com/maps?q=Hector's+Gym+Sector+56+Noida&output=embed",

    plans: [
      { duration: "1 Month", price: "₹1799", tag: "Starter" },
      { duration: "3 Months", price: "₹4799", tag: "Popular" },
      { duration: "6 Months", price: "₹8599", tag: "Best Value" },
      { duration: "12 Months", price: "₹15999", tag: "Premium" }
    ]
  },





  {
    id: 19,

    featured: false,

    name: "The Muscle Monsters Gym",

    location: "noida-sector-56",

    rating: 5.0,

    address: "B-12, B Block, ESIC Panchdeep Colony, Sector 56, Noida",

    price: 1599,

    phone: "+91 78382 29456",

    timing: "6:00 AM - 10:00 PM",

    image:
      "/images/gyms/muscle.jpg",
    description:
      "Modern fitness center with strength machines, free weights, cardio section and personal training.",

    tag1: "Strength",
    tag2: "Bodybuilding",
    tag3: "Cardio",

    facilities: [
      "Strength Training",
      "Bodybuilding",
      "Cardio",
      "Locker",
      "Parking",
      "WiFi",
      "Personal Trainer"
    ],

    gallery: [
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518459031867-a89b944bffe4?auto=format&fit=crop&w=1200&q=80"
    ],

    map: "https://www.google.com/maps?q=The+Muscle+Monsters+Gym+Sector+56+Noida&output=embed",

    plans: [
      { duration: "1 Month", price: "₹1599", tag: "Starter" },
      { duration: "3 Months", price: "₹4299", tag: "Popular" },
      { duration: "6 Months", price: "₹7699", tag: "Best Value" },
      { duration: "12 Months", price: "₹13999", tag: "Premium" }
    ]
  },










];

export default gyms;