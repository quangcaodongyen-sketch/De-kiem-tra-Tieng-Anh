import { GradeLevel, GradeUnits, UnitInfo } from '../types';

// ============================================================
// DATA: Units theo lớp & kỳ - Tiếng Anh THCS Global Success
// ============================================================

const grade6Units: GradeUnits = {
  hk1: [
    {
      id: '6-1-1', name: 'Unit 1: My new school',
      topics: ['School life', 'School activities', 'Subjects', 'School things'],
      grammar: ['Present simple', 'Adverbs of frequency', 'Subject pronouns', 'Object pronouns'],
      vocabulary: ['School subjects', 'Classroom objects', 'School activities', 'Adjectives for feelings'],
      functions: ['Talking about school', 'Expressing likes/dislikes about subjects']
    },
    {
      id: '6-1-2', name: 'Unit 2: My home',
      topics: ['House', 'Rooms', 'Furniture', 'Daily routine at home'],
      grammar: ['Present simple', 'Prepositions of place (in, on, under, next to, between)', 'There is / There are', 'How many / How much'],
      vocabulary: ['Furniture', 'Rooms in a house', 'Household items', 'Directions'],
      functions: ['Describing a house', 'Saying where things are', 'Describing daily routines at home']
    },
    {
      id: '6-1-3', name: 'Unit 3: My friends',
      topics: ['Physical appearance', 'Personality', 'Friendship', 'After-school activities'],
      grammar: ['Adjectives (appearance, personality)', 'Have got', 'Comparative adjectives', 'Present continuous'],
      vocabulary: ['Physical appearance words', 'Personality adjectives', 'After-school activities'],
      functions: ['Describing people', 'Talking about friends and activities']
    },
    {
      id: '6-1-4', name: 'Unit 4: My neighbourhood',
      topics: ['Places in a neighbourhood', 'Directions', 'Community'],
      grammar: ['Prepositions of place', 'Imperatives', 'Modal: can/can\'t', 'There is/are'],
      vocabulary: ['Places in town', 'Direction words', 'Community facilities'],
      functions: ['Asking for and giving directions', 'Describing a neighbourhood']
    },
    {
      id: '6-1-5', name: 'Unit 5: Natural wonders of Viet Nam',
      topics: ['Natural landscapes', 'Geography of Vietnam', 'Wonders', 'Seasons'],
      grammar: ['Superlatives', 'Comparative adjectives', 'Present simple', 'Wh-questions'],
      vocabulary: ['Natural features', 'Adjectives for landscapes', 'Geographical terms'],
      functions: ['Talking about natural wonders', 'Describing places in Vietnam']
    }
  ],
  hk2: [
    {
      id: '6-2-6', name: 'Unit 6: Our Tet holiday',
      topics: ['Tet traditions', 'Vietnamese customs', 'Holiday activities', 'Food at Tet'],
      grammar: ['Future with "will"', 'Present continuous for future', 'Adverbs of time', 'Connectives'],
      vocabulary: ['Tet activities', 'Traditional food', 'Customs and traditions'],
      functions: ['Talking about Tet holiday plans', 'Describing Vietnamese traditions']
    },
    {
      id: '6-2-7', name: 'Unit 7: Television',
      topics: ['TV programmes', 'Media', 'Entertainment', 'Opinions about programmes'],
      grammar: ['Adjectives of opinion', 'Like/love/hate + V-ing', 'Present simple for habits', 'How often...'],
      vocabulary: ['Types of TV programmes', 'Adjectives for opinions', 'Media vocabulary'],
      functions: ['Expressing opinions about TV', 'Talking about watching habits']
    },
    {
      id: '6-2-8', name: 'Unit 8: Sports and games',
      topics: ['Sports', 'Games', 'Health and fitness', 'Playing sports'],
      grammar: ['Modal verbs: should/shouldn\'t', 'Adverbs of manner', 'Present simple', 'Can/Can\'t for ability'],
      vocabulary: ['Sports and games', 'Sports equipment', 'Health vocabulary'],
      functions: ['Talking about sports', 'Giving advice about health']
    },
    {
      id: '6-2-9', name: 'Unit 9: Cities of the world',
      topics: ['World cities', 'Landmarks', 'Culture and traditions', 'Travel'],
      grammar: ['Comparative and superlative adjectives', 'Past simple', 'Prepositions of time'],
      vocabulary: ['City landmarks', 'Adjectives for cities', 'Travel vocabulary'],
      functions: ['Comparing cities', 'Talking about famous places']
    },
    {
      id: '6-2-10', name: 'Unit 10: Our houses in the future',
      topics: ['Future homes', 'Technology in homes', 'Environment', 'Future predictions'],
      grammar: ['Will/Won\'t for future', 'Zero conditional', 'Passive voice (simple)'],
      vocabulary: ['Future technology', 'Environmental vocabulary', 'House vocabulary'],
      functions: ['Talking about future homes', 'Making predictions']
    }
  ]
};

