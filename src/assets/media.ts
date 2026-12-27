import leadSummitImg from './images/news_lead_global_summit_1798362464793.jpg';
import financialMarketsImg from './images/news_financial_markets_1798362465887.jpg';
import indiaParliamentImg from './images/news_india_parliament_1798362466575.jpg';
import sportsStadiumImg from './images/news_sports_stadium_1798362465812.jpg';
import techEconomyImg from './images/news_tech_economy_1798362466989.jpg';
import editorialBlogImg from './images/news_editorial_blog_1798362466448.jpg';
import lifestyleLivingImg from './images/news_lifestyle_living_1798364759126.jpg';
import entertainmentCinemaImg from './images/news_entertainment_cinema_1798364761759.jpg';
import foodCulinaryImg from './images/news_food_culinary_1798364764913.jpg';
import healthWellnessImg from './images/news_health_wellness_1798364762778.jpg';
import travelScenicImg from './images/news_travel_scenic_1798364765000.jpg';
import kabiniSafariImg from './images/news_kabini_safari_1798371189619.jpg';

export const NEWS_MEDIA = {
  leadSummit: leadSummitImg,
  financialMarkets: financialMarketsImg,
  indiaParliament: indiaParliamentImg,
  sportsStadium: sportsStadiumImg,
  techEconomy: techEconomyImg,
  editorialBlog: editorialBlogImg,
  lifestyleLiving: lifestyleLivingImg,
  entertainmentCinema: entertainmentCinemaImg,
  foodCulinary: foodCulinaryImg,
  healthWellness: healthWellnessImg,
  travelScenic: travelScenicImg,
  kabiniSafari: kabiniSafariImg,
};

export const MEDIA_PRESETS: { id: string; label: string; src: string }[] = [
  { id: 'summit', label: 'World Summit Hall', src: leadSummitImg },
  { id: 'markets', label: 'Mumbai Financial District', src: financialMarketsImg },
  { id: 'parliament', label: 'New Delhi Civic Desk', src: indiaParliamentImg },
  { id: 'stadium', label: 'Cricket Stadium Floodlights', src: sportsStadiumImg },
  { id: 'urban', label: 'City Transit & Economy', src: techEconomyImg },
  { id: 'desk', label: 'Editor Desk & Broadsheet', src: editorialBlogImg },
  { id: 'lifestyle', label: 'Lifestyle & Home Living', src: lifestyleLivingImg },
  { id: 'entertainment', label: 'Cinema & Entertainment', src: entertainmentCinemaImg },
  { id: 'food', label: 'Regional Indian Dining', src: foodCulinaryImg },
  { id: 'health', label: 'Health & Wellness Studio', src: healthWellnessImg },
  { id: 'travel', label: 'Western Ghats Travel', src: travelScenicImg },
  { id: 'kabini', label: 'Kabini Backwaters & Safari', src: kabiniSafariImg },
];
