// Mock data for Netflix clone

export const profiles = [
  { id: 1, name: 'John', avatar: 'https://i.pravatar.cc/150?img=12', isKids: false },
  { id: 2, name: 'Sarah', avatar: 'https://i.pravatar.cc/150?img=23', isKids: false },
  { id: 3, name: 'Mike', avatar: 'https://i.pravatar.cc/150?img=33', isKids: false },
  { id: 4, name: 'Kids', avatar: 'https://i.pravatar.cc/150?img=45', isKids: true }
];

export const movies = [
  {
    id: 1,
    title: 'Stranger Things',
    description: 'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.',
    image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&h=750&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1200&h=600&fit=crop',
    rating: '98% Match',
    year: '2023',
    duration: '3 Seasons',
    genre: 'Sci-Fi',
    maturity: '16+',
    categories: ['trending', 'popular', 'scifi']
  },
  {
    id: 2,
    title: 'The Dark Knight',
    description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.',
    image: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500&h=750&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=1200&h=600&fit=crop',
    rating: '95% Match',
    year: '2022',
    duration: '2h 32m',
    genre: 'Action',
    maturity: '13+',
    categories: ['trending', 'action', 'popular']
  },
  {
    id: 3,
    title: 'Breaking Bad',
    description: 'A high school chemistry teacher diagnosed with cancer turns to producing and selling methamphetamine in order to secure his family\'s future.',
    image: 'https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=500&h=750&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=1200&h=600&fit=crop',
    rating: '99% Match',
    year: '2021',
    duration: '5 Seasons',
    genre: 'Drama',
    maturity: '18+',
    categories: ['popular', 'drama', 'trending']
  },
  {
    id: 4,
    title: 'Inception',
    description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea.',
    image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=500&h=750&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1200&h=600&fit=crop',
    rating: '94% Match',
    year: '2023',
    duration: '2h 28m',
    genre: 'Thriller',
    maturity: '13+',
    categories: ['trending', 'thriller', 'scifi']
  },
  {
    id: 5,
    title: 'The Crown',
    description: 'Follows the political rivalries and romance of Queen Elizabeth II\'s reign and the events that shaped the second half of the 20th century.',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&h=750&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1200&h=600&fit=crop',
    rating: '91% Match',
    year: '2022',
    duration: '4 Seasons',
    genre: 'Drama',
    maturity: '16+',
    categories: ['drama', 'popular']
  },
  {
    id: 6,
    title: 'Avengers Endgame',
    description: 'After the devastating events, the universe is in ruins. With help from remaining allies, the Avengers assemble once more.',
    image: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=500&h=750&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=1200&h=600&fit=crop',
    rating: '96% Match',
    year: '2023',
    duration: '3h 2m',
    genre: 'Action',
    maturity: '13+',
    categories: ['action', 'trending']
  },
  {
    id: 7,
    title: 'Money Heist',
    description: 'A criminal mastermind who goes by "The Professor" has a plan to pull off the biggest heist in recorded history.',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=500&h=750&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=1200&h=600&fit=crop',
    rating: '93% Match',
    year: '2022',
    duration: '5 Seasons',
    genre: 'Thriller',
    maturity: '16+',
    categories: ['thriller', 'popular']
  },
  {
    id: 8,
    title: 'Interstellar',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=500&h=750&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1200&h=600&fit=crop',
    rating: '97% Match',
    year: '2023',
    duration: '2h 49m',
    genre: 'Sci-Fi',
    maturity: '13+',
    categories: ['scifi', 'trending']
  },
  {
    id: 9,
    title: 'The Witcher',
    description: 'Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world where people often prove more wicked than beasts.',
    image: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=500&h=750&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=1200&h=600&fit=crop',
    rating: '89% Match',
    year: '2022',
    duration: '3 Seasons',
    genre: 'Fantasy',
    maturity: '18+',
    categories: ['fantasy', 'action']
  },
  {
    id: 10,
    title: 'Pulp Fiction',
    description: 'The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.',
    image: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=500&h=750&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=1200&h=600&fit=crop',
    rating: '94% Match',
    year: '2021',
    duration: '2h 34m',
    genre: 'Crime',
    maturity: '18+',
    categories: ['crime', 'drama']
  },
  {
    id: 11,
    title: 'The Office',
    description: 'A mockumentary on a group of typical office workers, where the workday consists of ego clashes and inappropriate behavior.',
    image: 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=500&h=750&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=1200&h=600&fit=crop',
    rating: '92% Match',
    year: '2022',
    duration: '9 Seasons',
    genre: 'Comedy',
    maturity: '13+',
    categories: ['comedy', 'popular']
  },
  {
    id: 12,
    title: 'Joker',
    description: 'In Gotham City, mentally troubled comedian Arthur Fleck is disregarded and mistreated by society.',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&h=750&fit=crop',
    backdrop: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&h=600&fit=crop',
    rating: '95% Match',
    year: '2023',
    duration: '2h 2m',
    genre: 'Drama',
    maturity: '18+',
    categories: ['drama', 'thriller']
  }
];

export const categories = [
  { id: 'trending', name: 'Trending Now' },
  { id: 'popular', name: 'Popular on Netflix' },
  { id: 'action', name: 'Action & Adventure' },
  { id: 'drama', name: 'Dramas' },
  { id: 'comedy', name: 'Comedies' },
  { id: 'thriller', name: 'Thrillers' },
  { id: 'scifi', name: 'Sci-Fi & Fantasy' }
];

export const getMoviesByCategory = (categoryId) => {
  return movies.filter(movie => movie.categories.includes(categoryId));
};

export const getMovieById = (id) => {
  return movies.find(movie => movie.id === parseInt(id));
};

export const searchMovies = (query) => {
  if (!query) return [];
  const lowerQuery = query.toLowerCase();
  return movies.filter(movie => 
    movie.title.toLowerCase().includes(lowerQuery) ||
    movie.description.toLowerCase().includes(lowerQuery) ||
    movie.genre.toLowerCase().includes(lowerQuery)
  );
};