const grade7Units: GradeUnits = {
  hk1: [
    {
      id: '7-1-1', name: 'Unit 1: Hobbies',
      topics: ['Hobbies', 'Free time activities', 'Interests', 'Skills'],
      grammar: ['Present simple & continuous', 'Verb + V-ing', 'Like/enjoy/love/hate + V-ing', 'Adverbs of frequency'],
      vocabulary: ['Hobby vocabulary', 'Activity verbs', 'Adjectives for hobbies'],
      functions: ['Talking about hobbies', 'Expressing preferences']
    },
    {
      id: '7-1-2', name: 'Unit 2: Health',
      topics: ['Health', 'Illness', 'Healthy habits', 'Food and diet'],
      grammar: ['Should/shouldn\'t', 'Modal verbs for advice', 'Imperative', 'Present simple for habits'],
      vocabulary: ['Body parts', 'Illnesses and symptoms', 'Healthy lifestyle vocabulary'],
      functions: ['Giving advice about health', 'Talking about illness and symptoms']
    },
    {
      id: '7-1-3', name: 'Unit 3: Community service',
      topics: ['Volunteering', 'Community', 'Helping others', 'Social activities'],
      grammar: ['Past simple', 'Connectives (because, so, but)', 'Reported speech (simple)', 'Wh-questions in past'],
      vocabulary: ['Community service vocabulary', 'Volunteer activities', 'Social issues'],
      functions: ['Talking about community service', 'Describing past volunteering experiences']
    },
    {
      id: '7-1-4', name: 'Unit 4: Music and arts',
      topics: ['Music', 'Arts', 'Culture', 'Performance'],
      grammar: ['Present perfect (simple)', 'For/Since', 'Passive voice (present simple)', 'Too/enough'],
      vocabulary: ['Music genres', 'Art forms', 'Musical instruments', 'Performance vocabulary'],
      functions: ['Talking about music and arts', 'Expressing opinions about art forms']
    },
    {
      id: '7-1-5', name: 'Unit 5: Vietnamese food and drink',
      topics: ['Vietnamese cuisine', 'Food culture', 'Recipes', 'Eating habits'],
      grammar: ['Quantifiers (some, any, much, many, a lot of)', 'Imperatives for recipes', 'Present simple', 'Sequencing words'],
      vocabulary: ['Food vocabulary', 'Cooking terms', 'Vietnamese dishes', 'Flavours and tastes'],
      functions: ['Describing Vietnamese food', 'Giving a recipe', 'Talking about eating habits']
    }
  ],
  hk2: [
    {
      id: '7-2-6', name: 'Unit 6: The first university in Viet Nam',
      topics: ['History of education', 'Van Mieu', 'Vietnamese culture', 'Historical places'],
      grammar: ['Past simple', 'Past continuous', 'When/While clauses', 'Passive voice (past simple)'],
      vocabulary: ['Historical vocabulary', 'Education system', 'Cultural heritage'],
      functions: ['Talking about historical places', 'Describing historical events']
    },
    {
      id: '7-2-7', name: 'Unit 7: Traffic',
      topics: ['Traffic', 'Transport', 'Road safety', 'City transportation'],
      grammar: ['Modal verbs: must/mustn\'t', 'Should/shouldn\'t', 'Present simple for rules', 'Adverbs'],
      vocabulary: ['Traffic signs', 'Transport vocabulary', 'Road safety rules', 'Vehicles'],
      functions: ['Talking about traffic rules', 'Describing transportation problems']
    },
    {
      id: '7-2-8', name: 'Unit 8: Films',
      topics: ['Types of films', 'Cinema', 'Reviews', 'Film-making'],
      grammar: ['Relative clauses (who, which, that)', 'Adjectives and adverbs', 'Present perfect', 'Passive voice'],
      vocabulary: ['Film genres', 'Film vocabulary', 'Adjectives for reviews', 'Cinema vocabulary'],
      functions: ['Talking about films', 'Writing/giving a film review']
    },
    {
      id: '7-2-9', name: 'Unit 9: Festivals around the world',
      topics: ['World festivals', 'Celebrations', 'Traditions', 'Cultural events'],
      grammar: ['Present simple for facts', 'Passive voice', 'Comparison', 'Time clauses'],
      vocabulary: ['Festival vocabulary', 'Cultural traditions', 'Celebration words'],
      functions: ['Describing world festivals', 'Comparing cultural celebrations']
    },
    {
      id: '7-2-10', name: 'Unit 10: Energy sources',
      topics: ['Energy', 'Environment', 'Renewable energy', 'Conservation'],
      grammar: ['First conditional', 'Modal verbs: can/could/might', 'Comparative', 'Passive voice'],
      vocabulary: ['Energy vocabulary', 'Environmental terms', 'Conservation words'],
      functions: ['Talking about energy', 'Discussing environmental issues']
    }
  ]
};

