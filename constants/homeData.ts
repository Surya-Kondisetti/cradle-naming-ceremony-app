export const bannerImages = [
    "https://i.postimg.cc/K8PCBx54/adaptive-icon.jpg",
    "https://i.postimg.cc/3NzzCw60/3.jpg",
    "https://i.postimg.cc/hjNcG11x/Whats-App-Image-2025-05-04-at-15-48-03-451703ba.jpg",
    "https://i.postimg.cc/8zGkWwQm/Whats-App-Image-2025-05-04-at-15-48-01-012d514e.jpg",
    "https://i.postimg.cc/QdFmQgQV/Whats-App-Image-2025-05-04-at-15-48-44-1a4df28f.jpg",
  ];
  
  export interface CategoryItem {
    id: string;
    title: string;
    icon: string;
    details: {
      title: string;
      description: string;
      imageUrl: string;
      content: string[];
    };
  }
  
  export const categories: CategoryItem[] = [
    {
      id: "1",
      title: "Rituals",
      icon: "heart",
      details: {
        title: "Traditional Rituals",
        description: "Learn about the sacred rituals performed during the cradle ceremony",
        imageUrl: "https://i.pinimg.com/736x/05/d2/4d/05d24d7784f226e134dd0cb34b3afdfd.jpg",
        content: [
          "The cradle ceremony is a beautiful tradition that welcomes the baby into the family.",
          "The ceremony begins with prayers to seek blessings from the gods for the child's well-being.",
          "The baby is placed in a new cradle decorated with flowers and auspicious symbols.",
          "Family members take turns gently rocking the cradle while singing lullabies.",
          "Elders bless the baby by applying a tilak (sacred mark) on the forehead.",
          "Gifts are presented to the baby, symbolizing prosperity and good fortune.",
          "The ceremony concludes with a feast for all the guests who have come to bless the child."
        ]
      }
    },
    {
      id: "2",
      title: "Naming",
      icon: "pen",
      details: {
        title: "Naming Ceremony",
        description: "The significance of choosing the perfect name for your little one",
        imageUrl: "https://i.pinimg.com/736x/5b/80/96/5b809693216097d8a7ac57a0cf520c44.jpg",
        content: [
          "The naming ceremony is one of the most significant events in a child's early life.",
          "The name 'Chinna' was chosen with great care and love by the parents.",
          "In many cultures, the name is whispered into the baby's ear by the eldest family member.",
          "The first letter of the name is often written in rice or honey by the parents.",
          "The chosen name represents the family's hopes, dreams, and wishes for the child.",
          "Each syllable of the name carries special meaning and significance.",
          "The ceremony is followed by blessings from family members and close friends."
        ]
      }
    },
    {
      id: "3",
      title: "Blessings",
      icon: "sparkles",
      details: {
        title: "Blessings & Wishes",
        description: "Special blessings and wishes for baby Chinna's bright future",
        imageUrl: "https://i.pinimg.com/736x/78/a8/00/78a800730d498d687cd0fb8107618d82.jpg",
        content: [
          "Blessings are an integral part of the cradle and naming ceremony.",
          "Elders place their hands on the baby's head and offer prayers for a long, healthy life.",
          "Special mantras are chanted to invoke divine protection for the child.",
          "Guests bring gifts that symbolize prosperity, wisdom, and good health.",
          "The baby is blessed with sacred water or oil as part of the ritual.",
          "Family members express their wishes for the child's future success and happiness.",
          "These blessings create a spiritual shield of protection around the baby."
        ]
      }
    },
    {
      id: "4",
      title: "Customs",
      icon: "scroll",
      details: {
        title: "Cultural Customs",
        description: "Exploring the rich cultural customs associated with welcoming a new baby",
        imageUrl: "https://i.pinimg.com/736x/c2/9b/46/c29b464eab3504ce73e8c60e1a78a42a.jpg",
        content: [
          "Cultural customs vary across different regions but share the common goal of welcoming the baby.",
          "The baby's feet are often dipped in red alta or kumkum and imprinted on paper as a keepsake.",
          "Special foods are prepared that symbolize sweetness and prosperity in the child's life.",
          "The baby is adorned with traditional jewelry to ward off evil spirits.",
          "Family heirlooms may be passed down to the baby during this ceremony.",
          "The mother is honored with special gifts for bringing new life into the family.",
          "These customs strengthen family bonds and connect the baby to cultural heritage."
        ]
      }
    },
    {
      id: "5",
      title: "Celebration",
      icon: "party-popper",
      details: {
        title: "Joyous Celebration",
        description: "Celebrating the arrival of baby Chinna with love and happiness",
        imageUrl: "https://i.pinimg.com/736x/22/92/ac/2292ac56862a443a268cfdb43725797e.jpg",
        content: [
          "The celebration brings together family and friends to share in the joy of the new arrival.",
          "Music and dance are often part of the festivities to create a joyful atmosphere.",
          "Special decorations in bright colors adorn the venue to symbolize happiness.",
          "A feast with traditional delicacies is prepared for all the guests.",
          "Photos and videos capture precious moments to be treasured for years to come.",
          "Games and activities may be organized for children attending the ceremony.",
          "The celebration concludes with distributing sweets and return gifts to the guests."
        ]
      }
    }
  ];
  
  export const journeySections = [
    {
      title: "A New Beginning",
      content: "Every journey begins with a single step. For baby Chinna, this ceremony marks the beautiful beginning of a life filled with love, laughter, and endless possibilities.",
      imageUrl: "https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?q=80&w=2940&auto=format&fit=crop"
    },
    {
      title: "First Smiles",
      content: "Those precious first smiles that light up not just Chinna's face but the entire room. Each smile is a reminder of the pure joy that comes with new life.",
      imageUrl: "https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?q=80&w=2940&auto=format&fit=crop"
    },
    {
      title: "Growing Strong",
      content: "Day by day, Chinna grows stronger. Each milestone, no matter how small, is a cause for celebration and a testament to the miracle of life.",
      imageUrl: "https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?q=80&w=2940&auto=format&fit=crop"
    },
    {
      title: "Family Bonds",
      content: "Surrounded by loving family members, Chinna is blessed with a support system that will nurture, guide, and protect through all of life's adventures.",
      imageUrl: "https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?q=80&w=2940&auto=format&fit=crop"
    },
    {
      title: "Cultural Heritage",
      content: "Through these ceremonies, Chinna connects with a rich cultural heritage that spans generations, carrying forward traditions that have been cherished for centuries.",
      imageUrl: "https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?q=80&w=2940&auto=format&fit=crop"
    },
    {
      title: "Bright Future",
      content: "With blessings from loved ones and the universe, Chinna's future shines bright with promise, potential, and endless possibilities.",
      imageUrl: "https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?q=80&w=2940&auto=format&fit=crop"
    },
    {
      title: "Endless Love",
      content: "Above all, Chinna is surrounded by endless love – the kind that knows no bounds and grows stronger with each passing day.",
      imageUrl: "https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?q=80&w=2940&auto=format&fit=crop"
    },
    {
      title: "Divine Blessings",
      content: "May the divine blessings of all gods and goddesses shower upon Chinna, guiding and protecting through every step of life's beautiful journey.",
      imageUrl: "https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?q=80&w=2940&auto=format&fit=crop"
    },
    {
      title: "First Words",
      content: "Soon, Chinna will speak the first words, bringing even more joy to the family. Every coo and babble is a step toward that magical moment.",
      imageUrl: "https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?q=80&w=2940&auto=format&fit=crop"
    },
    {
      title: "Parental Pride",
      content: "The pride in the parents' eyes as they watch their little one grow is immeasurable. Each day brings new reasons to celebrate this precious gift of life.",
      imageUrl: "https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?q=80&w=2940&auto=format&fit=crop"
    }
  ];
  
  export const testimonials = [
    {
      id: "1",
      name: "Grandmother Lakshmi",
      relation: "Maternal Grandmother",
      message: "Watching my grandchild receive blessings during the ceremony filled my heart with joy. May Chinna grow with the wisdom of our ancestors.",
      avatar: "https://images.unsplash.com/photo-1581579438747-104c53d7fbc4?q=80&w=2940&auto=format&fit=crop"
    },
    {
      id: "2",
      name: "Uncle Ravi",
      relation: "Paternal Uncle",
      message: "The naming ceremony was beautiful. I'm honored to be part of this special day and look forward to watching Chinna grow.",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2787&auto=format&fit=crop"
    },
    {
      id: "3",
      name: "Aunt Priya",
      relation: "Maternal Aunt",
      message: "Such a blessed day! The rituals were performed perfectly, and Chinna looked so peaceful in the decorated cradle.",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=2788&auto=format&fit=crop"
    },
    {
      id: "4",
      name: "Family Friend Anand",
      relation: "Close Family Friend",
      message: "It was an honor to witness this sacred ceremony. The traditions were beautifully preserved, and the celebrations were joyous.",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=2787&auto=format&fit=crop"
    }
  ];
  
  export const giftRegistry = [
    {
      id: "1",
      category: "Clothing",
      items: [
        "Traditional outfits for special occasions",
        "Comfortable everyday wear",
        "Soft blankets and swaddles",
        "Warm socks and mittens"
      ]
    },
    {
      id: "2",
      category: "Toys & Books",
      items: [
        "Educational toys for development",
        "Picture books with cultural stories",
        "Soft toys for cuddling",
        "Musical toys for sensory development"
      ]
    },
    {
      id: "3",
      category: "Keepsakes",
      items: [
        "Silver items for blessings",
        "Memory books to record milestones",
        "Handcrafted traditional items",
        "Personalized keepsake boxes"
      ]
    },
    {
      id: "4",
      category: "Practical Needs",
      items: [
        "Diapers and wipes",
        "Baby care products",
        "Feeding essentials",
        "Travel accessories"
      ]
    }
  ];
  
  export const letterToMummy = `
  My Dearest Mummy,
  
  Today, as I celebrate my cradle ceremony, I wanted to write you this special letter. Though I cannot speak yet, my heart is full of love and gratitude for you.
  
  Thank you for carrying me for nine months, for the sleepless nights, and for the endless love you shower upon me every day. I feel your love in every touch, in every lullaby you sing, and in the way you look at me.
  
  I promise to fill your life with joy and laughter. I promise to hold your hand when you're old, just as you hold mine now. I promise to make you proud.
  
  I may be small now, but my love for you is bigger than the universe. Thank you for being my mummy, my first friend, my everything.
  
  With all my tiny heart,
  Your Chinna
  `;