const grade8Units: GradeUnits = {
  hk1: [
    {
      id: '8-1-1', name: 'Unit 1: Leisure activities',
      topics: ['Free time', 'Hobbies', 'Sports', 'Entertainment'],
      grammar: ['Present simple & continuous', 'Verbs + to-infinitive / V-ing', 'Comparative adjectives', 'Adverbs of frequency'],
      vocabulary: ['Leisure activity vocabulary', 'Adjectives for opinions', 'Collocations with leisure'],
      functions: ['Talking about leisure activities', 'Asking for and expressing opinions']
    },
    {
      id: '8-1-2', name: 'Unit 2: Life in the countryside',
      topics: ['Rural life', 'Village', 'Country vs. city', 'Nature'],
      grammar: ['Used to', 'Past simple vs. past continuous', 'Comparative and superlative', 'Connectives'],
      vocabulary: ['Countryside vocabulary', 'Nature vocabulary', 'Adjectives for places'],
      functions: ['Comparing city and countryside life', 'Talking about past habits (used to)']
    },
    {
      id: '8-1-3', name: 'Unit 3: Teenagers',
      topics: ['Teen life', 'Challenges', 'Peer pressure', 'Social media', 'School'],
      grammar: ['Modal verbs (should/ought to/must)', 'Present perfect', 'First conditional', 'Reported speech'],
      vocabulary: ['Teen vocabulary', 'Social media terms', 'Pressure and stress vocabulary'],
      functions: ['Talking about teenager issues', 'Giving advice to teenagers']
    },
    {
      id: '8-1-4', name: 'Unit 4: Ethnic groups of Viet Nam',
      topics: ['Ethnic minorities', 'Vietnamese culture', 'Traditions', 'Costumes', 'Customs'],
      grammar: ['Passive voice (present & past)', 'Relative clauses', 'Gerunds and infinitives'],
      vocabulary: ['Ethnic minority vocabulary', 'Cultural terms', 'Costume and tradition words'],
      functions: ['Describing ethnic traditions', 'Talking about cultural diversity in Vietnam']
    },
    {
      id: '8-1-5', name: 'Unit 5: Technology',
      topics: ['Technology', 'Gadgets', 'Internet', 'Social media', 'Future technology'],
      grammar: ['Modal verbs (will/would/might)', 'First & second conditional', 'Passive voice', 'Reported speech'],
      vocabulary: ['Technology vocabulary', 'Internet terms', 'Social media vocabulary'],
      functions: ['Talking about technology', 'Expressing opinions about social media']
    }
  ],
  hk2: [
    {
      id: '8-2-6', name: 'Unit 6: Folk tales',
      topics: ['Folk tales', 'Legends', 'Myths', 'Vietnamese stories', 'Moral lessons'],
      grammar: ['Past simple', 'Past perfect', 'Time clauses (when, while, after, before)', 'Connectives for narrative'],
      vocabulary: ['Fairy tale vocabulary', 'Story vocabulary', 'Adjectives for characters'],
      functions: ['Telling a folk tale', 'Describing characters and events in stories']
    },
    {
      id: '8-2-7', name: 'Unit 7: Films',
      topics: ['Cinema', 'Film genres', 'Film production', 'Reviews', 'Actors'],
      grammar: ['Passive voice (all tenses)', 'Relative clauses', 'Reported speech', 'Modal verbs'],
      vocabulary: ['Film vocabulary', 'Adjectives for reviews', 'Cinema vocabulary', 'Film production terms'],
      functions: ['Reviewing a film', 'Talking about film preferences', 'Describing film production']
    },
    {
      id: '8-2-8', name: 'Unit 8: Celebrating Vietnamese festivals',
      topics: ['Vietnamese festivals', 'Tet', 'Mid-Autumn', 'Hung Kings\' Day', 'Customs'],
      grammar: ['Passive voice', 'Present perfect', 'Time expressions', 'Reported speech'],
      vocabulary: ['Festival vocabulary', 'Custom and tradition words', 'Celebration vocabulary'],
      functions: ['Describing festivals', 'Comparing festivals', 'Talking about customs']
    },
    {
      id: '8-2-9', name: 'Unit 9: Natural disasters',
      topics: ['Natural disasters', 'Weather', 'Climate change', 'Emergency preparedness'],
      grammar: ['Conditional sentences (1st & 2nd)', 'Passive voice', 'Modal verbs for possibility/certainty'],
      vocabulary: ['Disaster vocabulary', 'Weather vocabulary', 'Emergency vocabulary'],
      functions: ['Talking about natural disasters', 'Giving advice in emergencies']
    },
    {
      id: '8-2-10', name: 'Unit 10: Communication',
      topics: ['Communication', 'Technology for communication', 'Social interaction', 'Media'],
      grammar: ['Reported speech (statements & questions)', 'Passive voice', 'Modal verbs'],
      vocabulary: ['Communication vocabulary', 'Technology terms', 'Social interaction words'],
      functions: ['Talking about communication methods', 'Reporting what people say']
    }
  ]
};

const grade9Units: GradeUnits = {
  hk1: [
    {
      id: '9-1-1', name: 'Unit 1: Local environment',
      topics: ['Environment', 'Pollution', 'Conservation', 'Local issues', 'Community action'],
      grammar: ['Passive voice (all tenses)', 'Modal verbs for obligation/advice', 'Conditional sentences', 'Gerunds'],
      vocabulary: ['Environmental issues', 'Conservation vocabulary', 'Pollution terms'],
      functions: ['Discussing environmental problems', 'Suggesting solutions', 'Describing local issues']
    },
    {
      id: '9-1-2', name: 'Unit 2: City life',
      topics: ['Urban life', 'City problems', 'Infrastructure', 'Urban development', 'City vs. suburb'],
      grammar: ['Comparative and superlative', 'Passive voice', 'Relative clauses', 'Reported speech'],
      vocabulary: ['City vocabulary', 'Urban problems', 'Infrastructure terms', 'Adjectives for cities'],
      functions: ['Describing city life', 'Comparing different cities', 'Discussing urban issues']
    },
    {
      id: '9-1-3', name: 'Unit 3: Teen stress and pressure',
      topics: ['Stress', 'Pressure', 'Mental health', 'Academic pressure', 'Coping strategies'],
      grammar: ['Modal verbs (should/ought to/had better)', 'Reported speech', 'Conditional sentences', 'Passive voice'],
      vocabulary: ['Stress vocabulary', 'Mental health terms', 'Coping strategy vocabulary'],
      functions: ['Talking about stress and pressure', 'Giving and receiving advice', 'Expressing feelings']
    },
    {
      id: '9-1-4', name: 'Unit 4: Life in the past',
      topics: ['Past life', 'History', 'Changes over time', 'Traditions vs. modern life'],
      grammar: ['Used to / would (past habits)', 'Past perfect', 'Passive voice (past)', 'Time clauses'],
      vocabulary: ['Historical vocabulary', 'Past life vocabulary', 'Comparison words'],
      functions: ['Describing life in the past', 'Comparing past and present', 'Talking about historical changes']
    },
    {
      id: '9-1-5', name: 'Unit 5: Inventions',
      topics: ['Inventions', 'Technology', 'Innovation', 'Famous inventors', 'Impact of inventions'],
      grammar: ['Passive voice (all tenses)', 'Relative clauses', 'Conditional sentences (all types)', 'Reported speech'],
      vocabulary: ['Invention vocabulary', 'Technology terms', 'Science vocabulary'],
      functions: ['Talking about inventions', 'Describing how things work', 'Discussing impact of technology']
    }
  ],
  hk2: [
    {
      id: '9-2-6', name: 'Unit 6: Viet Nam: then and now',
      topics: ['Vietnam\'s development', 'Economic growth', 'Social changes', 'History'],
      grammar: ['Passive voice', 'Present perfect (with since/for)', 'Past simple vs. present perfect', 'Comparatives'],
      vocabulary: ['Development vocabulary', 'Economic terms', 'Social change vocabulary'],
      functions: ['Describing Vietnam\'s development', 'Comparing past and present Vietnam']
    },
    {
      id: '9-2-7', name: 'Unit 7: Recipes and eating habits',
      topics: ['Food', 'Recipes', 'Eating habits', 'Global food culture', 'Healthy diet'],
      grammar: ['Quantifiers', 'Passive voice (recipes)', 'Conditionals', 'Reported speech'],
      vocabulary: ['Cooking vocabulary', 'Food vocabulary', 'Eating habit terms'],
      functions: ['Giving a recipe', 'Talking about eating habits', 'Comparing food cultures']
    },
    {
      id: '9-2-8', name: 'Unit 8: Tourism',
      topics: ['Tourism', 'Travel', 'Tourist attractions', 'Vietnam tourism', 'Ecotourism'],
      grammar: ['Passive voice', 'Relative clauses', 'Conditional sentences', 'Modal verbs'],
      vocabulary: ['Tourism vocabulary', 'Travel terms', 'Tourist attraction vocabulary'],
      functions: ['Talking about tourism', 'Recommending places to visit', 'Discussing tourism problems']
    },
    {
      id: '9-2-9', name: 'Unit 9: English - a world language',
      topics: ['English as global language', 'Language learning', 'Varieties of English', 'Communication'],
      grammar: ['Reported speech (all forms)', 'Modal verbs', 'Passive voice', 'Conditional sentences'],
      vocabulary: ['Language learning vocabulary', 'Communication terms', 'Global English vocabulary'],
      functions: ['Talking about English as a global language', 'Discussing language learning', 'Expressing opinions']
    },
    {
      id: '9-2-10', name: 'Unit 10: Space travel',
      topics: ['Space', 'Astronauts', 'Space exploration', 'The solar system', 'Future space travel'],
      grammar: ['Future perfect', 'Conditional sentences (all)', 'Passive voice', 'Modal verbs for speculation'],
      vocabulary: ['Space vocabulary', 'Astronomy terms', 'Science vocabulary'],
      functions: ['Talking about space exploration', 'Making predictions about future', 'Discussing achievements']
    }
  ]
};

export const ALL_UNITS: Record<GradeLevel, GradeUnits> = {
  6: grade6Units,
  7: grade7Units,
  8: grade8Units,
  9: grade9Units
};

export const getUnitsForGradeAndSemester = (grade: GradeLevel, semester: 1 | 2): UnitInfo[] => {
  const gradeUnits = ALL_UNITS[grade];
  return semester === 1 ? gradeUnits.hk1 : gradeUnits.hk2;
};

type GradeLevel = 6 | 7 | 8 | 9;
